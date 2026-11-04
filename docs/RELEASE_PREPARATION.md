# ShopEase release verification — 30 October 2026

> **Current local status — 1 November 2026:** the owner-approved working-file integration and three reviewed corrections are complete on `feature/microservices-migration`, with application commit `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc`. Two separately approved legacy-launcher path corrections are also included. The 26 overlap resolutions are preserved. Fresh canonical staged-tree verification passed all ten Java module builds, 466 automated tests, seven configuration guards, production frontend build and secret scanning (0 findings); lint remains 0 errors/38 warnings. OSV reports 0 findings across 257 dependency versions. The original 89-table database was checked read-only; all 1,938 archived files are excluded from new Git additions and hash-verified. Older tracked legacy copies/history still require separate review before any push. The 17/23/13 Gateway/catalog/smart runtime results and nine-image vulnerability results below are prior integration evidence, not newly repeated runtime/image scans. Historical claims below that the original branch is unintegrated, unchanged or awaiting local integration/commit approval are superseded by this paragraph. No push, merge, cloud deployment, live payment or external delivery has occurred; provider staging and public launch still require separate approval. See [the completed Git review](FINAL_GIT_COMMIT_REVIEW.md).


> Latest execution results and outstanding launch gates: [FINAL_RELEASE_CHECKLIST.md](FINAL_RELEASE_CHECKLIST.md). Earlier counts, missing-restore statements and price estimates below describe their original checks.

**Local release preparation completed; public production launch is not approved or verified.** Work remains uncommitted on `feature/microservices-migration`, HEAD `525a051e4b7fc6e0a4dcf607fa06dc19f09647d4`. `main` remains `228475944356dcb36241e902000d9187b357360d`. No commit, push, merge, deployment, cloud provisioning, paid purchase, production credential change, external message or real payment was performed.

## Catalog decision and reconciliation

| Result | Count |
| --- | ---: |
| Original product records preserved | 1,317 |
| Visible before this release review | 41 |
| Newly recovered | 1 |
| Reversibly withheld for packaging rights | 27 |
| **Visible now: 41 + 1 − 27** | **15** |
| **Hidden now** | **1,302** |
| Remaining identity/photo candidates | 442 |
| Separate packaging-rights holds | 27 |
| Generated/fictional seed entries still hidden | 738 |
| Previously hidden verification fixtures preserved | 95 |
| Product records deleted / prices changed / stock changed | 0 / 0 / 0 |
| Archived image files hash-verified | 1,938 |
| Legacy backend static files additionally preserved | 1,248 |

Hidden reconciliation: **442 + 27 + 738 + 95 = 1,302**. The earlier 124 figure included 95 already-hidden fixtures; it was not a demonstrated customer-visible count. The verified progression was 29 → 37 → 41, followed by this rights-constrained 15-product subset. The reduction is a reversible publication decision, not deletion of legitimate records.

All 443 incoming candidate decisions were reconciled against the prior 447-row review. [Release candidate CSV](../tools/image-audit/release-candidate-review.csv) and [JSON](../tools/image-audit/release-candidate-review.json) retain each ID, prior identity/source/blocker and current action. Only new evidence triggered further recovery research. No repeated speculative search is represented as new verification of generic or conflicting records.

| Remaining evidence requirement | Count |
| --- | ---: |
| Exact supplier/model/pack identity missing | 232 |
| Seeded category-wide brand assignments without SKU | 90 |
| Exact automotive variant/fitment and authorized photo | 49 |
| Fashion style/reference and variant photo | 32 |
| Vehicle year/trim and supplier/stock evidence | 10 |
| Cosmetic formula/volume and photo rights | 9 |
| Watch reference/dial/case variant | 8 |
| Manufacturer facts verified; exact photo/variant still held | 7 |
| Watch7 case size, AirPods generation, AirPower retail identity, HomePod color conflict, Bournvita description conflict | 5 |
| **Total** | **442** |

## New recovery and photograph evidence

**1200 — Realme C35:** actual black handset rear photograph by **Maksdroider**, [Wikimedia Commons own-work source](https://commons.wikimedia.org/wiki/File:Back_of_realme_C35.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The source names the model and copyright/license grant; the realme mark, three-camera design and nearby shop C35 label match visually. The [manufacturer specification page](https://www.realme.com/mea-en/realme-c35/specs) confirms the model, dimensions and 5,000mAh battery already corrected in the previous batch. No further specification change was needed.

Original photograph: 1,021 × 1,361; published proportional resize/white padding: 1,000 × 1,000 WebP. The handheld shop setting, reflections and security tether remain visible; this is a genuine product photograph, not a studio photograph or proof of seller inventory, condition, RAM/storage or warranty. No pixels were invented. Source HTML, download and original image are cached privately. Attribution and changes are displayed on product detail and in public credits.

Other newly checked results were rejected: the iPad Starlight result depicted the seventh-generation A17 Pro model rather than the 2021 model; the Samsung S10 result mixed S10/S10+/S10e exhibition units. No unrelated, wrong-generation or composite substitute was used. Manufacturer facts and photo permission are separate checks. No AI-generated product image or unrestricted-use assumption about manufacturer website imagery was adopted.

The earlier 35 unchanged photographs and two tea quality upgrades remain preserved through the historical baselines and archives. The tea improvements were not undone; those products are now rights-held. Source/creator/license/hash information for every retained or withheld photo remains in the [rights register](../tools/image-audit/image-rights-review.json), [release photo baseline](../tools/image-audit/release-photo-baseline.json) and [public subset manifest](../frontend/src/utils/reviewedProductPhotos.json).

| Public ID | Product | Source / creator | Photograph license |
| --- | --- | --- | --- |
| 1039 | Samsung Galaxy S24 | [C.Stadler/Bwag](https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_S24,_Sperrbildschirm.JPG) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| 1040 | Samsung Galaxy S24 Ultra | [Raboe001](https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_S24_Ultra_-_by-RaBoe_001.jpg) | [CC BY-SA 3.0 de](https://creativecommons.org/licenses/by-sa/3.0/de/deed.en) |
| 1041 | Samsung Galaxy A55 5G | [Captainmorlypogi1959](https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_A55_5G_2024.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 1045 | Samsung 980 PRO SSD 1TB | [D-Kuru](https://commons.wikimedia.org/wiki/File:Samsung_980_PRO_PCIe_4.0_NVMe_SSD_1TB-top_PNr%C2%B00915.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 1046 | Samsung Galaxy Tab S9 | [AnVuong1222004 (11)](https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_Tab_S9.png) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 1154 | New DELL XPS 13 9300 Laptop | [Green-Curtain](https://commons.wikimedia.org/wiki/File:Dell_XPS_13_9300.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 1193 | iPhone 5s | [Maurizio Pesce from Milan, Italia](https://commons.wikimedia.org/wiki/File:Apple_iPhone_5s_(15028878316).jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| 1194 | iPhone 6 | [Beamish4](https://commons.wikimedia.org/wiki/File:Apple_iPhone_6_(Gold)_-_Front.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 1195 | iPhone 13 Pro | [Hajoon0102](https://commons.wikimedia.org/wiki/File:Back_of_the_iPhone_13_Pro.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 1196 | iPhone X | [Gregory Varnum](https://commons.wikimedia.org/wiki/File:Apple_iPhone_X_-_front_(8121).jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 1200 | Realme C35 | [Maksdroider](https://commons.wikimedia.org/wiki/File:Back_of_realme_C35.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| 1203 | Samsung Galaxy S7 | [Kārlis Dambrāns from Latvia](https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_S7.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| 1204 | Samsung Galaxy S8 | [C.Stadler/Bwag](https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_S8_Duos,_Startbildschirm.JPG) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| 1355 | Nike Air Jordan 1 Retro High | [Ting Him Mak from Hong Kong, China](https://commons.wikimedia.org/wiki/File:Air_Jordan_1_(29361675221).jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| 1422 | NOCO Boost Plus GB40 1000A Jump Starter | [Tony Webster from Minneapolis, Minnesota, United States](https://commons.wikimedia.org/wiki/File:NOCO_Genius_Boost_GB40_-_Car_Battery_Booster_Jump_Starter_(27189494027).jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |


## Rights outcome

All **27** unresolved food-package products were hidden through Gateway, their image URLs cleared, and their **27 photographs moved byte-for-byte outside `frontend/public`** to `tools/image-audit/rights-held-assets/`. Original URLs, names and SHA-256 values are recorded in [the archive manifest](../tools/image-audit/rights-held-assets.json). Admin/history records remain. Customer listing/search/recommendation and purchase quotes exclude the holds. No existing order reference was removed.

The [27-row rights review](PACKAGING_IMAGE_RIGHTS_REVIEW.md) identifies each original OFF product source, supplied uploader credit and photograph license. **Separate packaging-artwork copyright holders and authority to sublicense the intended use remain unestablished.** A supplied credit or producer-labelled upload is not independently established ownership of every depicted element. No permission was invented or requested from third parties. Another open photograph of the same package would not automatically resolve the underlying-use question, so no such substitution was accepted.

[Open Food Facts licensing guidance](https://openfoodfacts.github.io/documentation/docs/Product-Opener/api/tutorials/license-be-on-the-legal-side/) and [Creative Commons separate-rights guidance](https://creativecommons.org/faq/) distinguish photograph licensing from other relevant rights. This project policy does not conclude that all package depiction is unlawful or always needs a brand grant. Restoration requires an appropriate documented permission or a competent use-specific lawful-basis assessment, with attribution and conditions recorded.

`check-images.mjs --commercial` now **passes the 15-photo published subset and explicitly reports 27 withheld uses still unresolved**. This is risk containment, not clearance of those 27. `npm run build` runs a publication preflight that checks rights-review status, license/source/credit, file hashes and the exact public photograph set. Extra or unapproved photo assets fail the build.

Gateway no longer routes `/images/**`, `/product-photos/**` or `/products/**` legacy static aliases. All three tested old image URLs return 404. The active business `/api/products/**` route remains owned by Product Service. All 1,248 legacy backend static files are preserved; no legacy backend source/database was removed. Business requests continue through Eureka to their owners, without a port-8087 fallback.

## Website findings and scope

- Fixed mobile product-card Compare controls covering the primary image link. Compact icon controls retain accessible names; desktop labels remain. A browser image-link click now opens product detail instead of toggling Compare.
- Final screenshot inspection also exposed clipped prices/cart controls in two-column cards at 319px, despite the outer page fitting. Catalog and recommendation grids now use one column on narrow phones and add columns at wider breakpoints. Browser inspection confirmed all 15 mobile cards have equal content/client widths (272px) and fully visible prices/cart controls. This correction is included in the final frontend test/build rerun.
- Corrected the admin dashboard label to **Visible Products** in all three locales: its existing aggregation counts public products. The catalog status endpoint separately verifies 1,317 total / 15 visible / 1,302 hidden.
- Admin statistics also use one column on narrow screens and wrap long formatted amounts, preventing a large historical order-value figure from being clipped inside a two-column card. No financial calculation or stored value changed.
- Removed **43 unused-code warnings**: unused imports, catch bindings, one unused parameter binding and dead helpers/declarations. No working cart/pricing/approval handler was replaced. **60 warnings remain**, with no lint errors: 33 state-in-effect, 18 effect-dependency and 9 component-export warnings. They are not suppressed. Broad effect rewrites were deferred because they can change loading, retry and language behavior; passing browser checks do not certify every effect lifecycle.
- Browser review covered the root/login page (the existing root route is Login), catalog/storefront hero, product details, cart/checkout quote, wishlist, comparison, admin dashboard and preserved inventory. Checked narrow 319px and desktop 1280px viewports; page widths stayed within their viewports. All 15 catalog photos loaded after normal scrolling. Realme photo loaded in detail, cart, wishlist and comparison; cart thumbnail remains 64px. Comparison's own horizontal table scrolling is retained.
- Customer login succeeded. A synthetic checkout address produced a quote and enabled the existing CASH order control; **no order was submitted**. CARD/UPI remain explicitly labelled mock options only when the server's demo flag is enabled. The local fixture configuration already enables mock payments; no real provider was enabled. Production Blueprint defaults keep the demo flag false.
- Existing saved staff fixtures are **SUSPENDED**. Browser sign-in correctly rejected the attempted suspended account. No approval/role/password was changed to force success. **Active staff dashboard browser verification remains blocked by fixture status**; isolated staff security/permission tests passed. An approved test staff account is required in isolated staging.
- Cart/comparison returned to empty; only the newly created synthetic wishlist entry was removed, restoring its original empty state. Existing wishlist rows were untouched. Test sessions were signed out and temporary viewport overrides reset.

Browser evidence is private under `.local/release-preparation/browser/`. The fresh tab remains on the restored Realme detail page. No remaining image-rendering or purchase-guard defect was found in these tested journeys; this is not a claim that every site feature/browser is defect-free.

## Fresh verification results

| Suite/check | Passed | Failed/errors/skipped |
| --- | ---: | --- |
| Shared Java library | 4 | 0 / 0 / 0 |
| Auth | 23 | 0 / 0 / 0 |
| Product | 53 | 0 / 0 / 0 |
| Order | 58 | 0 / 0 / 0 |
| Payment | 5 | 0 / 0 / 0 |
| Notification | 4 | 0 / 0 / 0 |
| Recommendation | 59 | 0 / 0 / 0 |
| Preserved legacy backend | 154 | 0 / 0 / 0 |
| **Java total** | **360** | **0 / 0 / 0** |
| Frontend | 42 | 0 / 0 / 0 |
| Journal/apply/rollback maintenance | 13 | 0 / 0 / 0 |
| **Automated-test total** | **415** | **0 / 0 / 0** |
| Current Gateway release groups | 23 | 0 |
| Additional Gateway route checks | 3 PASS groups | 0 |
| Public photograph decode/hash/source/license checks | 15 | 0 |
| Archive SHA-256 checks: 1,884 + 25 + 2 + 27 | 1,938 | 0 |
| Translation keys | 1,043 × 3 locales | 0 missing |
| Frontend production build/publication preflight | Passed | — |
| Lint | 0 errors | 60 warnings |
| Eureka + Gateway + six service health | 8 UP | 0 |
| Service-reference audit | Passed | 0 orphan references |
| Migration audit | 33 source / 33 migrated tables inspected | 0 missing original IDs; 0 native order/payment mismatches; 0 pending business outbox events |
| Three Blueprint configurations + isolated Compose validation | Passed against freshly downloaded official schema | No cloud execution |
| Diff whitespace check | Passed | — |

Gateway and Eureka have **no unit test cases of their own**; their Maven phases/package checks succeeded and their live health/routing behavior was checked separately. Java tests use isolated H2 fixtures. All totals above are fresh runs, not copied from the preceding 166-test report.

Initial verification issues were resolved: restricted local sockets required approved local access; overlapping test attempts were stopped; the legacy module had an invalid cached class file and passed all 154 tests after rebuilding generated output; an old photo test needed the newly documented restoration/rights-hold expectations; a new Gateway assertion initially assumed Auth owned the staff summary, whereas the existing Product aggregation intentionally owns that endpoint. The corrected expectation also separately verifies Auth's staff-list route. No backend owner was changed to make that assertion pass.

The five checkout parity cases now use four in-stock published products, because food products are withheld: **₹88,498.82 / ₹2,29,802.76 / ₹2,59,124.81 / ₹2,57,265.49 / ₹1,76,997.64**. Frontend bundle discounts, shipping, tax and authoritative Gateway totals match. The different values from prior tea-based tests reflect different inputs; the formulas were not changed.

The stateful `node run_integration_tests.js` acceptance runner was **not rerun against the preserved database**: it creates accounts/products/orders/payments and modifies stock. Its historical passes are not fresh release evidence. Run it on an approved isolated restore with external sends disabled before launch, including checkout/cancellation/refund, group orders and active staff journeys. No fresh real-provider email, SMS, LLM, online-payment, load, failover or cloud end-to-end result is claimed.

## Preservation evidence and local recovery

Consistent seven-schema before/after SQL exports and SHA-256 manifests are private in `.local/release-preparation/backup/` and `after-backup/`. A failed initial restricted backup artifact was retained but is not a valid backup; only manifest-verified exports were compared. **89 tables were compared; 84 complete INSERT-data sets are identical.**

The five expected differences are `shopease_product.products`, Order outbox, Notification inbox/watchers, and Recommendation query history. Every existing customer, order/order-item, payment, staff, address, group, review and wishlist data set is unchanged. Every pre-existing watcher is unchanged; the temporary Realme wishlist test added one inactive synthetic watcher. No existing database record was deleted. AUTO_INCREMENT counters and later recommendation query-history activity are not claimed unchanged.

All 1,317 product IDs and every non-image/non-visibility/non-version product field match the new baseline through the guarded maintenance tool and Gateway checks. The 28 image/visibility changes are journaled before writes in `.local/release-preparation/image-journal.json`; status is `apply-verified`. Prices, stock, names, specifications and inventory values were not edited in this batch.

All previous 1,911 image archives and the 27 additional held assets are intact. Legacy static files were fingerprinted and preserved, with their public Gateway aliases closed. Private dumps, sessions and local environment files are ignored. A known-token/private-key pattern scan of Git-eligible text files found no matches; this is not an exhaustive secret or Git-history certification. Never publish `.local/`.

For local rollback, review intervening edits and the original values first. The image tool refuses a changed identity or independent later image edit. `restore-assets.ps1 -RightsHeldOnly` is read-only unless `-Apply` is deliberately supplied. Database rollback alone does not alter the frontend manifest/mapping/credits/source evidence. Retain superseded files outside public, reconcile those files together, rebuild and verify. Restoring 41-product publication would republish unresolved package photos: do not do that for release without new appropriate evidence. See [maintenance instructions](../tools/image-audit/README.md).

## Deployment audit and required configuration

The prepared default `render.yaml` matches `render.managed.yaml`: eight paid Java services, one public Gateway, private Eureka/six owners in Singapore, dynamic port 10000, manual deployment triggers, Gateway maintenance enabled and external notifications paused. The separate `render.self-hosted.yaml` alternative adds private MySQL with a persistent `/var/lib/mysql` disk. Do not apply both alternatives to the same stack.

The fresh [official Blueprint schema](https://render.com/docs/blueprint-spec) validates all three files. The shared render profile uses service DNS, binds `0.0.0.0`, advertises each service's private host, uses validate-only database DDL and requires production HTTPS CORS origins. The startup guard rejects loopback service/database hosts and Product-route overrides outside Eureka. Production does not require the monolith. Only Gateway has an HTTP health-check path; Render private services use port/TCP health and need separate application-health monitoring. See [private service documentation](https://render.com/docs/private-services).

| Setting | Where / requirement |
| --- | --- |
| `VITE_API_BASE_URL` | **Vercel public build variable:** `https://<approved-public-gateway>/api`; root `frontend`, Vite, `dist`, SPA rewrite |
| `SPRING_PROFILES_ACTIVE=render`, `APP_MODULE`, `PORT` | Backend runtime; module set by Docker; private/public service port 10000 |
| `SERVICE_HOST`, `DISCOVERY_HOST`, `DISCOVERY_PORT` | Render private service references; matching region/network |
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USERNAME`, `DB_PASSWORD` | Six independent owner schemas/users; credentials backend-only; no application root account |
| `DB_SSL_MODE=VERIFY_IDENTITY` | Managed MySQL with matching hostname and trusted CA; validate provider TLS/grants/allowlist in staging |
| `JWT_SECRET` | Strong Auth-only backend signing secret; do not rotate production sessions incidentally |
| `SERVICE_INTERNAL_KEY` | Strong shared backend-only internal-service key; no Gateway route to internal APIs |
| `CORS_ALLOWED_ORIGINS` | Exact approved HTTPS Vercel/custom domains on Gateway/Auth; no production wildcard/localhost/tunnel origins |
| `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`, `BREVO_SENDER_NAME` | Auth + Notification backend environment; verified sender/domain; no frontend keys |
| `NOTIFICATION_DELIVERY_ENABLED=false` | Keep paused until recipient/provider approval and queued-message review |
| `DEMO_PAYMENTS=false` | Production CASH only; CARD/UPI demo flag is not a real payment integration |
| Catalog seeding | Disabled; reseeding rejects with 409; never seed/reset production on startup |

Notification and Auth use **Brevo REST over HTTPS** at `https://api.brevo.com/v3/smtp/email`, not SMTP sockets. The path's “smtp” name does not mean the application opens an SMTP connection. Sender/account verification, domain DNS and an approved delivery test are still required. In-app notifications are locally verified; actual provider delivery is not. No key or password was added to configuration files. Application containers run as a non-root user; database secrets/exports/archives are excluded from Docker contexts.

Docker is unavailable on this workstation: no image build/run, container health, managed database restore, provider TLS or cloud private-DNS operation has been certified. YAML/schema validation is not a successful deployment. The production build used **`https://gateway.example.com/api` as a validation placeholder**, not a deployed address. Rebuild with the actual approved Gateway address after provisioning approval.

The eight-service `1c-2g` design needs paid compute; [Render's current plan list](https://render.com/docs/compute-plans) has no free private-service tier. Earlier documents estimated roughly **US$200/month compute** at the then-checked US$25/service price; that is a historical estimate, not a fresh quote. Confirm actual compute/workspace, managed MySQL, storage, backups/PITR, egress, domain, taxes and Vercel charges with the selected accounts before approval. The live pricing page did not expose a verifiable numeric quote in this check. [Vercel Hobby](https://vercel.com/docs/plans/hobby) is restricted to non-commercial personal use; select an eligible plan for a commercial store. Self-hosted MySQL needs a persistent disk and your own operational/restore monitoring; an ephemeral container is not persistent storage. No purchase or resource was made.

## Launch checklist — finite remaining gates

- [x] Constrain public photos to the verified subset; journal holds/recovery; preserve all records, prices, inventory and archives.
- [x] Run fresh isolated Java/frontend/maintenance tests, read-only Gateway checks, build, image checks and schema/reference audits.
- [x] Review mobile/desktop customer/admin surfaces, preserve demo/payment labels, close legacy image routing and document warnings.
- [ ] **Owner: approve the reviewed commit and push** on the feature branch. Existing uncommitted work must be reviewed together; do not reset/discard it. Check connected-host auto-build settings before any push. No merge to `main` is required.
- [ ] **Owner/accounts: approve hosting/provider, region, domain and budget.** Supply Render/Vercel and a suitable persistent MySQL account through their secure interfaces. Choose managed versus self-hosted; obtain the current quote. No credentials belong in chat/source/frontend.
- [ ] **Operator: run Docker and isolated staging.** Build/run all images, restore a manifest-verified encrypted backup into an empty approved destination, apply only required additive migrations after dry-run, validate all original IDs/schema ownership/row counts, then start Eureka → owners → Gateway in maintenance. Check actual private discovery, all eight application health endpoints, strict CORS and provider hostname-verified TLS.
- [ ] **Operator + owner: test active roles and stateful workflows on that isolated restore.** Use an explicitly approved active test staff account; keep the suspended accounts unchanged. Run all Gateway acceptance suites, customer registration/login/recovery, wishlist, cart, quote/checkout, tracking, cancellation/refund, stock restoration, group orders, notification queues, recommendations and admin/staff permissions. No real order/provider transaction is authorized by this report.
- [ ] **Owner/provider: validate external delivery and queue intent.** Verify Brevo sender/domain/DNS, approve a test recipient, test OTP/reset and notification REST delivery, and inspect queued historical events before unpausing. Real SMS or LLM integration remains optional and separately unverified.
- [ ] **Owner: decide release scope and genuine sellable data.** 442 candidates need supplier/model/style/GTIN or permitted-photo evidence; 27 packages need the documented use basis. They can remain hidden for a 15-product launch. Confirm actual supplier inventory, variant/configuration, condition, warranty, current price and fulfillment for visible models. Existing synthetic/demo financial/customer history must not be presented as genuine commercial sales; decide an auditable separation without deleting preserved data. Keep the demo-only site notice until a genuine store release is approved.
- [ ] **Owner/provider: approve online-payment work separately if required.** No real online processor is integrated; do not enable the demo flag as a substitute. A CASH-only launch still needs verified order handling, delivery, refunds and customer-facing store/returns/privacy/contact information.
- [ ] **Operator + owner: prove backup and rollback, then approve cutover.** Define acceptable data loss/recovery time, encrypt and retain an off-host backup, test restoration and monitoring, keep old source/services/backups available. Freeze writes briefly, drain outboxes, take a final seven-schema consistent snapshot, reconcile destination counts/IDs/financial references, rebuild Vercel with the real URL and confirm browser flows. Lift maintenance/external delivery only after explicit acceptance.
- [ ] **Operator: production smoke/rollback decision.** Check Gateway-owned routes, all health/discovery, auth/roles, stock and CASH flow, image credits and HTTP loading, alerts/logs and backup monitoring. If verification fails, return to maintenance and roll back compatible application versions. After new financial/customer writes, reconcile those writes before any data recovery; never overwrite live records with an older dump or remove the legacy backend prematurely.

The unresolved catalog identities, packaging-use evidence, suspended staff fixtures and external accounts are human/evidence dependencies. The 60 lint warnings are tracked code-quality work. Docker/staging/stateful production acceptance are missing verification. These categories are separate; none is silently represented as an implemented feature or a passed production gate.
