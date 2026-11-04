package com.ecommerce.product.controller;

import com.ecommerce.product.config.ProductSeeder;
import com.ecommerce.product.model.Product;
import com.ecommerce.product.repo.ProductRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Catalog maintenance for store staff.
 *
 * The catalog is normally seeded at boot, but that runs before the app serves
 * traffic and inside a try/catch, so a seeding problem is invisible from the UI.
 * This exposes the same idempotent routine on demand, plus a read-only status
 * endpoint so the current catalog size can be checked without counting rows.
 *
 * Under /api/admin/**, so it already requires ROLE_ADMIN.
 */
@RestController
@RequestMapping("/api/admin/catalog")
public class AdminCatalogController {

    private static final int EXPECTED_PRODUCTS = 606;

    /**
     * Products per saveAll batch. The whole catalog is written in one request, so
     * without chunking a single persistence context would hold all 606 entities
     * and dirty-check them on flush.
     */
    private static final int IMAGE_BATCH = 100;

    private final ProductSeeder productSeeder;
    private final ProductRepository productRepository;

    @org.springframework.beans.factory.annotation.Value("${app.catalog.seed-enabled:false}")
    private boolean catalogSeedEnabled;

    public AdminCatalogController(ProductSeeder productSeeder, ProductRepository productRepository) {
        this.productSeeder = productSeeder;
        this.productRepository = productRepository;
    }

    @GetMapping("/products")
    public List<Product> productsIncludingHidden() {
        return productRepository.findAll();
    }

    public record Visibility(Boolean hidden) {}

    public record SpecificationsCorrection(Long expectedVersion, String expectedName,
            String expectedSpecifications, String specifications, String source,
            String expectedDescription, String description) {
        public SpecificationsCorrection(Long expectedVersion, String expectedName,
                String expectedSpecifications, String specifications, String source) {
            this(expectedVersion, expectedName, expectedSpecifications, specifications, source, null, null);
        }
    }

    /** Correct factual metadata without accepting price or inventory in the payload. */
    @PutMapping("/products/{id}/specifications")
    @Transactional
    public Product correctSpecifications(@PathVariable Long id, @RequestBody SpecificationsCorrection request) {
        if (request.expectedVersion() == null || request.expectedName() == null || request.specifications() == null
                || request.specifications().isBlank() || request.specifications().length() > 2000) {
            throw new IllegalArgumentException("Expected version/name and verified specifications (up to 2000 characters) are required");
        }
        if (request.description() != null && (request.expectedDescription() == null || request.description().isBlank() || request.description().length() > 255)) {
            throw new IllegalArgumentException("An original description and corrected description of 1 to 255 characters are required");
        }
        try {
            var source = java.net.URI.create(request.source());
            if (!"https".equalsIgnoreCase(source.getScheme()) || source.getHost() == null) throw new IllegalArgumentException();
        } catch (Exception invalid) {
            throw new IllegalArgumentException("An HTTPS manufacturer specification source is required");
        }
        var product = productRepository.lock(id).orElseThrow(() -> new java.util.NoSuchElementException("Product not found"));
        if (product.getVersion() != request.expectedVersion()
                || !java.util.Objects.equals(product.getName(), request.expectedName())
                || !java.util.Objects.equals(product.getSpecifications(), request.expectedSpecifications())
                || (request.description() != null && !java.util.Objects.equals(product.getDescription(), request.expectedDescription()))) {
            throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.CONFLICT,
                    "Product changed since review; re-read it before correcting specifications");
        }
        product.setSpecifications(request.specifications().trim());
        if (request.description() != null) product.setDescription(request.description().trim());
        return productRepository.save(product);
    }

    @PutMapping("/products/{id}/visibility")
    @Transactional
    public Product visibility(@PathVariable Long id, @RequestBody Visibility request) {
        if (request.hidden() == null) throw new IllegalArgumentException("hidden is required");
        var product = productRepository.lock(id).orElseThrow(() -> new java.util.NoSuchElementException("Product not found"));
        product.setStorefrontHidden(request.hidden());
        return productRepository.save(product);
    }

    /** Read-only: is the catalog fully seeded? Safe to call on every page load. */
    @GetMapping("/status")
    @Transactional(readOnly = true)
    public Map<String, Object> status() {
        int total = productSeeder.currentProductCount();
        long visible = productRepository.countByStorefrontHiddenFalse();
        Map<String, Object> body = new HashMap<>();
        body.put("totalProducts", total);
        body.put("visibleProducts", visible);
        body.put("hiddenProducts", total - visible);
        body.put("expectedProducts", EXPECTED_PRODUCTS);
        body.put("fullySeeded", total >= EXPECTED_PRODUCTS);
        body.put("missing", Math.max(0, EXPECTED_PRODUCTS - total));
        return body;
    }

    /**
     * Runs the idempotent seeder immediately. Safe to call repeatedly - existing
     * products are reused, never duplicated or deleted.
     */
    @PostMapping("/reseed")
    public ResponseEntity<?> reseed() {
        if (!catalogSeedEnabled) return ResponseEntity.status(409).body(Map.of("error", "Demo catalogue seeding is disabled; reviewed product visibility and imagery are preserved."));
        ProductSeeder.CatalogReport report = productSeeder.ensureCatalog();
        Map<String, Object> body = new HashMap<>();
        body.put("totalProducts", report.totalProducts());
        body.put("baseCreated", report.baseCreated());
        body.put("baseBackfilled", report.baseBackfilled());
        body.put("legacyImagesCleared", report.legacyImagesCleared());
        body.put("variantsCreated", report.variantsCreated());
        body.put("expectedProducts", EXPECTED_PRODUCTS);
        body.put("fullySeeded", report.totalProducts() >= EXPECTED_PRODUCTS);
        return ResponseEntity.ok(body);
    }

    /**
     * Applies a productId -> image URL map across the catalog in one request.
     *
     * The storefront hosts its product photos as static files under
     * /products/*.webp, so applying them means updating 606 rows. Doing that with
     * the existing single-product update endpoint would be 606 authenticated
     * round trips that can individually fail and leave the catalog half
     * updated. One request either mostly succeeds or reports exactly what it
     * could not match, which makes the result verifiable.
     *
     * Ids with no matching product are reported rather than silently dropped, so a
     * stale map is visible instead of quietly leaving products on placeholder art.
     */
    @PostMapping("/images")
    @Transactional
    public ResponseEntity<?> applyImages(@RequestBody Map<String, String> images) {
        if (images == null || images.isEmpty() || images.size() > 2000) {
            return ResponseEntity.badRequest().body(Map.of("error", "no images supplied"));
        }

        List<Long> ids = new ArrayList<>(images.size());
        for (String key : images.keySet()) {
            try {
                if (key == null || !key.matches("[1-9][0-9]*")) throw new NumberFormatException();
                ids.add(Long.valueOf(key));
            } catch (NumberFormatException ignored) {
                return ResponseEntity.badRequest().body(Map.of("error", "image keys must be canonical positive product IDs"));
            }
        }

        int updated = 0;
        int unchanged = 0;
        List<Product> batch = new ArrayList<>(IMAGE_BATCH);
        for (Long id : ids) {
            Product product = productRepository.findById(id).orElse(null);
            if (product == null) {
                continue;
            }
            String url = images.get(String.valueOf(id));
            // Explicit null clears rejected imagery without changing stock or
            // financial data. IDs omitted from the map remain untouched.
            url = url == null || url.isBlank() ? null : url.trim();
            if (java.util.Objects.equals(url, product.getImageUrl())) {
                unchanged++;
                continue;
            }
            product.setImageUrl(url);
            batch.add(product);
            if (batch.size() >= IMAGE_BATCH) {
                productRepository.saveAll(batch);
                updated += batch.size();
                batch.clear();
            }
        }
        if (!batch.isEmpty()) {
            productRepository.saveAll(batch);
            updated += batch.size();
        }

        Map<String, Object> body = new HashMap<>();
        body.put("supplied", images.size());
        body.put("updated", updated);
        body.put("unchanged", unchanged);
        body.put("unmatched", images.size() - updated - unchanged);
        body.put("totalProducts", productRepository.count());
        return ResponseEntity.ok(body);
    }
}
