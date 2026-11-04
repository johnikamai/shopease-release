# Product image audit — initial cleanup, 29 October 2026

> Historical initial cleanup. The [current release report](RELEASE_PREPARATION.md) records 15 visible / 1,302 hidden after further recoveries and reversible packaging-rights holds. [Earlier recovery](PRODUCT_CATALOG_RECOVERY.md) preserves the count reconciliation and 41-product batch. Original decisions below remain historical.

The customer catalogue now contains **29 products with individually reviewed matching photographs**. **1,193 products were hidden reversibly; none were deleted.** All 1,317 product records remain, including the 95 previously hidden verification fixtures. This report supersedes the earlier path-only/family-image audit.

## Results

| Result | Count |
| --- | ---: |
| Customer-visible entries reviewed | 1,222 |
| Matching image records fixed | 29 |
| New licensed model-specific photographs | 4 |
| Matching existing package photographs retained | 25 |
| Newly hidden products | 1,193 |
| Generated variants hidden | 496 |
| Fictional Apex/Nova/Vertex seed entries hidden | 242 |
| Other entries awaiting identity/photo review | 455 |
| Product rows deleted | 0 |
| Distinct final image URL changes versus backup | 832 |
| Rejected originally nonempty image URLs cleared | 803 |
| Rejected/unreviewed asset files archived outside public/ | 1,884 |

The remaining 390 rejected entries already had no stored image URL; their frontend name mappings were also removed. File existence and different image bytes were not treated as evidence of a correct subject.

## What was reviewed

All 1,222 visible products were reviewed using 21 contact sheets of the image actually selected by the old resolver, with ID, name, brand and category. Descriptions/specifications and ProductSeeder were also checked. The seed source proves that five suffix variants per base product have price multipliers and hash-based stock, and that Apex/Nova/Vertex models were fabricated. These were not certified as genuine SKUs because a stock photograph happened to look related.

Examples of rejected mismatches: Sony earbuds depicted Fairphone; Samsung watches depicted Apple Watches; a Samsung SSD depicted SanDisk; lip balm depicted pearl necklaces; a mini projector depicted a chair; a smart plug depicted a bathtub; coffee beans depicted almonds. Other photos had an uncertain brand/model, poor thumbnail quality, an unverified variant, or no actual product photograph.

The complete per-ID decisions, original stored and selected images, new image and reason are in [catalog-review.csv](../tools/image-audit/catalog-review.csv) and [catalog-review.json](../tools/image-audit/catalog-review.json). Hidden records stay available in admin inventory and historical product reads. Order quotes and inventory reservations reject hidden products.

## Products fixed and photo sources

| ID | Product | Photograph | Source / status |
| --- | --- | --- | --- |
| 1039 | Samsung Galaxy S24 | `/catalog-verified/1039.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_S24,_Sperrbildschirm.JPG) — C.Stadler/Bwag, CC BY-SA 4.0 |
| 1040 | Samsung Galaxy S24 Ultra | `/catalog-verified/1040.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_S24_Ultra_-_by-RaBoe_001.jpg) — Raboe001, CC BY-SA 3.0 de |
| 1041 | Samsung Galaxy A55 5G | `/catalog-verified/1041.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_A55_5G_2024.jpg) — Captainmorlypogi1959, CC BY-SA 4.0 |
| 1046 | Samsung Galaxy Tab S9 | `/catalog-verified/1046.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_Tab_S9.png) — AnVuong1222004 (11), CC BY-SA 4.0 |
| 1237 | Chocapic | `/products/off-chocapic.webp` | Existing project package photograph; original attribution unconfirmed |
| 1238 | NESTLE CHOCAPIC BIO Céréales - Boite de 375g | `/products/off-nestle-chocapic-bio-c-r-ales-boite-de-375g.webp` | Existing project package photograph; original attribution unconfirmed |
| 1239 | RICORE Original, Café & Chicorée, Boîte 100g | `/products/off-ricore-original-caf-chicor-e-bo-te-100g.webp` | Existing project package photograph; original attribution unconfirmed |
| 1240 | Nestlé dessert Noir | `/products/off-nestl-dessert-noir.webp` | Existing project package photograph; original attribution unconfirmed |
| 1241 | Chicorée & Café, RICORÉ® L'Original, Boîte de 260g | `/products/off-chicor-e-caf-ricor-l-original-bo-te-de-260g.webp` | Existing project package photograph; original attribution unconfirmed |
| 1242 | Arôme MAGGI | `/products/off-ar-me-maggi.webp` | Existing project package photograph; original attribution unconfirmed |
| 1244 | dairy milk | `/products/off-dairy-milk.webp` | Existing project package photograph; original attribution unconfirmed |
| 1245 | Hot Chocolate Powder | `/products/off-hot-chocolate-powder.webp` | Existing project package photograph; original attribution unconfirmed |
| 1246 | Dark Chocolate | `/products/off-dark-chocolate.webp` | Existing project package photograph; original attribution unconfirmed |
| 1248 | Bournville Cocoa | `/products/off-bournville-cocoa.webp` | Existing project package photograph; original attribution unconfirmed |
| 1249 | CORN FLAKES | `/products/off-corn-flakes.webp` | Existing project package photograph; original attribution unconfirmed |
| 1250 | 098381 Pringles Paprika | `/products/off-098381-pringles-paprika.webp` | Existing project package photograph; original attribution unconfirmed |
| 1251 | Müsli-Tresor-Choco Nut | `/products/off-m-sli-tresor-choco-nut.webp` | Existing project package photograph; original attribution unconfirmed |
| 1252 | Cereales special K original | `/products/off-cereales-special-k-original.webp` | Existing project package photograph; original attribution unconfirmed |
| 1253 | Céréales Extra Pépites Chocolat Noisettes | `/products/off-c-r-ales-extra-p-pites-chocolat-noisettes.webp` | Existing project package photograph; original attribution unconfirmed |
| 1254 | Céréales Miel Pops | `/products/off-c-r-ales-miel-pops.webp` | Existing project package photograph; original attribution unconfirmed |
| 1255 | Céréales All Bran Kellogg's Fibre Plus | `/products/off-c-r-ales-all-bran-kellogg-s-fibre-plus.webp` | Existing project package photograph; original attribution unconfirmed |
| 1256 | Trésor Chocolat au Lait | `/products/off-tr-sor-chocolat-au-lait.webp` | Existing project package photograph; original attribution unconfirmed |
| 1257 | THE VERT NATURE GUNPOWDER | `/products/off-the-vert-nature-gunpowder.webp` | Existing project package photograph; original attribution unconfirmed |
| 1258 | Thé earl grey | `/products/off-th-earl-grey.webp` | Existing project package photograph; original attribution unconfirmed |
| 1259 | Thé Earl Grey coffret | `/products/off-th-earl-grey-coffret.webp` | Existing project package photograph; original attribution unconfirmed |
| 1260 | Russian Earl Grey | `/products/off-russian-earl-grey.webp` | Existing project package photograph; original attribution unconfirmed |
| 1262 | Thé vert saveur citron 25 sachets de 2 g | `/products/off-th-vert-saveur-citron-25-sachets-de-2-g.webp` | Existing project package photograph; original attribution unconfirmed |
| 1263 | Twinning Thé Vert Menthe | `/products/off-twinning-th-vert-menthe.webp` | Existing project package photograph; original attribution unconfirmed |
| 1264 | Thé vert | `/products/off-th-vert.webp` | Existing project package photograph; original attribution unconfirmed |

The four Commons photos were checked against the source caption/model and visually inspected before adoption. They were resized and padded without changing the depicted item. Attribution and license links are displayed on product detail and in [public photo credits](../frontend/public/catalog-verified/CREDITS.html). No AI-generated product photos were used. Samsung press assets were researched but not adopted. Open Food Facts metadata was consulted for package identities; no newly downloaded OFF photograph was adopted.

**Remaining source issue:** all 25 retained package photos match the item visually, but their original uploader/license attribution was not recorded by the old importer. Existing names and assets were retained; no claim of confirmed commercial reuse rights is made. Resolve their provenance or replace them with supplier-provided photos before a commercial release.

## Shared image and recommendation policy

- The active mapping contains only the 29 reviewed identities. IDs, exact normalized names and supplied brand/category must match. No suffix/family guessing or database URL fallback remains.
- Catalogue, detail, wishlist, cart, recommendations, comparison, bundles and visual search use the same reviewed resolver. Failed or unapproved photos show an explicit Photo unavailable message; generated product tiles have been retired.
- Historical wishlist entries cannot be moved to the cart if hidden, and historical details clearly disable new purchasing. Cart quote errors render as text rather than a React error.
- Frequently-bought-together candidates are resolved against the current public catalogue; old order snapshots cannot reintroduce hidden products, stale stock or old images.
- Demo reseeding defaults to disabled, and the reseed endpoint returns HTTP 409 while disabled. The old automatic image fetch/apply scripts are retired.

## Preservation and rollback

Before any data writes, a fresh SHA-256-manifested backup of the legacy schema plus all six service schemas was saved privately under `.local/image-cleanup/backup/`. The full original product snapshot, original image/visibility journal and review sheets are private under `.local/image-cleanup/`. No secrets or database dumps were added to tracked files.

The apply operation updated only image URLs and visibility. A before/after comparison of every other serialized field on all 1,317 products passed, including price, stock, brand, descriptions and specifications. Existing product IDs and historical references remain intact. No existing order, payment or customer was deleted or modified by the cleanup. Temporary wishlist/cart/comparison additions used the existing synthetic customer and were removed after browser checks; no checkout was submitted.

All 1,884 retired asset files were moved to [retired-assets/](../tools/image-audit/retired-assets), outside the published frontend, with SHA-256 verified unchanged. [retired-assets.json](../tools/image-audit/retired-assets.json) maps every original URL to its archived file. The archive is excluded from Docker build contexts. Old images can be restored without reconstructing them from search results.

A final packaging check found that ID 1247 (500g Bournvita pouch) depicted a tub. It was additionally hidden and cleared, with a separate private `packaging-followup-journal.json`. Restore this follow-up journal before the initial `applied-journal.json` when reversing the entire cleanup.

See [maintenance and rollback instructions](../tools/image-audit/README.md). Apply is local-first, guarded by exact identities and preflight values, journaled before writes, and intentionally never part of deployment/startup. It consists of several administrative API calls; it is not one database transaction. Run during a catalogue maintenance window. An interrupted run can be restored from its journal. Rollback refuses independent later image edits.

## Verification

| Check | Result |
| --- | --- |
| Frontend automated tests | 38 passed, 0 failed |
| Product Service tests | 48 passed, 0 failed |
| Recommendation Service tests | 59 passed, 0 failed |
| Cleanup/rollback tests against isolated HTTP server | 3 passed, 0 failed |
| Gateway integration verification | 13 groups passed, 0 failed |
| Frontend production build and three-language key check | Passed |
| Frontend lint | Passed; 103 existing warnings, no errors |
| All 29 public detail records / image HTTP responses / production hashes | Passed |
| Browser catalogue images | 29/29 loaded; no placeholder cards |
| Browser detail, wishlist, cart, compare, personalized rail | Correct reviewed photos loaded |
| Hidden detail / purchase prevention | Explicit unavailable state and disabled purchasing; quote HTTP 400 |
| Product records, prices, stock and other metadata | All 1,317 records preserved; unrelated fields unchanged |
| Archived file integrity | 1,884/1,884 SHA-256 values unchanged |

The five quote cases inside the Gateway suite verify one/two/three/four distinct products and quantity-only changes against the frontend bundle helper, shipping threshold and 18% tax. No order/payment was created for these checks. The full earlier migration test suite was not rerun for this image-only task; its older results are not reported as fresh verification.

Local evidence: `.local/image-cleanup/{product-tests,recommendation-tests,frontend-tests,frontend-build,gateway-verification}.log`, `gateway-verification.json`, `applied-journal.json` and `browser/` screenshots. The Maven wrapper initially could not launch its helper in the restricted environment; the installed Maven runtime then completed both service suites successfully. An obsolete translation key initially failed the translation check and was removed; the final check passes.

## Still needing manual review

The 455 non-generated hidden entries are individually listed in the CSV, including 192 imported demo records, 186 ambiguous/poor/unverified photos, 51 entries without a photo and 26 explicit mismatches. Some may be genuine products; absence from the reviewed set is not a claim that a suitable photograph does not exist. Obtain an exact supplier/model image and verify the record before restoring. The 738 generated/fictional seeds should remain hidden unless independently established as real SKUs.

Public sourcing encountered Wikimedia HTTP 429 and intermittent Open Food Facts HTTP 503 responses. Those failures were not treated as evidence of product identity, and no unrelated fallback was selected. The 25 active package-photo provenance items remain a separate manual review issue. Product inventory, optional configurations and manufacturer specifications were not certified from photographs.

Changes remain local on `feature/microservices-migration`; no commit, push, deployment, production credential change or production-data operation was performed. The pre-existing Gateway configuration edit remains untouched.


Erratum from the final review: ID 1247's archived Bournvita image depicts a flexible pouch, not a tub. The entry remains hidden because its description conflicts with the product and its supplier/packaging evidence is incomplete. See the current recovery report.
