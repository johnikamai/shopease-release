## Latest verified candidate — 3 November 2026

See [the concrete final report](SHOPEASE_FINAL_COMPLETION.md) for the 470-test candidate, final 17/23/13 results, exact quarantined-image scope and clean private publication alternative. The original branch is **NOT SAFE TO PUSH as-is**; current OS-feed freshness and provider approval/verification remain open. No history rewrite, push or deployment is performed. Earlier dated sections are historical evidence, not the current permission state.

## Latest container security qualification — 1 November 2026

> **Current local status — 1 November 2026:** the owner-approved working-file integration and three reviewed corrections are complete on `feature/microservices-migration`, with application commit `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc`. Two separately approved legacy-launcher path corrections are also included. The 26 overlap resolutions are preserved. Fresh canonical staged-tree verification passed all ten Java module builds, 466 automated tests, seven configuration guards, production frontend build and secret scanning (0 findings); lint remains 0 errors/38 warnings. OSV reports 0 findings across 257 dependency versions. The original 89-table database was checked read-only; all 1,938 archived files are excluded from new Git additions and hash-verified. Older tracked legacy copies/history still require separate review before any push. The 17/23/13 Gateway/catalog/smart runtime results and nine-image vulnerability results below are prior integration evidence, not newly repeated runtime/image scans. Historical claims below that the original branch is unintegrated, unchanged or awaiting local integration/commit approval are superseded by this paragraph. No push, merge, cloud deployment, live payment or external delivery has occurred; provider staging and public launch still require separate approval. See [the completed Git review](FINAL_GIT_COMMIT_REVIEW.md).


The [Docker security and MySQL qualification report](CONTAINER_SECURITY_MYSQL_QUALIFICATION.md) supersedes all earlier image-security, unsupported-MySQL and missing-Docker gates below. The isolated candidate uses pinned Temurin 21.0.13 UBI10 images and supported MySQL 8.4.13. All nine final runtime scans report **0 findings**, versus 617 earlier occurrences, using the same refreshed current Trivy database. Maven OSV separately reports 0. No suppressions or risk waivers were used. This is bounded scanner evidence, not proof that every possible vulnerability is eliminated.

Fresh results: **367 Java tests under Java 21 containers + 62 frontend + 17 maintenance/isolation + 17 scanner/network + 3 initializer regressions = 466 automated tests passed**, plus 7 production configuration guards. **17 Gateway suites, 23 catalog groups and 13 smart groups** passed, as did both networking modes, checkout/return recovery, live SIGTERM drain, the initial 89-table restore, an independent backup restore and full stack restart. Lint remains at 0 errors and 38 warnings; the frontend production build passed. All 1,317 original product records, 89 tables and 1,938 archived assets remain preserved. No original database writes were issued.

**Decision: local qualification passes; this isolated candidate is suitable for an explicitly approved private staging trial. The original branch is not integrated, provider staging is unverified and public production launch is not approved.** The official upgrade checker returned 0 errors, 24 changed-default warnings and 2 removed-privilege notices; all are assessed in the new report. The original 25 semantic overlaps remain; the new README update adds one documentation overlap, for 26 total, with no patch applied. Use one new security-reviewed package matching its documented baseline. Earlier packages remain immutable historical evidence.

- [x] Supported MySQL 8.4.13 restore, authentication, SQL, JDBC, ownership and backup recovery qualified locally.
- [x] Eight Java 21 runtime images rebuilt; all nine final runtime images scanned without suppressions.
- [x] Isolated Gateway, stateful, networking, lifecycle and frontend checks passed.
- [x] Original working contents and Gateway edits preserved; integration alternatives prepared without application.
- [ ] Owner approves the exact integration package and 26-path review, followed by the required commit/push approval. Recheck baseline hashes and patch context first.
- [ ] Owner approves provider accounts, costs and private staging deployment. Verify actual MySQL/TLS/networking/backups, secrets and resource sizing.
- [ ] Complete staging browser/mobile/customer/admin/staff flows, approved real email/OTP delivery, abuse/load checks, monitoring and rollback.
- [ ] Approve commerce/privacy/returns/notification policies and a separate public launch. Online payments stay disabled pending a separately approved implementation and tests.

No commit, push, merge, deployment, paid resource or external message occurred. Everything under the next historical heading records earlier stages; its old unchecked infrastructure/security boxes are not the current decision.

# Final release checklist — Docker acceptance, 1 November 2026

## Actual Docker acceptance — 1 November 2026, latest result

[Actual Docker acceptance and security decision](DOCKER_ACCEPTANCE_REPORT.md) supersedes the earlier missing-engine/not-run sections below. **All eight Java 21 images and isolated MySQL built, all nine became healthy, and six owners registered UP.** Final results: **463 automated cases, 17 Gateway suites, 23 catalog groups, 13 smart groups**, both 32-request networking modes, durable checkout/return recovery and live SIGTERM drain passed. Initial notification/readiness harness failures are documented, corrected and retained rather than hidden. An authenticated TCP MySQL health check and eight Java health checks fix actual container configuration gaps.

Both the initial backup restore and a new independent test-clone restore matched **89 tables/definitions/FKs**; MySQL and all eight services restarted successfully, followed by customer/admin/owner/role smoke checks. Original data/services/working files remain untouched. Task containers/frontend were deliberately stopped afterward; all images, volumes, logs and backups retained. No source image audit or framework migration was repeated.

**Security gate FAILED:** Maven OSV **0**, but the actual MySQL image has **273 reported findings (2 critical / 112 high)** and MySQL 8.0.46 is community-EOL. Each Java image has **43 low/medium findings with no listed fix**. No suppression or risk waiver was used. The candidate is **not staging-ready as packaged**; supported DB/image qualification, integration approval and provider staging remain required. Demo online payments and external delivery stayed disabled. No patches, commits, pushes, merges, deployment or paid infrastructure were performed.

See the [20-file matrix plus five new overlaps](INTEGRATION_CONFLICT_RESOLUTIONS.md) and current review-only package manifest `.local/docker-acceptance/integration-manifest.json`. Earlier patch pairs remain immutable historical packages and exclude later acceptance edits; do not apply them as if they were this final candidate.

## Final integration and Docker preparation — 1 November 2026

[Concrete setup, integration and deployment checklist](INTEGRATION_DOCKER_LAUNCH_PLAN.md) is the latest handoff. Original hashes/absences/Git status are unchanged; both original patches pass applicability checks, with 20 dirty-path overlaps flagged for semantic review. Gateway source/routes/Render profile are preserved. A 3,994-file source backup is hash-verified; refreshed review-only packages include these documentation updates. No patch application, commit, push, merge, installation, system change, runtime/database mutation, purchase or deployment occurred.

Fresh checks: **367 Java + 62 frontend + 17 maintenance/isolation + 17 scanner/network = 463 passed**, all ten Java modules packaged successfully (application class version 65; native JDK 25), production frontend build/translations and current official Render-schema/configuration validation passed, **0 lint errors / 38 reviewed warnings**, complete OSV re-query **257 versions / 0 findings / no suppressions**. No dependency/framework migration was repeated. The native 16 Gateway suites, 23 catalog and 13 smart groups and database/archive verification below are prior evidence, not rerun stateful/container results in this preparation task.

- [x] Laptop read-only readiness: Windows 11 x64 Home, 15.42 GiB RAM, 8 cores, firmware virtualization/hypervisor, modern WSL2/Ubuntu and LanmanServer available.
- [ ] Docker installation/license approval; actual engine availability, eight Java 21 builds, image scans and isolated restore/runtime/drain/restart tests remain **not executed**.
- [ ] Align three mock-CARD Gateway fixtures to CASH/rejected online payments with `DEMO_PAYMENTS=false`; staging OTP must use approved real test delivery rather than development OTP exposure. Existing historical passes do not close this production-mode gate.
- [ ] Integration/commit/push approval, hosting auto-build settings review and approved provider staging/managed MySQL/Vercel budget/accounts.
- [ ] Full staging browser/auth/checkout/role/payment restrictions, private networking/TLS, backups/restore, monitoring and rollback; owner commerce/policy/email approvals, then separate launch approval.

**Not production-ready.** No completed image audit, feature work or security migration was repeated. The detailed handoff separates missing infrastructure/approvals and test-fixture policy gaps from actual defects.

**Decision: local acceptance passes; public production launch remains blocked by the explicit gates below.** This report supersedes the execution results in `RELEASE_PREPARATION.md`, which remains the catalog evidence and rights history. Branch: `feature/microservices-migration`; HEAD remains `525a051e4b7fc6e0a4dcf607fa06dc19f09647d4`. All changes are uncommitted. No commit, push, merge, deployment, paid resource, external email, production credential change or real payment was performed.

## Final networking and Docker gate — 1 November 2026

Use the [latest migration report](SPRING_MIGRATION_REPORT.md), [networking evidence](NETWORKING_INVESTIGATION.md), [Docker procedure](DOCKER_MIGRATION_VERIFICATION.md) and [integration plan](MIGRATION_INTEGRATION_PLAN.md). The 31 October sections below are historical where they list 430 tests, 55 warnings or an unexplained pipeline failure.

- [x] Final-close root cause isolated to upstream connection-close policy plus an overstrict client expectation; bounded safe-GET recovery completes 32/32 on old/new stacks. Strict observation retained; no mutation retry added.
- [x] Return approval/refund recovery race reproduced by two failing tests, then fixed with the existing operation lock held through commit. Full acceptance and eight additional payment/return/refund repetitions pass.
- [x] **367 Java / 463 total automated cases passed**; **16 Gateway suites / 23 catalog groups / 13 smart groups passed**.
- [x] Frontend build/translations/publication checks pass. Lint **0 errors / 38 warnings**, down from 55 without suppressions; per-warning review recorded.
- [x] Fresh 1 November ten-module OSV scan: **257 dependency versions / 0 findings**. Official advisories reviewed separately; image/JDK/OS/plugin coverage is not implied.
- [x] Fresh isolated restore verifies all 89 tables; existing clone safely recovered after interruption. Original **1,317 products / 89 tables** unchanged; **1,938 archived images** preserved.
- [x] Container CORS namespace and legacy Java 17 Dockerfile corrected; static Compose/Dockerfile checks, native container-profile CORS and seven startup guards pass.
- [ ] **Docker Java 21 execution BLOCKED:** no local engine/CLI in Windows or Ubuntu WSL. Eight image builds, container startup/discovery, database TLS, graceful signal handling/restart and image scans have not run.
- [ ] Provider staging, actual private networking/TLS/ingress, backup/rollback and production smoke tests.
- [ ] Owner review/approval of the exact integration patches, supplier/store policies and verified staging email delivery. No merge/commit/push/deployment or paid resource was created.
- [ ] Keep real online payments disabled and Order single-instance until separately verified.

**Not production-ready.** Database restore and the local networking diagnostic are verified; Docker/staging and human approval gates remain open. The original working branch and its existing uncommitted modifications are untouched.

## Supported Spring migration candidate — 31 October 2026

**Latest candidate result, isolated from the original checkout:** see [security and migration report](SPRING_MIGRATION_REPORT.md) and the [pre-upgrade impact assessment](SPRING_MIGRATION_IMPACT.md). Boot **4.1.2**, Cloud **2025.1.4**, Framework **7.0.10**, Security **7.1.2**, Reactor Netty **1.3.8** and Core **3.8.8** are resolved, packaged and exercised. The original `feature/microservices-migration` checkout and its uncommitted Boot 3 baseline remain untouched; this detached managed worktree is a review candidate, not an integrated release.

| Gate | Latest candidate evidence |
|---|---|
| Dependency/advisory fixes | Complete ten-module OSV scan: **3 → 0 matches**, no suppressions; official Spring Framework, Reactor pipeline and Security AES fixes included. Plugin/JDK/OS/container coverage remains pending. |
| Java / automated cases | All ten modules clean-built; **365 Java / 430 total automated cases passed**, 0 final unit failures/errors/skips. |
| Gateway / catalog / smart groups | **16 / 23 / 13 passed**, including eight checkout duplicate pairs and staff/payment/inventory contracts. |
| Pipeline transport | Keep-alive **32/32 passed**. Final-Connection-close diagnostic **failed in both baseline and candidate**, disconnecting before all 32 responses; retained as an explicit transport follow-up, not a green result. |
| Frontend / images | Production build and translations passed; 0 lint errors / 55 existing warnings; 15 public photographs / 1,938 archives verified. |
| Preservation / restore | New hash-verified seven-schema backup and fresh isolated restore passed; original 1,317 products and 89 tables unchanged; 3,994 original source hashes and Git status identical. |
| Production configuration | Local Render-profile exact-origin CORS/discovery and static deployment checks passed; seven startup guards passed. Provider networking/TLS and Docker execution remain unverified. |

Release remains **blocked** pending review/integration approval, final-close transport investigation, Java 21 Docker/container security and provider staging checks, backup/rollback validation in staging, supplier/policy approval, verified email delivery and production smoke testing. Keep real online payments disabled and Order single-instance. The historical Boot 3 security section below accurately describes the original checkout but is superseded **only for this isolated candidate** by the linked report. No commit, push, merge or deployment was performed.

## Java security follow-up — 31 October 2026

[Full dependency/security report](JAVA_SECURITY_UPDATE.md) records the verified updates, every changed dependency coordinate and remaining advisories. All ten POMs now use Boot 3.5.16, Cloud users use 2025.0.3, and targeted same-major security patches are applied. Gateway starter and local/Render property namespaces were migrated and tested without changing route/CORS values. Existing 808x processes were not replaced; the patched artifacts were exercised only on the isolated stack.

| Latest check | Confirmed result |
|---|---|
| Java | All ten modules clean-built/packaged; 361 tests passed, including checkout concurrency |
| Other automated cases | Frontend 44, catalog maintenance 13, isolation guards 4, scanner guards 4: **426 total** with Java |
| Gateway | **16 suites + 23 catalog groups + 13 smart groups passed** |
| Production configuration | Separate render-profile Gateway health/discovery and exact HTTPS CORS acceptance/rejections passed; static deployment checks passed |
| Frontend | Production build and translations passed; 0 lint errors / 55 warnings |
| Security scan | Complete OSV scan: **167 → 3 matches**, 164 removed / 0 new / 0 suppressed; official Spring review identified additional pending advisories |
| Preservation | Original 89 tables/seven schemas match pre-task counts, fingerprints, columns and FKs; source remains 1,317 products / 15 visible / 1,302 hidden; all archives retained |

**The Java security gate is not closed.** The compatible Boot 3.5 / Cloud 2025.0 line is no longer OSS-supported. Reactor Netty **CVE-2026-47874** remains a public-exposure blocker on 1.2.18; Framework 6.2.19 has three unsuppressed OSV findings and additional vendor advisories. Same-line vendor maintenance or an established compatible supported major migration is needed. No paid entitlement or unverified Framework 7/Security 7 override was introduced. The new manual security workflow intentionally fails while findings remain; it was not dispatched.

Evidence for this follow-up is private under `.local/java-security-update/`. The detailed 30 October tables below remain historical where they show 422 tests/old dependency versions; use the follow-up report for current results. Existing Docker/provider, supplier, online-payment and approval gates remain.

## Catalog and preservation

| Measure | Verified result |
|---|---:|
| Preserved source product records | 1,317 |
| Visible / reversibly hidden | 15 / 1,302 |
| Newly restored / newly hidden in this readiness task | 0 / 0 |
| Identity/photo candidates still awaiting evidence | 442 |
| Packaging uses awaiting a documented commercial-use basis | 27, all withheld |
| Published distinct source/license-attributed photographs | 15 |
| Archived image files, SHA-256 checked | 1,938 |

The accepted initial catalog was not expanded or reprocessed. All 15 detail image URLs, served image hashes, production image hashes, source/license links and attribution passed. The two previous quality upgrades remain intact. All 27 rights-held photographs are absent from public/build output and those products are rejected at checkout. The remaining 1,248 legacy backend static files were not edited or deleted. Photo permissions do not certify seller identity, authenticity, warranty, trademarks, supplier stock or fulfillment.

Names, configurations, prices and stock match the recorded accepted baseline; **this is preservation verification, not independent supplier certification**. All fifteen visible SKUs still require owner confirmation of the actual sellable variant, condition, current selling price, availability, warranty and fulfillment before real commerce. Recorded sustainability scores are not independently certified environmental claims. No values were invented or changed to satisfy this gate. The per-photo sources/licenses remain in `frontend/src/utils/reviewedProductPhotos.json`, `frontend/public/catalog-verified/CREDITS.html` and the image-rights register. The 442 candidate and 27 packaging holds remain finite evidence tasks, not a reason to keep repeating recovery scans or a requirement to publish more than fifteen products.

## Isolated restore and running components — Completed and verified

A fresh consistent seven-schema export (2,238,137 bytes) and SHA-256 manifest were saved privately in `.local/final-release-readiness/source-backup/`. The manifest hash was checked before restoring into a **new MySQL 8 instance on 127.0.0.1:33306**. Before synthetic tests, the restored 89-table inventory matched the source's counts, row fingerprints, columns and FK definitions across the six owner schemas plus preserved `ecommerce_db`.

Eureka (9761), Gateway (9080) and Auth/Product/Order/Payment/Notification/Recommendation (9081–9086) ran independently from copied artifacts against the restored database. All eight health checks and Gateway discovery requests passed. Six restricted runtime database users could read their own schemas and could not read another owner's schema. Production also needs provider-specific TLS/grant validation, which a local loopback restore cannot establish.

After final health verification, the eight rehearsal JVMs, temporary frontend and separate MySQL instance were stopped cleanly; their data, artifacts, backups and evidence remain private and intact. The original listeners were left running.

The post-test **original source on 3306** still matches the pre-test snapshot across **all 89 tables and seven schemas**: counts, CRC aggregate fingerprints, columns and FK definitions. Fingerprints are consistency evidence, not cryptographic row proofs. All source products, customers, orders, payments, inventory and original suspended users were preserved. Clone reference checks found zero orphans in eleven relationships, zero missing original IDs, zero native order/payment total mismatches and zero pending Product/Order/Payment outbox events at the final audit.

Staff lifecycle and customer mutation targets were newly generated isolated accounts; the preserved administrator was used only to authorize actions on the clone. New clone products were reversibly hidden and financial history retained; the final acceptance clone contained 1,355 products, of which 15 were visible. That **clone-only fixture count does not replace the source count of 1,317**. Existing suspended fixtures were not reactivated. No source data was used as a disposable test fixture.

See [isolated rehearsal procedure](ISOLATED_RELEASE_REHEARSAL.md). External email/SMS/AI credentials were blank and delivery disabled. Demo payments were exercised only on the isolated local test profile, not in production.

## Defects fixed and verified

| Change | Verification |
|---|---|
| Same checkout intent could be resumed concurrently by HTTP and recovery, causing duplicate inventory calls and intermittent HTTP 409 | A controlled H2 regression failed before the fix with two inventory calls. A bounded 256-stripe operation lock serializes the same intent within one Order process and refreshes stale persistence context. All 59 Order tests then passed. Eight pairs of concurrent identical Gateway checkouts returned the same order ID with one stock deduction; repeated cancellation restored stock and left all unpaid CASH ledgers CANCELLED. |
| Bundle fallback could present an unrelated category product as an accessory | Removed category-only fallback. Tests reject SSD-as-phone-accessory and accept a named in-stock charger. With the fifteen-product scope, no matching accessory bundle is advertised. |
| Product-card ratings could retain data from an earlier product | Derive supplied ratings from current props, key fetched ratings by product ID and cancel stale async updates. Frontend tests/build pass. |
| Tablet customer header overflow | Allow search form/container/input to shrink. Browser measured document width 753px inside a 768px viewport after the fix; mobile 375px and desktop 1280px also fit. |
| Image-search dialog lacked a named close control and keyboard upload/focus handling | Added close label, semantic file-input label, initial/restored focus, Escape dismissal and focus wrapping. Browser verified Escape restores focus and an uploaded licensed Realme photograph ranks Realme first. This is pixel similarity, not AI recognition. |
| Public production could opt into mock card/UPI through an environment flag | Render entrypoint now rejects any `DEMO_PAYMENTS` value other than false. Seven startup guard cases pass using a Java stub; no external integrations start. |
| Stateful acceptance could accidentally target the preserved database | Runner/suites now require explicit isolated targets and separate private fixture files. Four automated guard cases pass. |
| Three npm high-severity findings in the previous dependency graph | Compatible lockfile updates, no forced major upgrade. Final npm audit reports zero known vulnerabilities; frontend tests/build rerun successfully. |

The checkout fix is **in-process serialization**, not a distributed database lease. Keep Order at one instance and prevent overlapping mutation traffic during rollout; multiple replicas require further coordination and verification. The existing development Order process was deliberately not replaced. The rebuilt artifact was verified in the separate stack; adopt the source fix through a controlled rebuild/restart after reviewing this working tree.

## Catalog-readiness verification — 30 October (historical)

| Check | Passed | Failed / limit | Private evidence under `.local/final-release-readiness/` |
|---|---:|---|---|
| Java common / Auth / Product / Order / Payment / Notification / Recommendation / retained legacy backend | 4 / 23 / 53 / 59 / 5 / 4 / 59 / 154 = **361** | 0 final failures | `java/*.log`; Order superseded by `checkout-final-build.log` |
| Eureka and Gateway Maven checks | Both successful | 0 test cases in these modules; runtime checked separately | `java/discovery-server.log`, `java/api-gateway.log` |
| Frontend tests | **44** | 0 | `frontend-final.log` |
| Image-maintenance tests | **13** | 0 | `maintenance-final.log` |
| Stateful isolation guard tests | **4** | 0; includes external database/direct-owner overrides | `isolation-guard-tests.log` |
| Automated test-case total | **422** | **0 final failures** | Sum above; does not include HTTP assertions as unit tests |
| Full native Gateway acceptance | **16 suites** | 0 final failed suites | `gateway-fixed.log` |
| Catalog release Gateway verification | **23 groups** | 0 | `gateway-release-final.log`, `state/gateway-verification.json` |
| Current-catalog smart checks | **13 groups** | 0; browser/pure-frontend checks separate | `smart-final.log`, `state/smart-readiness.json` |
| Production entrypoint guards | **7 cases** | 0 | `entrypoint-tests.log` |
| Images / archive integrity | 15 public + **1,938 archived** | No unresolved packaging image public | `images-final.log` |
| Translations | **1,043 keys / 3 locales** | 0 missing | `i18n-final.log` |
| Lint | 0 errors | **55 warnings**, reduced from 60 | `lint-final.log` |
| Production frontend build | Passed | Uses an explicit HTTPS example API URL, not a deployed endpoint | `build-final.log` |
| Render / Compose static validation | Passed | Docker image execution unavailable | `deployment-final.log` |
| Source preservation / clone reference and migration audits | Passed | Provider restore not exercised | `preservation-final.log`, `references-final.log`, `clone-migration-audit.log` |
| Git whitespace check | Passed | Existing uncommitted work retained | `diff-check.log` |

Full acceptance covers signup/OTP/login/profile, customer ownership, downstream JWT and suspended-user enforcement, password-reset revocation, disposable account deletion, staff applications/approval/rejection/suspension/permission changes/audit, product/inventory/price approvals, quotes/checkout/idempotency/receipts/history/tracking/addresses/wishlist, group checkout/splits/contributions, exact frontend/quote/order/payment totals, COD fulfillment/returns/refunds, unpaid cancellation consistency, notification replay/read/ownership, threshold/restock alert preferences and recommendations/admin reporting. Direct hidden-product checkout is rejected; Gateway owner headers and route configuration exclude the legacy 8087 fallback.

Earlier attempts are retained for diagnosis: obsolete catalog expectations failed before updating the test to the already-closed legacy image route; a prematurely started run saw 503 during isolated startup; the real checkout race failed before the code fix. They are **not reported as successful runs**. The final runs above supersede them. Historical `hybrid_smoke.cjs` targets the retired monolith-compatibility phase and is not part of current native migration acceptance.

Browser checks used only the isolated frontend (5174). Approved staff with PRODUCT_VIEW saw its permitted dashboard/catalog/profile and no privileged task/approval navigation; API attempts to create products or read admin users were denied. Admin dashboard rendered fifteen visible products. Customer image retrieval, product details, cart/authoritative quote, wishlist alerts, comparison and verdict were checked at mobile/tablet/desktop sizes. Login and dashboard layouts fit. Screenshots/DOM measurements are private in `browser/`. Lazy images outside the viewport are not counted as broken loads; all fifteen image URLs were independently fetched and hash-checked. This is a targeted browser review, not a full accessibility conformance or real-device certification.

## Fifteen smart features: current evidence and honest limits

"Working" below means the specified local deterministic behavior was exercised; it does not mean a live language model or supplier-certified advice. OpenAI credentials were disabled during this rehearsal.

| Feature | Frontend / owning API | Outcome and evidence |
|---|---|---|
| AI Shopping Assistant | `ChatAssistant` / Recommendation `POST /api/assistant/chat` | Working rule-based assistant: `source=rules`, reply and only visible products. No live LLM claim. |
| Smart Product Comparison | `Compare` / Product `GET /api/products/catalog` and details | Working field comparison; two actual Galaxy models rendered with photos/specifications on mobile. |
| Search by Image | `VisualSearchModal` / local canvas + Product catalog | Working pixel/color/layout retrieval; browser upload returned the exact Realme photograph first. No semantic object recognition. |
| AI Review Summarizer | Product detail / Product `GET /api/reviews/product/{id}/ai-summary` | Working deterministic digest: S24 returned six recorded reviews and aspect counts, not generated AI opinions. |
| Typo-Tolerant Search | `Products` / Product `GET /api/products/search` | Working: `samung galxy s24` finds 1039; hidden entries excluded. |
| AI Gift Finder | `GiftFinder` / Recommendation `POST /api/gift-finder/suggest` | Working scoring/rules response with actual budgetMin/budgetMax request fields; no live LLM. |
| Price History Graph | `PriceHistoryChart` / Product `GET /api/products/{id}/price-history` | Working recorded-history contract: synthetic price changes tested; Realme honestly shows no history yet. No fabricated timeline. |
| Compatibility Checker | `CompatibilityChecker` / Product `GET /api/compatibility` | Working conservative rules/unknown result; not manufacturer certification. |
| Budget Shopping Mode | `BudgetMode` / Order `POST /api/orders/quote` | Working final-total calculation and quote parity; stored price alone is not checkout total. |
| Coupon Recommendation | Cart / Payment `GET /api/coupons/recommend` | Working eligibility/discount response; browser showed WELCOME10. No eligible coupon may validly yield 204. |
| Personalized Recommendations | `PersonalizedRecommendations` / Recommendation `GET /api/recommendations/personalized` | Working deterministic purchase/category signals; results restricted to fifteen visible identities. |
| AI Product Q&A | `ProductDetail` Q&A panel / Product `POST /api/products/{id}/ask` | Working catalog/rule retrieval, `source=rules`; missing warranty is not invented. |
| Smart Shopping Bundles | `SmartBundleCard`, `bundleEngine` / Product catalog, Order quote | **Partially working for initial scope**: no verified accessory in current catalog, so no suggested bundle. Backend multi-item discounts and compatible-candidate selection tested. |
| Product Comparison Verdict | `ComparisonVerdictCard`, `comparisonVerdict` / same Product records | Working explicit price/rating rules; browser shows lowest listed price and recorded ratings, not hardware performance inference. |
| Smart Wishlist with Price Alerts | `WishlistPage` / Order wishlist preferences → Notification | Working ownership, persisted preferences, threshold/opt-out/restock events in stateful tests; browser photo/alert controls verified. |

This table records **14 locally working deterministic features and one partial inventory-limited bundle feature**. The older audit must not be read as a live AI certification. No new image or unrelated accessory was added to improve these counts.

### Owner signoff list for the fifteen-product scope

Recorded INR prices and quantities below were preserved, not independently certified against a supplier. Confirm exact variant/condition, sellability, warranty and fulfillment for every row before a real-store launch. The manifest links each named model to its existing photograph/source/license.

| ID | Accepted photo identity | Stored INR price | Stored quantity |
|---|---|---:|---:|
| 1039 | Samsung Galaxy S24 | 74,999.00 | 24 |
| 1040 | Samsung Galaxy S24 Ultra | 129,999.00 | 12 |
| 1041 | Samsung Galaxy A55 5G | 38,999.00 | 38 |
| 1045 | Samsung 980 PRO SSD 1TB | 12,499.00 | 28 |
| 1046 | Samsung Galaxy Tab S9 | 71,999.00 | 18 |
| 1154 | New DELL XPS 13 9300 Laptop | 124,499.00 | 74 |
| 1193 | iPhone 5s | 16,599.00 | 25 |
| 1194 | iPhone 6 | 24,899.00 | 60 |
| 1195 | iPhone 13 Pro | 91,299.00 | 56 |
| 1196 | iPhone X | 74,699.00 | 37 |
| 1200 | Realme C35 | 12,449.00 | 48 |
| 1203 | Samsung Galaxy S7 | 24,899.00 | 67 |
| 1204 | Samsung Galaxy S8 | 41,499.00 | 25 |
| 1355 | Nike Air Jordan 1 Retro High | 13,995.00 | 45 |
| 1422 | NOCO Boost Plus GB40 1000A Jump Starter | 9,999.00 | 20 |

## Security and remaining issues

| Item | Classification | Required action / launch impact |
|---|---|---|
| Current Java maintenance/security baseline | **Actual software defect** (remaining unpatched dependencies/support gap) | Original old-version blocker was substantially reduced by the [verified update](JAVA_SECURITY_UPDATE.md). Boot 3.5.16 / Framework 6.2.19 / Security 6.5.11 and patched Tomcat/Netty are tested, but three OSV matches plus vendor-only fixes remain. Resolve Reactor Netty CVE-2026-47874 and the supported-maintenance decision before public exposure. |
| Advisory applicability | **Requires manual verification** | CVE-2025-41249 no longer matches the graph. The [current security report](JAVA_SECURITY_UPDATE.md) preserves all three unsuppressed Framework matches and additional Spring/Security/Data/Reactor vendor advisories with usage conditions. Conditional feature non-use is not claimed as a library patch or complete reachability audit. |
| Multi-replica checkout coordination | **Requires manual verification** | Current regression verifies one Order process only. Keep one instance and maintenance during replacement; do not enable horizontal scaling without a cross-process lease/idempotency rehearsal. |
| 55 lint warnings | **Requires manual verification** | Remaining effect-state/dependency and Fast Refresh export warnings are deferred; no broad effect rewrite or suppression was applied. Zero errors/build failures. Target individual warnings when a reproducible behavior warrants a change. |
| Full accessibility, real devices and load | **Requires manual verification** | Targeted keyboard/layout fixes pass; screen-reader audit, contrast, end-to-end mobile devices and representative concurrency/capacity testing remain. |
| Genuine commercial catalog/claims | **Requires manual verification** | Owner/supplier signoff for all fifteen variants, prices, inventory, condition, warranty, sustainability claims and fulfillment. Preserve stored values until verified. |
| Held candidates and packaging rights | **Requires manual verification** | Keep 442 candidates and 27 packaging uses withheld. Existing evidence requirements apply; no further automated rescan without new evidence. Not a blocker to an explicitly approved fifteen-product scope. |
| Preserved demo/synthetic history and store policies | **Requires manual verification** | Agree how to separate historical demo records from real commercial reporting without deletion; publish real contact, privacy, tax, delivery and returns terms. Keep the demo-only notice until actual store release is approved. |
| Docker runtime/images | **Blocked by missing infrastructure** | Docker executable/daemon unavailable; static Dockerfile/Compose checks are not image builds. Run builds, restore and all-service health/acceptance on an approved container runner. |
| Managed MySQL/Render/Vercel staging | **Blocked by missing infrastructure** | No approved provisioned staging environment/provider endpoint. Need provider TLS, private DNS/egress, dynamic ports, readiness/restarts, monitoring, backup/PITR and restore checks. |
| Cloud resources, spend, release deployment | **Blocked by external approval** | Owner selects accounts/region/plans/domain/database and approves costs and deployment. Nothing provisioned. Commit/push/merge also still require approval. |
| Brevo delivery/sender test | **Blocked by external approval** | Backend uses Brevo REST HTTPS, not SMTP. Need approved account/key/sender and one approved recipient; inspect queued-message backlog before enabling. No external email sent. |
| Real CARD/UPI | **Blocked by external approval** | No real payment processor integration. Production demo flag is forbidden. A CASH-only launch requires owner-approved fulfillment/refund procedures; real online payments require a separately approved provider integration and sandbox/webhook/refund tests. |
| Applying verified source to existing development listeners | **Requires manual verification** | Original listeners were not swapped during isolated testing. Review all uncommitted work and rebuild/restart the eight components coherently in a controlled maintenance window; do not mix old Boot/Cloud artifacts with the new Gateway namespace. Confirm health and owner routes afterward. |

## Deployment configuration — prepared, not deployed

`render.yaml` and `render.managed.yaml` describe eight Java components with an **external approved persistent MySQL provider**. `render.self-hosted.yaml` is an alternative nine-component layout with a persistent MySQL disk and operator-managed backups; do not apply both. All three validate against the official Render schema. Only Gateway is public; Eureka and all six owners use private networking. Business routes use discovery, not localhost/8087. The production overlay uses dynamic `${PORT:10000}`, private service host registration and Hibernate **validate**; it must not create/update/drop production schemas.

Vercel project root: `frontend`; output: `dist`; exact public build variable: **`VITE_API_BASE_URL=https://<approved-public-gateway-host>/api`**. Rebuild after changing it. No database/JWT/Brevo/internal key belongs in a VITE variable. Set exact approved HTTPS storefront origins in backend `CORS_ALLOWED_ORIGINS`; no wildcard, arbitrary preview domain or localhost in production. Health is `/actuator/health`; the Gateway platform health probe alone does not prove discovery/business readiness. Private Render services have TCP checks, so actively probe their health and a business route from inside the network.

Backend secret/configuration inventory: independent `DB_HOST`, `DB_PORT`, schema-specific `DB_NAME`, `DB_USERNAME`, `DB_PASSWORD`, `DB_SSL_MODE=VERIFY_IDENTITY` and provider CA if required; `SERVICE_HOST`, `DISCOVERY_HOST`, internal key, JWT secret, exact CORS, `DEMO_PAYMENTS=false`, notification delivery gate. Brevo requires backend-only `BREVO_API_KEY`, approved `BREVO_SENDER_EMAIL` and `BREVO_SENDER_NAME`. Keep delivery disabled during restore/rehearsal and inspect pending delivery jobs before enabling to avoid sending preserved test messages. Keep optional AI/SMS keys blank unless separately approved. Store secrets only in protected environment groups/provider secret storage, never Git, command-line arguments, screenshots or logs. Private local evidence contains customer data/credentials and must stay ignored and access-controlled.

The Render plans use `1c-2g` for each Java component; [current Render documentation](https://render.com/docs/compute-plans) confirms paid private service tiers and bills replicas separately. Obtain an account-specific quote for eight instances plus managed MySQL, backups/PITR, storage, network, workspace, domain and tax. Earlier approximately $200/month compute estimates are historical, not a current binding quote. [Vercel Hobby](https://vercel.com/docs/plans/hobby) is for non-commercial personal use; choose an eligible plan for a commercial store. No purchase was made.

## Finite release and rollback procedure

1. **Review and approve source scope.** Review this uncommitted working tree; resolve the Java security baseline and owner catalog/store policy gates. Approve any commit/push explicitly. Keep fifteen products as initial scope; leave evidence holds hidden. Do not drop the legacy backend or data.
2. **Approve infrastructure and budget.** Choose a persistent managed MySQL provider, Render/Vercel accounts/region, domain, secret access and backup/PITR retention. Provision only after approval. Keep automatic deployment disabled and Gateway maintenance enabled.
3. **Container and staging verification.** On an approved Docker runner build all eight artifacts/images. Restore a recent verified export into a separate empty staging database; create restricted owner users, apply only reviewed additive migrations if missing and compare source/destination snapshots before traffic. Never replay the legacy copy over newer native writes. Run all health, Gateway, financial/reference, browser and restart checks with external delivery disabled and no real money.
4. **Back up for cutover.** Quiesce writes; export all seven schemas in one consistent snapshot, verify SHA-256 and keep an encrypted off-host copy plus snapshot/journals, asset manifests and previous artifact/environment versions. Confirm an independently restored copy is usable. Local restore success does not replace provider restore testing.
5. **Deploy in maintenance after approval.** Eureka → Auth → Product/Payment → Order/Notification → Recommendation → Gateway, then approved Vercel frontend. Confirm all six discovery entries, private health, TLS hostname/cipher, restricted grants, exact CORS and business routes with no localhost/8087 dependency. Monitor logs without exposing secrets; configure uptime, error, latency, outbox/delivery backlog, database capacity and backup-failure alerts. Keep Order single-instance until distributed checkout is verified.
6. **Controlled public acceptance.** Test approved staff/admin/customer journeys and a deliberately approved controlled fulfillment/refund flow. Keep CARD/UPI disabled. Only with separate explicit permission validate Brevo sender/one recipient and enable delivery after backlog review. Approve lifting maintenance mode when every required gate is signed off.
7. **Rollback.** Stop new writes/enable maintenance and pause external delivery first. If no new writes or incompatible migrations occurred, roll artifacts/environment back to recorded versions and verify health/discovery/contracts. If new financial/customer writes exist, preserve them and reconcile/forward-fix; **never restore an old dump over them**. Restore a backup only into a new empty destination after approval, validate it and account for post-backup writes before any switch. Keep catalog rights holds; do not republish packaging photos merely to reproduce old counts. Retain original database, legacy source and all archives until accepted retention expires.

There are no final failing acceptance suites in the exercised isolated configuration. This is **not production-readiness approval**: Java dependency maintenance, container/provider staging and the explicit commercial/account approvals above remain release gates.
