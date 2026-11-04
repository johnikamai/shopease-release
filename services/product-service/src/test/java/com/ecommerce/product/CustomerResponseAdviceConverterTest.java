package com.ecommerce.product;

import com.ecommerce.product.controller.CustomerResponseAdvice;
import com.ecommerce.product.model.Customer;
import com.ecommerce.product.repo.CustomerRepository;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.http.converter.json.JacksonJsonHttpMessageConverter;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class CustomerResponseAdviceConverterTest {
    @Test void boot4JsonConverterStillEnrichesAndCachesCustomerReferences() {
        var repository=mock(CustomerRepository.class);
        var customer=new Customer();customer.setId(7L);customer.setName("Current profile");
        when(repository.findById(7L)).thenReturn(Optional.of(customer));
        var advice=new CustomerResponseAdvice(repository,new ObjectMapper());
        assertTrue(advice.supports(null,JacksonJsonHttpMessageConverter.class));
        var body=List.of(Map.of("customer",Map.of("id",7L)),Map.of("customer",Map.of("id",7L)));
        var output=(JsonNode)advice.beforeBodyWrite(body,null,MediaType.APPLICATION_JSON,JacksonJsonHttpMessageConverter.class,null,null);
        assertEquals("Current profile",output.get(0).path("customer").path("name").asText());
        assertEquals("Current profile",output.get(1).path("customer").path("name").asText());
        verify(repository,times(1)).findById(7L);
    }
}
