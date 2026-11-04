# Product catalogue recovery — 29 October 2026

> Historical batch. See [current release verification](RELEASE_PREPARATION.md) for 15 visible / 1,302 hidden and the 27 packaging-rights holds. Original batch results below are preserved.

**Verified recovery batch; full catalogue recovery remains incomplete.** Eight products were restored locally, increasing the visible catalogue from 29 to 37. All 1,317 product records remain. Of the 455 manual-review candidates, 447 remain hidden; none were deleted. No commit, push, merge, deployment or production operation was performed.

## Scope and evidence

The initial audit is preserved as historical evidence in [PRODUCT_IMAGE_AUDIT.md](PRODUCT_IMAGE_AUDIT.md). The follow-up [CSV](../tools/image-audit/recovery-review.csv) and [JSON](../tools/image-audit/recovery-review.json) contain a decision for every one of the 455 candidates. Catalogue identity screening is complete for that list; individual external identity/photo/rights verification is **not** complete for every held product. The research column distinguishes those cases.

The [search log](../tools/image-audit/recovery-source-searches.json) records 91 targeted Commons searches. Category and manufacturer research supplemented them. Search results were screened for wrong generations, variants, EXIF-only matches and reuse restrictions. A no-result search is not proof that a reusable image does not exist elsewhere. Manufacturer press material was not adopted where commercial reuse permission was absent.

## Counts

| Result | Count |
| --- | ---: |
| Visible before / after | 29 / 37 |
| Restored from the 455-candidate list | 8 |
| Candidates still hidden | 447 |
| Generated/fictional entries still hidden | 738 |
| Previously hidden fixtures preserved | 95 |
| Total hidden now | 1,280 |
| Total product records preserved | 1,317 |
| Image URL records updated | 33 |
| Manufacturer specification corrections | 3 |
| Retained package photographs replaced with attributed source downloads | 25 |
| Original archived files preserved and hash-verified | 1,884 |
| Additional superseded package assets preserved | 25 |
| Records deleted / prices changed / stock changed | 0 / 0 / 0 |

## Restored products

| ID | Product | Verified photograph | Photo license |
| --- | --- | --- | --- |
| 1045 | Samsung 980 PRO SSD 1TB | [D-Kuru](https://commons.wikimedia.org/wiki/File:Samsung_980_PRO_PCIe_4.0_NVMe_SSD_1TB-top_PNr%C2%B00915.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 1193 | iPhone 5s | [Maurizio Pesce from Milan, Italia](https://commons.wikimedia.org/wiki/File:Apple_iPhone_5s_(15028878316).jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| 1194 | iPhone 6 | [Beamish4](https://commons.wikimedia.org/wiki/File:Apple_iPhone_6_(Gold)_-_Front.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 1195 | iPhone 13 Pro | [Hajoon0102](https://commons.wikimedia.org/wiki/File:Back_of_the_iPhone_13_Pro.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 1243 | Original Oreo | [Open Food Facts — uploaded by foodless](https://world.openfoodfacts.org/product/7622202225512) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| 1261 | Thé latté chocolat noisette & chaï | [Open Food Facts — uploaded by kiliweb](https://world.openfoodfacts.org/product/7612100918418) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| 1355 | Nike Air Jordan 1 Retro High | [Ting Him Mak from Hong Kong, China](https://commons.wikimedia.org/wiki/File:Air_Jordan_1_(29361675221).jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| 1422 | NOCO Boost Plus GB40 1000A Jump Starter | [Tony Webster from Minneapolis, Minnesota, United States](https://commons.wikimedia.org/wiki/File:NOCO_Genius_Boost_GB40_-_Car_Battery_Booster_Jump_Starter_(27189494027).jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |

The three earlier package rejections were corrected as follows: the Oreo packet visibly carries Cadbury co-branding; the Twinings chai carton is correctly branded Twinings; the Bournvita asset is a flexible pouch, not a tub. Oreo and Twinings were restored. **Bournvita (1247) remains hidden** because its description lists apparent confectionery ingredients and must be corrected from an authoritative product source before recovery. Its photograph alone does not validate the record.

## Verified specification corrections

The owner explicitly authorized manufacturer-verifiable specification corrections. Only the `specifications` field changed for these three records. Their prior values remain in a separate private rollback journal. Generated seller-warranty promises were removed; actual seller coverage is unverified. Prices, stock, identities and descriptions were preserved.

| ID | Verified dimensions (height × width × depth) | Other recorded facts | Primary source |
| --- | --- | --- | --- |
| 1193 | 123.8 × 58.6 × 7.6 mm | 4-inch display; Apple A7 | [Apple iPhone 5s](https://support.apple.com/en-ie/111973) |
| 1194 | 138.1 × 67.0 × 6.9 mm | 4.7-inch display; Apple A8 | [Apple iPhone 6](https://support.apple.com/en-ie/111954) |
| 1195 | 146.7 × 71.5 × 7.65 mm | 6.1-inch OLED; A15 Bionic | [Apple iPhone 13 Pro](https://support.apple.com/en-by/111871) |

The new admin endpoint accepts expected version/name/original specifications plus the correction and an HTTPS source. It locks the row, rejects stale edits and does not accept price or stock. The maintenance tool defaults to dry-run, verifies the entire plan before writing, journals before its first mutation, and verifies every unrelated field across all 1,317 products afterward. A source URL is provenance supplied by the reviewer; the endpoint does not itself certify the truth of arbitrary source content.

## Attribution for the 25 retained package photographs

All 25 old untraced files were replaced with freshly downloaded, visually matching Open Food Facts front images. This verifies the provenance of the **new source downloads**; it does not retroactively establish the original files’ photographers. The credit identifies the selected-image uploader supplied by Open Food Facts, rather than treating the product-record creator as the photographer. Source image IDs, image metadata and download URLs are preserved in [source-evidence.json](../frontend/public/catalog-verified/source-evidence.json).

| ID | Product | Source / barcode | Supplied uploader |
| --- | --- | --- | --- |
| 1237 | Chocapic | [3387390123210](https://world.openfoodfacts.org/product/3387390123210) | org-nestle-france |
| 1238 | NESTLE CHOCAPIC BIO Céréales - Boite de 375g | [7613036669146](https://world.openfoodfacts.org/product/7613036669146) | org-nestle-france |
| 1239 | RICORE Original, Café & Chicorée, Boîte 100g | [3033710073467](https://world.openfoodfacts.org/product/3033710073467) | mougui |
| 1240 | Nestlé dessert Noir | [7613035040823](https://world.openfoodfacts.org/product/7613035040823) | org-nestle-france |
| 1241 | Chicorée & Café, RICORÉ® L'Original, Boîte de 260g | [7613035676497](https://world.openfoodfacts.org/product/7613035676497) | afscristina |
| 1242 | Arôme MAGGI | [3033710084913](https://world.openfoodfacts.org/product/3033710084913) | vantharith |
| 1244 | dairy milk | [7622202334009](https://world.openfoodfacts.org/product/7622202334009) | macrofactor |
| 1245 | Hot Chocolate Powder | [5034660021582](https://world.openfoodfacts.org/product/5034660021582) | rac1975 |
| 1246 | Dark Chocolate | [7622210098917](https://world.openfoodfacts.org/product/7622210098917) | macrofactor |
| 1248 | Bournville Cocoa | [5034660021445](https://world.openfoodfacts.org/product/5034660021445) | cholloway00 |
| 1249 | CORN FLAKES | [3159470000120](https://world.openfoodfacts.org/product/3159470000120) | openfoodfacts-contributors |
| 1250 | 098381 Pringles Paprika | [5053990161669](https://world.openfoodfacts.org/product/5053990161669) | foodless |
| 1251 | Müsli-Tresor-Choco Nut | [5053827199568](https://world.openfoodfacts.org/product/5053827199568) | macrofactor |
| 1252 | Cereales special K original | [5050083296079](https://world.openfoodfacts.org/product/5050083296079) | foodless |
| 1253 | Céréales Extra Pépites Chocolat Noisettes | [3159470005071](https://world.openfoodfacts.org/product/3159470005071) | gala-nafikova |
| 1254 | Céréales Miel Pops | [5053827110983](https://world.openfoodfacts.org/product/5053827110983) | municorn-calorie-counter-app |
| 1255 | Céréales All Bran Kellogg's Fibre Plus | [3159470001424](https://world.openfoodfacts.org/product/3159470001424) | thaialagata |
| 1256 | Trésor Chocolat au Lait | [5053827199667](https://world.openfoodfacts.org/product/5053827199667) | kiliweb |
| 1257 | THE VERT NATURE GUNPOWDER | [5055953900292](https://world.openfoodfacts.org/product/5055953900292) | kiliweb |
| 1258 | Thé earl grey | [5055953902531](https://world.openfoodfacts.org/product/5055953902531) | iiitsu |
| 1259 | Thé Earl Grey coffret | [5055953902494](https://world.openfoodfacts.org/product/5055953902494) | kiliweb |
| 1260 | Russian Earl Grey | [5055953900582](https://world.openfoodfacts.org/product/5055953900582) | nutrinet-sante |
| 1262 | Thé vert saveur citron 25 sachets de 2 g | [5055953900100](https://world.openfoodfacts.org/product/5055953900100) | sasa |
| 1263 | Twinning Thé Vert Menthe | [5055953900117](https://world.openfoodfacts.org/product/5055953900117) | kiliweb |
| 1264 | Thé vert | [5055953902463](https://world.openfoodfacts.org/product/5055953902463) | kiliweb |

Open Food Facts publishes photographs under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), permitting commercial reuse subject to attribution and share-alike obligations. Its [licensing documentation](https://openfoodfacts.github.io/documentation/docs/Product-Opener/api/tutorials/license-be-on-the-legal-side/) separately notes that packaging artwork can carry additional copyright or other rights. **Photograph-license verification does not constitute clearance of every underlying packaging graphic or trademark for every commercial jurisdiction. That publication review remains open.** Database and individual-content licensing are separate from the image license.

The 25 superseded files remain byte-for-byte in `tools/image-audit/superseded-package-assets/`, with hashes and original paths in its adjacent manifest. They are absent from public assets and production output. All 1,884 original archived assets remain untouched. No historical image was deleted.

All active derivatives are WebP images resized proportionally and padded, without fabricating product details. Source dimensions are recorded separately: 1,000-pixel output does not imply 1,000-pixel source quality. The Earl Grey coffret (1259, 400×397 source) and mint green tea (1263, 400×205 source) still need higher-resolution supplier photographs for a polished commercial release. Their matching, attributed photos were retained rather than replaced by unrelated pictures.

## Products still requiring review

All 447 held IDs and reasons are in the recovery CSV/JSON. Typical unresolved cases include generic names without exact model/variant identifiers, invented dimensions/warranty fields, uncertain brand assignments, photographs of a different generation or size, and no approved reusable image. Examples: Watch7 (1043) has no verified 44 mm photo; Dell XPS 13 9300 (1154) has a promising licensed photo but unresolved seeded specifications; iPhone X (1196) has candidate photos but incomplete specification and final source review.

The 738 generated/fictional entries remain hidden and were not reclassified as genuine merely because a similar stock photograph exists. Existing names, inventory and prices are preserved; photo identity checks are not proof of supplier stock authenticity, condition, storage/color options, shelf life, warranty eligibility or current market pricing. Some inherited descriptions and sustainability scores still require separate factual curation; the previously retained Galaxy S24 description’s eight-year update claim is one known example. No whole-catalogue metadata certification is claimed.

## Verification results

| Verification | Result |
| --- | --- |
| Frontend automated tests | 39 passed, 0 failed |
| Product Service automated tests | 50 passed, 0 failed |
| Recommendation Service automated tests | 59 passed, 0 failed |
| Restoration/specification maintenance tests | 10 passed, 0 failed on final run |
| Gateway integration | 17 groups passed |
| Production frontend build | Passed with an HTTPS Gateway API base |
| Translation keys | 1,043 keys across 3 locales resolved |
| Lint | 0 errors; 103 existing warnings |
| Asset restoration helper | Dry-run validated both the 1,884-file archive and 25-file superseded archive |

An earlier maintenance-test run failed one case with a temporary local `ECONNRESET`; eight cases passed in that run. The isolated sequential rerun passed all nine then-present cases, and the final run passed all ten after adding interruption coverage. The transient failure is not omitted or counted as a clean first run. No known automated assertion failure remains.

Gateway checks verify exactly 37 visible identities and image URLs, all 37 product details and HTTP image hashes, matching built assets, exclusion of hidden products from listings/search, hidden-product purchase rejection, related/personalized recommendations, public source/license credits, customer authorization denial and stale admin-edit rejection. Five checkout cases match frontend subtotal, discounts, tax, shipping and totals (₹283.82, ₹495.16, ₹683.01, ₹847.39 and ₹518.64). No order, payment or reservation was created.

Fresh browser checks covered the storefront landing/grid, filtered catalogue, product detail with attribution, comparison, cart and wishlist. Recorded in-view product images completed loading with nonzero natural width. Comparison showed the corrected iPhone specifications. Lazy images outside the viewport were not labelled broken merely because they had not loaded yet. A synthetic customer started and finished with an empty cart and wishlist, comparison selection was cleared, and the test account was signed out. Screenshots and DOM loading observations are private in `.local/catalog-recovery/browser/`. This is sampled browser coverage plus complete HTTP checks of all 37 images, not every product in every browser. The `/` route is the sign-in landing page; the storefront/home and catalogue are on `/products`.

## Data preservation and reversibility

A consistent seven-schema database backup and SHA-256 manifest were captured before changes in `.local/catalog-recovery/backup/`. A second snapshot and a table-data comparison are private under the same task directory. Of 89 tables, 84 have identical complete INSERT-statement data. Customer/user, order, order-item, payment, address, group-order and wishlist contents are unchanged. All pre-existing notification watchers are unchanged.

The five changed data tables are `shopease_product.products` (planned edits), `shopease_order.service_outbox`, `shopease_notification.service_inbox` (test wishlist event processing), `shopease_notification.product_watchers` (one additional inactive watcher for the synthetic test customer and SSD), and `shopease_recommendation.query_history` (verification searches). The inactive test watcher is bookkeeping, not an active customer subscription. Backups contain sensitive customer data/password hashes and remain ignored/private; no production restore or credential change was made.

The image journal is `.local/catalog-recovery/images-journal.json`; the independent specification journal is `.local/catalog-recovery/specifications-journal.json`. Both contain originals. No startup or deployment automatically applies a recovery plan. See [maintenance instructions](../tools/image-audit/README.md) for guarded rollback.

The current branch remains `feature/microservices-migration` at `525a051e4b7fc6e0a4dcf607fa06dc19f09647d4`; changes are uncommitted. `main` remains `228475944356dcb36241e902000d9187b357360d`. Pre-existing Gateway configuration changes were preserved. All eight service health checks passed on local startup; the legacy backend was not started or removed. Nothing was pushed, merged or deployed.

**Remaining work:** verify the 447 held candidates individually, resolve supplier/model and seeded-metadata conflicts, improve the two low-resolution package sources, and review underlying packaging/trademark permissions before commercial publication. This report does not declare full catalogue recovery or deployment readiness.
