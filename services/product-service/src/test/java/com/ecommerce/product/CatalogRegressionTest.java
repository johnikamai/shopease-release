package com.ecommerce.product;

import com.ecommerce.product.controller.*;
import com.ecommerce.product.model.*;
import com.ecommerce.product.repo.*;
import com.ecommerce.product.service.InventoryService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.web.server.ResponseStatusException;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest(properties={"spring.datasource.url=jdbc:h2:mem:catalog-regression;MODE=MySQL;DB_CLOSE_DELAY=-1","spring.datasource.username=sa","spring.datasource.password=","spring.jpa.hibernate.ddl-auto=create-drop","eureka.client.enabled=false","services.internal-key=test-only-internal-key-at-least-32-bytes","services.outbox.delay=1000000"})
class CatalogRegressionTest {
    @Autowired ProductController api;
    @Autowired AdminCatalogController admin;
    @Autowired ProductRepository products;
    @Autowired PriceHistoryRepository history;
    @Autowired InventoryService inventory;

    Product draft() { var p=new Product(); p.setName("Regression "+UUID.randomUUID()); p.setCategory("Electronics"); p.setPrice(new BigDecimal("100.00")); p.setStockQuantity(5); return p; }
    Product create() { return (Product) api.create(draft()).getBody(); }

    @Test void catalogStatusDistinguishesStoredRowsFromCustomerVisibleRows() {
        var before=admin.status();var p=create();admin.visibility(p.getId(),new AdminCatalogController.Visibility(true));
        var after=admin.status();
        assertEquals(((Number)before.get("totalProducts")).longValue()+1,((Number)after.get("totalProducts")).longValue());
        assertEquals(before.get("visibleProducts"),after.get("visibleProducts"));
        assertEquals(((Number)before.get("hiddenProducts")).longValue()+1,((Number)after.get("hiddenProducts")).longValue());
    }

    @Test void verifiedSpecificationsCorrectionPreservesPriceStockIdentityAndVisibility() {
        var p=create(); admin.visibility(p.getId(),new AdminCatalogController.Visibility(true));
        p=products.findById(p.getId()).orElseThrow();
        var saved=admin.correctSpecifications(p.getId(),new AdminCatalogController.SpecificationsCorrection(
                p.getVersion(),p.getName(),null,"Display: 6.1-inch | Dimensions: 146.7 x 71.5 x 7.65 mm","https://manufacturer.example/specifications"));
        assertEquals(p.getId(),saved.getId()); assertEquals(p.getName(),saved.getName());
        assertEquals(p.getPrice(),saved.getPrice()); assertEquals(p.getStockQuantity(),saved.getStockQuantity());
        assertTrue(saved.isStorefrontHidden()); assertEquals("Display: 6.1-inch | Dimensions: 146.7 x 71.5 x 7.65 mm",saved.getSpecifications());
    }

    @Test void staleOrUnattributedSpecificationCorrectionsMakeNoChanges() {
        var p=create();
        assertThrows(IllegalArgumentException.class,()->admin.correctSpecifications(p.getId(),new AdminCatalogController.SpecificationsCorrection(
                p.getVersion(),p.getName(),null,"Invented dimensions","http://unverified.example")));
        assertThrows(org.springframework.web.server.ResponseStatusException.class,()->admin.correctSpecifications(p.getId(),new AdminCatalogController.SpecificationsCorrection(
                p.getVersion()+1,p.getName(),null,"New dimensions","https://manufacturer.example/specifications")));
        assertNull(products.findById(p.getId()).orElseThrow().getSpecifications());
    }

    @Test void guardedDescriptionCorrectionPreservesInventoryAndExistingSpecifications() {
        var p=draft();p.setDescription("Incorrect eight-year update promise");p.setSpecifications("Recorded hardware");p=products.save(p);
        var saved=admin.correctSpecifications(p.getId(),new AdminCatalogController.SpecificationsCorrection(
                p.getVersion(),p.getName(),p.getSpecifications(),p.getSpecifications(),"https://manufacturer.example/updates",
                p.getDescription(),"Seven generations of OS upgrades and seven years of security updates from launch."));
        assertEquals(p.getPrice(),saved.getPrice());assertEquals(p.getStockQuantity(),saved.getStockQuantity());
        assertEquals(p.getSpecifications(),saved.getSpecifications());assertEquals(p.getName(),saved.getName());
        assertEquals("Seven generations of OS upgrades and seven years of security updates from launch.",saved.getDescription());
    }

    @Test void staleOrOversizedDescriptionCorrectionsMakeNoChanges() {
        var p=draft();p.setDescription("An independent description");p.setSpecifications("Hardware");p=products.save(p);
        final var current=p;
        assertThrows(org.springframework.web.server.ResponseStatusException.class,()->admin.correctSpecifications(current.getId(),new AdminCatalogController.SpecificationsCorrection(
                current.getVersion(),current.getName(),current.getSpecifications(),"Hardware","https://manufacturer.example/specs","Earlier description","Verified replacement")));
        assertThrows(IllegalArgumentException.class,()->admin.correctSpecifications(current.getId(),new AdminCatalogController.SpecificationsCorrection(
                current.getVersion(),current.getName(),current.getSpecifications(),"Hardware","https://manufacturer.example/specs",current.getDescription(),"x".repeat(256))));
        assertThrows(IllegalArgumentException.class,()->admin.correctSpecifications(current.getId(),new AdminCatalogController.SpecificationsCorrection(
                current.getVersion(),current.getName(),current.getSpecifications(),"Hardware","https://manufacturer.example/specs",null,"Missing original description")));
        assertEquals(current.getDescription(),products.findById(current.getId()).orElseThrow().getDescription());
    }

    @Test void rejectedImagesCanBeClearedAndRestoredWithoutChangingInventoryOrVisibility() {
        var p=create(); var other=create();
        admin.applyImages(Map.of(p.getId().toString(), "/products/wrong.webp"));
        admin.visibility(p.getId(),new AdminCatalogController.Visibility(true));
        var clear=new HashMap<String,String>(); clear.put(p.getId().toString(),null);
        assertEquals(200,admin.applyImages(clear).getStatusCode().value());
        var hidden=products.findById(p.getId()).orElseThrow();
        assertNull(hidden.getImageUrl()); assertTrue(hidden.isStorefrontHidden());
        assertEquals(5,hidden.getStockQuantity()); assertEquals(new BigDecimal("100.00"),hidden.getPrice());
        assertEquals(other,products.findById(other.getId()).orElseThrow());
        admin.applyImages(Map.of(p.getId().toString(),"/catalog-verified/photo.webp"));
        assertEquals("/catalog-verified/photo.webp",products.findById(p.getId()).orElseThrow().getImageUrl());
        assertTrue(products.findById(p.getId()).orElseThrow().isStorefrontHidden());
    }

    @Test void ambiguousImageKeysAreRejectedBeforeAnyWrite() {
        var p=create(); admin.applyImages(Map.of(p.getId().toString(),"/original.webp"));
        assertEquals(400,admin.applyImages(Map.of(" "+p.getId(),"/replacement.webp")).getStatusCode().value());
        assertEquals("/original.webp",products.findById(p.getId()).orElseThrow().getImageUrl());
    }

    @Test void disabledDemoReseedingCannotResurrectRejectedCatalogEntries() {
        var count=products.count(); assertEquals(409,admin.reseed().getStatusCode().value()); assertEquals(count,products.count());
    }

    @Test void productMetadataSurvivesEditsAndAppearsInCatalog() {
        var p=create(); var edit=draft(); edit.setBrand("Recorded brand"); edit.setSpecifications("USB-C; 20W");
        api.update(p.getId(),edit);
        var row=api.catalog().stream().filter(r->p.getId().equals(r.get("id"))).findFirst().orElseThrow();
        assertEquals("Recorded brand",row.get("brand")); assertEquals("USB-C; 20W",row.get("specifications"));
        var oldClient=draft(); api.update(p.getId(),oldClient);
        assertEquals("USB-C; 20W",products.findById(p.getId()).orElseThrow().getSpecifications());
    }
    @Test void invalidWritesCannotCreateBadInventoryOrPrices() {
        var blank=draft(); blank.setName(" "); assertThrows(IllegalArgumentException.class,()->api.create(blank));
        for (var price:List.of("0","-1","1.001")) { var p=draft(); p.setPrice(new BigDecimal(price)); assertThrows(IllegalArgumentException.class,()->api.create(p)); }
        var p=draft(); p.setStockQuantity(-1); assertThrows(IllegalArgumentException.class,()->api.create(p));
        var valid=create(); var bad=draft(); bad.setPrice(BigDecimal.ZERO); assertThrows(IllegalArgumentException.class,()->api.update(valid.getId(),bad));
        assertEquals(new BigDecimal("100.00"),products.findById(valid.getId()).orElseThrow().getPrice());
    }
    @Test void hiddenProductsStayInHistoryButNotListingsSearchOrNewReservations() {
        var p=create(); admin.visibility(p.getId(),new AdminCatalogController.Visibility(true));
        assertTrue(products.existsById(p.getId())); assertEquals(200,api.getById(p.getId()).getStatusCode().value());
        assertTrue(admin.productsIncludingHidden().stream().anyMatch(x->x.getId().equals(p.getId())));
        assertTrue(api.getAll().stream().noneMatch(x->x.getId().equals(p.getId())));
        assertTrue(api.catalog().stream().noneMatch(x->p.getId().equals(x.get("id"))));
        var results=(List<?>)api.search(p.getName(),0).getBody().get("results"); assertTrue(results.isEmpty());
        var request=new InventoryService.ReserveRequest(UUID.randomUUID().toString(),999L,List.of(new InventoryService.Item(p.getId(),1,p.getPrice())));
        assertThrows(ResponseStatusException.class,()->inventory.reserve(request));
        assertEquals(5,products.findById(p.getId()).orElseThrow().getStockQuantity());
        admin.visibility(p.getId(),new AdminCatalogController.Visibility(false));
        assertTrue(api.getAll().stream().anyMatch(x->x.getId().equals(p.getId())));
    }
    @Test void historyReturnsLatestNinetyInChronologicalOrder() {
        var p=create(); var start=LocalDateTime.now().plusDays(1);
        for (int i=0;i<95;i++) {var row=new PriceHistory(p.getId(),null,BigDecimal.valueOf(100+i),"Recorded change");row.setChangedAt(start.plusMinutes(i));history.save(row);}
        var rows=(List<?>)api.history(p.getId()).getBody(); assertEquals(90,rows.size());
        assertEquals(new BigDecimal("105.00"),((PriceHistory)rows.get(0)).getNewPrice());
        assertEquals(new BigDecimal("194.00"),((PriceHistory)rows.get(89)).getNewPrice());
    }
    @Test void negativeWaterproofStatementIsNotTurnedIntoAProtectionClaim() {
        var draft=draft(); draft.setDescription("Not waterproof. Keep dry.");
        var product=(Product)api.create(draft).getBody();
        var body=(Map<?,?>)api.askAboutProduct(product.getId(),Map.of("question","Is this waterproof?")).getBody();
        assertTrue(body.get("answer").toString().contains("Not waterproof"));
        assertFalse(body.get("answer").toString().contains("offers water resistance"));
    }
}
