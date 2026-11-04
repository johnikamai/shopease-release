# Review of all 26 integration overlaps

> **Current local status — 1 November 2026:** the owner-approved working-file integration and three reviewed corrections are complete on `feature/microservices-migration`, with application commit `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc`. Two separately approved legacy-launcher path corrections are also included. The 26 overlap resolutions are preserved. Fresh canonical staged-tree verification passed all ten Java module builds, 466 automated tests, seven configuration guards, production frontend build and secret scanning (0 findings); lint remains 0 errors/38 warnings. OSV reports 0 findings across 257 dependency versions. The original 89-table database was checked read-only; all 1,938 archived files are excluded from new Git additions and hash-verified. Older tracked legacy copies/history still require separate review before any push. The 17/23/13 Gateway/catalog/smart runtime results and nine-image vulnerability results below are prior integration evidence, not newly repeated runtime/image scans. Historical claims below that the original branch is unintegrated, unchanged or awaiting local integration/commit approval are superseded by this paragraph. No push, merge, cloud deployment, live payment or external delivery has occurred; provider staging and public launch still require separate approval. See [the completed Git review](FINAL_GIT_COMMIT_REVIEW.md).


The accepted dirty working contents are the baseline. These are semantic overlaps, not unresolved Git conflict markers. No integration patch has been applied. Each row has two separate private diffs: original uncommitted work versus HEAD, and migration changes versus the accepted working file. SHA256 values are retained in `.local/integration-handoff/overlap-review.json`.

| Path | Original work to preserve | Verified change to transfer |
|---|---|---|
| `README.md` | All original setup, ownership, catalog and historical security statements. | Add only the dated current qualification paragraph; explicitly supersede historical blockers. |
| `api-gateway/pom.xml` | Module identity, original security/routing dependencies and accepted Gateway edits. | Coherent Boot 4.1.2/Cloud2025.1.4 BOM, compatible managed dependencies/test starters; Gateway source/routes unchanged. |
| `backend/pom.xml` | Legacy backend, data mappings and dependency roles. | Supported framework/test module changes and Java 21 compilation; legacy remains excluded from deployment. |
| `discovery-server/pom.xml` | Eureka identity, discovery behavior and existing module dependencies. | The same supported BOM/JDK version set used by every owner; no mixed framework generation. |
| `docs/FINAL_RELEASE_CHECKLIST.md` | Original catalog/data evidence and dated checks. | Current qualified container/database results above clearly labeled history; provider/integration approvals remain open. |
| `docs/JAVA_SECURITY_UPDATE.md` | Original Boot3 advisory evidence and reasons for changes. | Supported-stack advisory/test evidence; do not imply the original branch is already upgraded. |
| `frontend/src/components/ThemeSwitcher.jsx` | Themes, storage key and presentation. | Guarded lazy storage initialization and effect dependencies; no theme replacement. |
| `frontend/src/pages/Account.jsx` | Forms, account endpoints and customer identity. | Memoized loading using the active customer ID instead of a stale closure. |
| `frontend/src/pages/Cart.jsx` | Extracted cart calculations, pricing/coupon/bundle/shipping behavior and prior frontend improvements. | Recommendation state keyed to subtotal so coupon suggestions do not remain stale. |
| `frontend/src/pages/Orders.jsx` | Customer/admin orders, tracking, returns and role behavior. | Memoized loaders with customer/role/translation dependencies. |
| `frontend/src/pages/admin/AdminDashboard.jsx` | Metrics, layout, existing aggregation endpoints and permissions. | Translation dependencies refresh labels after a locale change. |
| `run_integration_tests.js` | Every original 16 suite. | Add release payment/OTP suite for 17 total; no assertions or suites disabled. |
| `services/auth-service/pom.xml` | JWT, cryptography, repositories, OTP and staff behavior. | Supported managed versions and Boot 4 modular WebMVC/JPA/test starters. |
| `services/notification-service/pom.xml` | Owned event/inbox/delivery behavior and provider gate. | Coherent framework/Jackson/test dependencies; delivery remains disabled in acceptance. |
| `services/order-service/pom.xml` | Checkout journal, transaction/recovery and owner dependencies. | Coherent supported versions and Jackson3/Boot 4 test APIs. |
| `services/order-service/src/main/java/com/ecommerce/order/service/CheckoutCoordinator.java` | Existing locks, idempotency keys, durable steps and transaction boundaries. | Jackson ObjectMapper/exception migration; preserve return/refund recovery fixes already accepted. |
| `services/order-service/src/test/java/com/ecommerce/order/CheckoutRecoveryConcurrencyTest.java` | Every behavioral assertion, fixture and concurrency expectation. | Replace removed MockBean with MockitoBean; do not weaken the test. |
| `services/payment-service/pom.xml` | CASH ledger, refund, coupon and contribution contracts. | Supported coherent dependencies; never enable demo or real processors. |
| `services/product-service/pom.xml` | Catalog visibility, images, inventory mappings and product owner behavior. | Supported framework/test dependencies only; no reseeding or catalog rewrite. |
| `services/recommendation-service/pom.xml` | Recommendations, reports, smart-feature ownership and optional provider behavior. | Supported framework/Jackson/test dependencies without replacing rules/features. |
| `services/service-common/pom.xml` | Shared identity, internal authentication and event infrastructure. | Managed coherent dependencies; build common before owners, never mix Boot3/Boot 4 common JARs. |
| `tools/deployment/validate.py` | Original schema, secret, networking and data ownership checks. | Stronger exact-image pin, tests-on, non-root, legacy-context, container CORS and health/shutdown checks. |
| `tools/tests/cart_totals_gateway.cjs` | All totals, tax, shipping, coupon, bundle, stock and refund assertions. | CASH/PENDING fixtures with explicit synthetic collection before paid refund; preserve exact parity expectations. |
| `tools/tests/group_gateway.cjs` | Exact splits, invitation, settlement, receipt and idempotency behavior. | CASH host obligation and demo=false checks; explicit offline collection, not mock online payment. |
| `tools/tests/notification_gateway.cjs` | Ownership, replay, unread-zero, read-state and late-arrival assertions. | Dedicated customer isolates the unread-count oracle from legitimate asynchronous order notifications. |
| `tools/tests/order_gateway.cjs` | Quote, retry, history, tracking, receipt, cancellation/refund and stock restoration assertions. | CASH fixtures with explicit collection for paid-refund checks; no disabled payment bypass. |

All proposed files must match the frozen cumulative package target hashes. Fresh tests of the reconstructed combined version are recorded in [the staging handoff](FINAL_INTEGRATION_STAGING_HANDOFF.md). Passing patch context alone is insufficient. Any new original edit invalidates approval until its overlap is reviewed.

Gateway source files and Render profile remain byte-identical to the accepted working baseline; the container profile retains the corrected Spring Cloud Gateway CORS namespace. Cart utility files and the existing licensed image assets are preserved.
