package com.ecommerce.order;

import com.ecommerce.order.client.InventoryClient;
import com.ecommerce.order.model.*;
import com.ecommerce.order.repo.*;
import com.ecommerce.order.service.*;
import java.math.BigDecimal;
import java.util.concurrent.*;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@SpringBootTest(properties={"spring.datasource.url=jdbc:h2:mem:checkout-recovery-race;MODE=MySQL;DB_CLOSE_DELAY=-1","spring.datasource.username=sa","spring.datasource.password=","spring.jpa.hibernate.ddl-auto=create-drop","eureka.client.enabled=false","services.internal-key=test-only-internal-key-at-least-32-bytes","services.outbox.delay=1000000","services.checkout.retry-delay=1000000"})
class CheckoutRecoveryConcurrencyTest {
    @Autowired CheckoutCoordinator checkout;
    @Autowired OrderRepository orders;
    @Autowired CheckoutAttemptRepository attempts;
    @MockitoBean OrderPricingService pricing;
    @MockitoBean InventoryClient inventory;
    @MockitoBean PaymentRepository payments;
    @MockitoBean OrderHydrator hydrator;
    @MockitoBean NotificationService notifications;
    @MockitoBean OrderEvents events;

    @Test void requestAndRecoveryShareOneCheckoutWithoutDuplicateRemoteSteps() throws Exception {
        var prepared=new Order();var customer=new Customer();customer.setId(100L);
        prepared.setCustomer(customer);prepared.setTotalAmount(new BigDecimal("100.00"));
        when(pricing.prepareOrder(any())).thenReturn(prepared);
        when(hydrator.load(anyLong())).thenAnswer(i->orders.findById(i.getArgument(0)).orElseThrow());
        var payment=new Payment();payment.setPaymentMode(PaymentMode.CASH);payment.setPaymentStatus(PaymentStatus.PENDING);
        when(payments.create(any())).thenReturn(payment);
        var entered=new CountDownLatch(1);var release=new CountDownLatch(1);
        doAnswer(i->{entered.countDown();assertTrue(release.await(10,TimeUnit.SECONDS));return null;}).when(inventory).reserve(anyString(),any());
        var request=new OrderRequest();request.setOperationId("race-request-and-worker");request.setExpectedTotal(new BigDecimal("100.00"));
        try(var executor=Executors.newFixedThreadPool(2)){
            var first=executor.submit(()->checkout.place(request));
            assertTrue(entered.await(5,TimeUnit.SECONDS));
            var worker=executor.submit(()->checkout.recover());
            try {
                assertThrows(TimeoutException.class,()->worker.get(200,TimeUnit.MILLISECONDS));
                verify(inventory,times(1)).reserve(anyString(),any());
            } finally { release.countDown(); }
            var order=first.get(10,TimeUnit.SECONDS);worker.get(10,TimeUnit.SECONDS);
            assertEquals(order.getId(),checkout.place(request).getId());
            assertEquals(1,orders.count());assertEquals("COMPLETE",attempts.findById(request.getOperationId()).orElseThrow().getState());
            verify(inventory,times(1)).reserve(anyString(),any());verify(payments,times(1)).create(any());
        }
    }
}
