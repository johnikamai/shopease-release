package com.ecommerce.order;

import com.ecommerce.order.client.InventoryClient;
import com.ecommerce.order.model.*;
import com.ecommerce.order.repo.*;
import com.ecommerce.order.service.*;
import java.math.BigDecimal;
import java.util.Optional;
import java.util.concurrent.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@SpringBootTest(properties={"spring.datasource.url=jdbc:h2:mem:return-recovery-race;MODE=MySQL;DB_CLOSE_DELAY=-1","spring.datasource.username=sa","spring.datasource.password=","spring.jpa.hibernate.ddl-auto=create-drop","eureka.client.enabled=false","services.internal-key=test-only-internal-key-at-least-32-bytes","services.outbox.delay=1000000","services.checkout.retry-delay=1000000"})
class ReturnRecoveryConcurrencyTest {
    @Autowired ReturnService returns;
    @Autowired CheckoutCoordinator checkout;
    @Autowired ReturnRequestRepository requests;
    @Autowired OrderRepository orders;
    @Autowired CheckoutAttemptRepository attempts;
    @MockitoBean InventoryClient inventory;
    @MockitoBean PaymentRepository payments;
    @MockitoBean ProductRepository products;
    @MockitoBean OrderService orderService;
    @MockitoBean NotificationService notifications;
    @BeforeEach void cleanIsolatedFixtures() { attempts.deleteAll(); requests.deleteAll(); orders.deleteAll(); }

    private ReturnRequest request(ReturnStatus status) {
        var order=new Order();var customer=new Customer();customer.setId(100L);
        order.setCustomer(customer);order.setStatus(OrderStatus.DELIVERED);order.setPaymentStatus(PaymentStatus.PAID);
        var item=new OrderItem();item.setOrder(order);item.setProductId(200L);item.setQuantity(1);item.setUnitPrice(new BigDecimal("100.00"));item.setLineTotal(new BigDecimal("100.00"));
        order.getOrderItems().add(item);orders.saveAndFlush(order);
        var request=new ReturnRequest();request.setOrderItem(item);request.setCustomer(customer);request.setStatus(status);
        return requests.saveAndFlush(request);
    }

    @Test void approvalAndRecoveryCommitOneStockAdjustment() throws Exception {
        var request=request(ReturnStatus.REQUESTED);
        var entered=new CountDownLatch(1);var release=new CountDownLatch(1);
        doAnswer(i->{entered.countDown();assertTrue(release.await(10,TimeUnit.SECONDS));return null;}).when(inventory).adjust(anyLong(),anyInt(),anyString());
        try(var executor=Executors.newFixedThreadPool(2)) {
            var first=executor.submit(()->returns.process(request.getId(),true));
            assertTrue(entered.await(5,TimeUnit.SECONDS));
            var worker=executor.submit(()->checkout.recover());
            try {
                assertThrows(TimeoutException.class,()->worker.get(500,TimeUnit.MILLISECONDS));
                verify(inventory,times(1)).adjust(200L,1,"return-stock:"+request.getOrderItem().getId());
            } finally { release.countDown(); }
            assertEquals(ReturnStatus.APPROVED,first.get(10,TimeUnit.SECONDS).getStatus());worker.get(10,TimeUnit.SECONDS);
            assertEquals(ReturnStatus.APPROVED,requests.findById(request.getId()).orElseThrow().getStatus());
            assertEquals("COMPLETE",attempts.findById("return-process:"+request.getId()).orElseThrow().getState());
            verify(inventory,times(1)).adjust(anyLong(),anyInt(),anyString());
        }
    }

    @Test void refundAndRecoveryCommitOnePaymentUpdate() throws Exception {
        var request=request(ReturnStatus.APPROVED);
        var product=new Product();product.setName("Fixture item");when(products.findById(200L)).thenReturn(Optional.of(product));
        var payment=new Payment();payment.setId(900L);payment.setPaymentStatus(PaymentStatus.PAID);
        when(payments.findByOrderId(anyLong())).thenReturn(Optional.of(payment));
        var entered=new CountDownLatch(1);var release=new CountDownLatch(1);
        when(payments.save(any())).thenAnswer(i->{entered.countDown();assertTrue(release.await(10,TimeUnit.SECONDS));return i.getArgument(0);});
        try(var executor=Executors.newFixedThreadPool(2)) {
            var first=executor.submit(()->returns.markRefunded(request.getId()));
            assertTrue(entered.await(5,TimeUnit.SECONDS));
            var worker=executor.submit(()->checkout.recover());
            try {
                assertThrows(TimeoutException.class,()->worker.get(500,TimeUnit.MILLISECONDS));
                verify(payments,times(1)).save(any());
            } finally { release.countDown(); }
            assertEquals(ReturnStatus.REFUNDED,first.get(10,TimeUnit.SECONDS).getStatus());worker.get(10,TimeUnit.SECONDS);
            assertEquals(ReturnStatus.REFUNDED,requests.findById(request.getId()).orElseThrow().getStatus());
            assertEquals("COMPLETE",attempts.findById("return-refund:"+request.getId()).orElseThrow().getState());
            verify(payments,times(1)).save(any());verify(notifications,times(1)).refunded(any(),eq(request.getId()),anyString());
        }
    }
}
