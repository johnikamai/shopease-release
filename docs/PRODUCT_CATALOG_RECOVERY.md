# Product catalogue recovery and image quality — 29–30 October 2026

> Historical 41-product recovery batch. The [30 October release verification](RELEASE_PREPARATION.md) supersedes current counts: 15 visible / 1,302 hidden, after one further recovery and 27 reversible packaging-rights holds. Decisions and measurements below remain historical evidence.

**Current verified state: 41 visible products, 1,276 hidden products, and all 1,317 original records preserved.** This batch restored four products and upgraded two low-resolution photos. All 447 remaining candidates received an explicit review disposition; 443 remain hidden. Full catalogue recovery and commercial packaging-image clearance remain incomplete. No commit, push, merge or deployment was performed.

## Reconciliation of 124, 29 and 37

The surviving snapshots establish 1,317 total records, including 95 fixtures already hidden before image cleanup. There were 1,222 customer-visible records. The cleanup hid 1,193 additional entries and retained 29 visible reviewed products.

**1,317 − 1,193 = 124 includes the 95 already-hidden fixtures. 124 − 95 = 29 customer-visible products.** The first recovery added eight products (29 + 8 = 37). This batch added four (37 + 4 = 41). The 124 figure was a mixed-scope total; no surviving evidence establishes it as an actual Gateway-visible count. It should not be described as 87 legitimate products subsequently deleted. No product was deleted.

The machine-readable [count reconciliation](../tools/image-audit/count-reconciliation.json) preserves those scopes. `GET /api/admin/catalog/status` now explicitly returns `totalProducts`, `visibleProducts` and `hiddenProducts`; Gateway verified 1,317 / 41 / 1,276. Its historical `fullySeeded` field still concerns stored seed counts, not photo quality or commercial readiness.

| Current result | Count |
| --- | ---: |
| Visible before / after this batch | 37 / 41 |
| Newly restored products | 4 |
| Cumulative restorations after the initial 29-product cleanup | 12 |
| Remaining review candidates hidden | 443 |
| Generated/fictional entries hidden | 738 |
| Previously hidden fixtures preserved | 95 |
| Total hidden | 1,276 |
| Total records preserved | 1,317 |
| Image URL updates this batch | 6 |
| Specification corrections this batch | 12 |
| Description corrections this batch | 1 |
| Product records deleted / prices changed / stock changed | 0 / 0 / 0 |

The [initial audit](PRODUCT_IMAGE_AUDIT.md), [first recovery report](PRODUCT_CATALOG_RECOVERY_BATCH1.md), original 1,222-row review and first-batch 455-row recovery decisions remain available as history.

## Restored photographs and sources

The first eight rows below were restored in the previous batch; the final four are newly restored. All are exact named models/packages, not arbitrary family substitutes. Source, creator, license, changes, dimensions and output hash are recorded in the [active manifest](../frontend/src/utils/reviewedProductPhotos.json), [source evidence](../frontend/public/catalog-verified/source-evidence.json) and [public credits](../frontend/public/catalog-verified/CREDITS.html).

| ID | Product | Photograph / creator | License | Batch |
| --- | --- | --- | --- | --- |
| 1045 | Samsung 980 PRO SSD 1TB | [D-Kuru](https://commons.wikimedia.org/wiki/File:Samsung_980_PRO_PCIe_4.0_NVMe_SSD_1TB-top_PNr%C2%B00915.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | Previous |
| 1193 | iPhone 5s | [Maurizio Pesce from Milan, Italia](https://commons.wikimedia.org/wiki/File:Apple_iPhone_5s_(15028878316).jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | Previous |
| 1194 | iPhone 6 | [Beamish4](https://commons.wikimedia.org/wiki/File:Apple_iPhone_6_(Gold)_-_Front.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | Previous |
| 1195 | iPhone 13 Pro | [Hajoon0102](https://commons.wikimedia.org/wiki/File:Back_of_the_iPhone_13_Pro.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | Previous |
| 1243 | Original Oreo | [Open Food Facts — uploaded by foodless](https://world.openfoodfacts.org/product/7622202225512) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Previous |
| 1261 | Thé latté chocolat noisette & chaï | [Open Food Facts — uploaded by kiliweb](https://world.openfoodfacts.org/product/7612100918418) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Previous |
| 1355 | Nike Air Jordan 1 Retro High | [Ting Him Mak from Hong Kong, China](https://commons.wikimedia.org/wiki/File:Air_Jordan_1_(29361675221).jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | Previous |
| 1422 | NOCO Boost Plus GB40 1000A Jump Starter | [Tony Webster from Minneapolis, Minnesota, United States](https://commons.wikimedia.org/wiki/File:NOCO_Genius_Boost_GB40_-_Car_Battery_Booster_Jump_Starter_(27189494027).jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | Previous |
| 1154 | New DELL XPS 13 9300 Laptop | [Green-Curtain](https://commons.wikimedia.org/wiki/File:Dell_XPS_13_9300.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | Current |
| 1196 | iPhone X | [Gregory Varnum](https://commons.wikimedia.org/wiki/File:Apple_iPhone_X_-_front_(8121).jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | Current |
| 1203 | Samsung Galaxy S7 | [Kārlis Dambrāns from Latvia](https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_S7.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | Current |
| 1204 | Samsung Galaxy S8 | [C.Stadler/Bwag](https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_S8_Duos,_Startbildschirm.JPG) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | Current |

The four new models have manufacturer-verified factual specifications. Their photos were visually checked against model captions and product design. Rejected alternatives included an S10+ labelled “S10”, S7 exhibition/group shots, an S8 drawing, and AirPods Max in Sky Blue or Space Grey instead of Silver. No AI-generated photograph or unlicensed manufacturer press image was used. No previous correct photo was undone: 35 of the earlier 37 photo files remain byte-identical; the other two were upgraded and their originals archived.

## Both low-resolution images upgraded

| ID | Product | Previous source | New original / usable crop | Source credit and license |
| --- | --- | --- | --- | --- |
| 1259 | Thé Earl Grey coffret, 200g tin | 400 × 397 | 2,622 × 2,599; full front retained | [Open Food Facts upload 12, fgouget](https://images.openfoodfacts.org/images/products/505/595/390/2494/12.jpg), CC BY-SA 3.0 |
| 1263 | Twinning Thé Vert Menthe | 400 × 205 | 2,000 × 2,666 original; 1,970 × 1,080 crop around the entire matching box | [Open Food Facts upload 1, openfoodfacts-contributors](https://images.openfoodfacts.org/images/products/505/595/390/0117/1.jpg), CC BY-SA 3.0 |

These are larger uploads of the same barcodes and visibly matching products. They were proportionally resized/padded to 1,000 × 1,000 WebP; pixel detail was not invented. The mint crop coordinates are recorded in the manifest. Consumer-photo lighting remains visible; the output dimensions are not presented as proof of studio quality. The two earlier files remain in `quality-superseded-assets/`, with original URL and hash in its manifest. Their former public URLs are no longer shipped.

## Review of all 447 candidates

Every remaining record was screened for exact model/style/GTIN, brand assignment, recorded specifications, source evidence and photo/variant permission. External research was targeted to identifiable candidates. Missing-identifier records are **not** claimed to have received exhaustive independent web verification. A product was not restored solely because its name resembles a real brand or an image file exists.

The complete [447-row CSV](../tools/image-audit/final-candidate-review.csv) and [JSON](../tools/image-audit/final-candidate-review.json) list each ID, disposition, identity status, blocker, manufacturer source where verified, and required manual action. The cumulative [455-row recovery record](../tools/image-audit/recovery-review.csv) includes both batches. The prior version remains in `recovery-review-batch1.csv`/`.json`.

| Remaining blocker | Products |
| --- | ---: |
| Generic model, pack, supplier or private-label bundle identity missing | 232 |
| Category-wide seeded brand assignments / generated specifications without a SKU | 90 |
| Automotive part/pack/fitment and authorized exact photo still needed | 49 |
| Fashion style/reference, color/material and permitted photo still needed | 32 |
| Vehicle model year/trim and credible supplier/stock evidence missing | 10 |
| Cosmetic/fragrance formula, concentration/volume and photo rights unverified | 9 |
| Manufacturer model/facts verified; exact photo or variant not approved | 8 |
| Watch reference, dial, case size/material or duplicate-name identity unresolved | 8 |
| Other individual conflicts listed below | 5 |
| **Total still hidden** | **443** |

The five individual conflicts are Watch7 case size (1043), AirPods generation/case (1172), no verified released retail AirPower SKU (1174), HomePod mini “Cosmic Grey” versus manufacturer “Space Grey” (1175), and Bournvita’s conflicting ingredients/description (1247). The Bournvita archive is a pouch, not a tub; the earlier tub statement was an audit error. A matching pouch photo alone does not validate its description or packaging rights. No claim that every held item is fictional is made.

## Manufacturer-verifiable metadata

The owner previously authorized factual corrections with original-value journaling. Twelve specification records were corrected; eight of those products remain hidden pending an exact permitted photograph. Unsupported generated warranties were replaced with explicit seller-warranty uncertainty. Recorded identities, prices, stock and other fields were preserved. Regional/configurable CPU/RAM/storage choices were not guessed.

| ID | Product | Visibility after review | Manufacturer reference |
| --- | --- | --- | --- |
| 1154 | New DELL XPS 13 9300 Laptop | Restored | [Verified reference](https://www.dell.com/support/manuals/en-us/xps-13-9300-laptop/xps-13-9300-setup-and-specifications/dimensions-and-weight?guid=guid-a2ec334b-aeb0-402e-a579-9d896d8c2df0&lang=en-us) |
| 1196 | iPhone X | Restored | [Verified reference](https://support.apple.com/en-kw/111864) |
| 1203 | Samsung Galaxy S7 | Restored | [Verified reference](https://news.samsung.com/us/samsung-introduces-galaxy-s7-galaxy-s7-edge-center-new-mobile-world/) |
| 1204 | Samsung Galaxy S8 | Restored | [Verified reference](https://news.samsung.com/in/smartphones-without-limits-samsung-galaxy-s8-and-galaxy-s8-launched-in-india) |
| 1173 | Apple AirPods Max Silver | Still hidden | [Verified reference](https://www.apple.com/by/airpods-max/specs/) |
| 1214 | iPad Mini 2021 Starlight | Still hidden | [Verified reference](https://support.apple.com/en-us/111886) |
| 1200 | Realme C35 | Still hidden | [Verified reference](https://www.realme.com/mea-en/realme-c35/specs) |
| 1201 | Realme X | Still hidden | [Verified reference](https://www.realme.com/in/realme-x/specs) |
| 1205 | Samsung Galaxy S10 | Still hidden | [Verified reference](https://www.samsung.com/hk_en/support/mobile-devices/key-differences-between-the-galaxy-s10-phones/) |
| 1150 | Apple MacBook Pro 14 Inch Space Grey | Still hidden | [Verified reference](https://support.apple.com/en-us/111902) |
| 1202 | Realme XT | Still hidden | [Verified reference](https://www.realme.com/id/realme-xt/specs) |
| 1153 | Lenovo Yoga 920 | Still hidden | [Verified reference](https://psref.lenovo.com/syspool/Sys/PDF/Lenovo_Laptops/Yoga_920_13IKB/Yoga_920_13IKB_Spec.PDF) |

The exact before/after specification text and sources are in [final-metadata-corrections.json](../tools/image-audit/final-metadata-corrections.json). Galaxy S24 (1039) had a separate false eight-year update promise; its description now states seven generations of OS upgrades and seven years of security updates **from launch**, matching [Samsung’s announcement](https://news.samsung.com/sg/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series). Its hardware specification text was retained.

The admin correction endpoint now also accepts an optional description correction with its expected original value. Version, name and original specifications/description must match; stale edits are rejected. Requests accept no price/stock fields. Tools default to dry-run, journal before writes, and protect independent later edits during rollback. This is reviewer-supplied source evidence, not automatic certification of arbitrary source URLs.

## Packaging-image rights: explicit remaining gate

**The photograph licenses/attribution are documented; separate packaging-artwork clearance remains unverified for 27 active food photographs. This concern has not been labelled resolved.** The per-asset [rights register](../tools/image-audit/image-rights-review.json) records the source, photo license, credit and outstanding action for every active image.

[Open Food Facts](https://openfoodfacts.github.io/documentation/docs/Product-Opener/api/tutorials/license-be-on-the-legal-side/) licenses its photographs under CC BY-SA and expressly distinguishes underlying graphical rights. [Creative Commons](https://creativecommons.org/faq/) also explains that trademark and other separate rights are not automatically licensed. Public accessibility, an uploader name, or a manufacturer brand name is insufficient evidence of all relevant permissions. Producer-contributed open photos provide provenance but are not treated here as a blanket all-territory trademark/artwork clearance.

For commercial publication, obtain a suitable manufacturer/supplier grant covering the intended photo/artwork use, or record a competent use-specific assessment of the lawful basis for that use. No finding that every depicted trademark requires a separate grant is asserted; the release decision needs evidence for its actual context. See [packaging rights review](PACKAGING_IMAGE_RIGHTS_REVIEW.md) for the 27-item list and concrete evidence to obtain. No owner was contacted and no permission was invented.

`node tools/image-audit/check-images.mjs` passes image/integrity/attribution checks. Its explicit `--commercial` mode currently exits **2**, reporting this 27-item project publication gate. That is an intentional unresolved-rights result, not a passed commercial clearance. It is not wired to publish or modify any hosting service. Existing local demo products were preserved for review; no commercial deployment was authorized or performed.

## Browser findings and verification

The cart thumbnail initially collapsed to zero width at a 304px viewport. The cart now uses a narrow-screen grid with a fixed 64px thumbnail and wrapping quantity/price/remove controls. A coupon row also wraps instead of widening the page. Browser measurements confirmed a 64px rendered photo and page width equal to the 304px viewport; checkout calculations/handlers were not changed.

| Check | Current result |
| --- | --- |
| Frontend automated tests | 41 passed, 0 failed |
| Product Service automated tests | 53 passed, 0 failed |
| Recommendation Service automated tests | 59 passed, 0 failed |
| Maintenance/restoration/rollback tests | 13 passed, 0 failed |
| Gateway integration | 19 groups passed |
| Active photo decoding/hash/source/license checks | 41 / 41 passed |
| Existing and added archive hashes | 1,911 / 1,911 passed |
| Frontend production build | Passed with an HTTPS Gateway API base |
| Translation keys | 1,043 keys in 3 locales resolved |
| Lint | 0 errors; 103 existing warnings |
| Service health | Eureka, Gateway and six services UP (8/8) |
| Commercial packaging-image gate | **Blocked: 27 uses require further clearance evidence** |

Fresh browser checks covered all four restored product details and both upgraded tea details, storefront grid, the nine-product Electronics catalogue, S7/S8 comparison, and the high-resolution tea image in cart and wishlist. All recorded images completed loading with nonzero natural width. The test customer began and ended with an empty cart/wishlist; comparison was cleared and the account signed out. No order or payment was submitted. A browser connection was interrupted during machine suspension; a fresh local tab completed the wishlist verification afterward. An initial browser add-to-cart interaction did not populate the cart; an explicit verified button interaction succeeded. No remaining functional failure was established from that automation retry.

Gateway checks verify the exact 41 public identities, all detail/image HTTP responses and production image hashes, explicit stored/visible/hidden counts, hidden-product purchase rejection, recommendations, source credits, stale/admin authorization guards, all protected product fields and five checkout-total cases. Totals remain ₹283.82 / ₹495.16 / ₹683.01 / ₹847.39 / ₹518.64. No financial transaction or stock reservation was created. This is relevant image/checkout coverage, not a new full six-service migration certification or every-browser audit.

## Preservation and rollback

Consistent seven-schema before/after backups and SHA-256 manifests are private in `.local/catalog-final-review/backup/` and `after-backup/`. Of 89 tables, 84 have identical complete INSERT data. Customer/user, order/order-item, payment, address, group and wishlist data remain unchanged, as do all pre-existing notification watchers. AUTO_INCREMENT counters are not asserted unchanged.

Five table-data differences are expected: product edits, order outbox and notification inbox processing for the temporary wishlist test, one additional **inactive** test watcher for product 1259 on the synthetic account, and recommendation query history. The full product-field checks preserve all 1,317 IDs, prices, inventory quantities, reorder data and unplanned fields. No database record was deleted by the maintenance operation; only its newly created temporary wishlist entry was removed during test cleanup, restoring the original empty test list. No existing customer/order record was removed.

The 1,884 original archived files and 25 earlier superseded package files are unchanged. Two replaced quality assets were additionally archived; all 1,911 archive hashes pass. Source candidates and backups are not included in the public frontend. The new quality archive is excluded from Docker contexts.

Current private journals: `.local/catalog-final-review/metadata-journal.json` and `image-journal.json`. Both are verified and retain originals. The frontend’s prior 37-entry manifest/mapping and credits were also copied before changes. Rollback requires reviewing intervening edits, restoring the two original physical files if their old URLs are needed, then reversing the current image/visibility and metadata journals. The shared frontend policy/credits must be deliberately reverted or updated for a full UI policy rollback. Nothing automatically reapplies a plan at startup. See [maintenance instructions](../tools/image-audit/README.md).

Work remains on `feature/microservices-migration`, HEAD `525a051e4b7fc6e0a4dcf607fa06dc19f09647d4`. `main` remains `228475944356dcb36241e902000d9187b357360d`. Existing Gateway edits were preserved. No commit, push, merge, deployment, production data change, credential change or archive deletion was performed.

**Manual work still required:** the 443 held IDs in the final candidate CSV and the 27 active packaging uses in the rights register. Supplier/model/variant proof and reusable exact photos are needed as listed; packaging use needs its own documented basis. These limits prevent a claim of complete catalogue recovery or commercial readiness.
