# Latest container and database review — 1 November 2026

> **Current local status — 1 November 2026:** the owner-approved working-file integration and three reviewed corrections are complete on `feature/microservices-migration`, with application commit `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc`. Two separately approved legacy-launcher path corrections are also included. The 26 overlap resolutions are preserved. Fresh canonical staged-tree verification passed all ten Java module builds, 466 automated tests, seven configuration guards, production frontend build and secret scanning (0 findings); lint remains 0 errors/38 warnings. OSV reports 0 findings across 257 dependency versions. The original 89-table database was checked read-only; all 1,938 archived files are excluded from new Git additions and hash-verified. Older tracked legacy copies/history still require separate review before any push. The 17/23/13 Gateway/catalog/smart runtime results and nine-image vulnerability results below are prior integration evidence, not newly repeated runtime/image scans. Historical claims below that the original branch is unintegrated, unchanged or awaiting local integration/commit approval are superseded by this paragraph. No push, merge, cloud deployment, live payment or external delivery has occurred; provider staging and public launch still require separate approval. See [the completed Git review](FINAL_GIT_COMMIT_REVIEW.md).


The original 25 semantic overlaps below remain. Updating README.md adds one documentation overlap, for 26 total. No additional application-code overlap is introduced. Both previous packages still check against their documented baselines, but exclude this final security remediation. Review the new alternatives in `.local/container-security/integration-manifest.json`. Choose one matching baseline; never apply both. Nothing has been applied, committed or pushed.

Additional changes to review:

| Paths | Resolution and evidence |
|---|---|
| Root, eight service and legacy Dockerfiles | Pin Java 21 UBI10 JDK/JRE and the Maven distribution; run tests during build. Preserve runtime UID10001, startup and health behavior. Preserve the legacy backend-directory build context. All 367 Java tests ran on Java21. |
| `deploy/images.lock.json` | Record exact vendor base digests. Final image IDs/package inventory/scans are separate evidence because OS package repositories can change. |
| `deploy/mysql/Dockerfile` | Pin Oracle MySQL8.4.13, remove the entire unused Shell package and update the five affected OS packages. Keep the server/client/dump tools and package metadata. Final scan and fresh restore passed. |
| `deploy/mysql/10-owned-schemas.sh` | Contain strict shell options/environment in a subshell because Oracle sources initialization scripts. Keep existing ownership/grants; initialize only an empty volume. |
| `tools/deployment/test-mysql-init.py` and `validate.py` | Three new initializer regressions and stronger pin/test/privilege checks; no scanner or test assertions disabled. |
| Current reports | Retain earlier evidence as historical; use the latest qualification and remaining approval checklist. |
| `README.md` — additional overlap 26 | Preserve every original introduction, ownership/setup and historical statement. Add only the dated qualification summary and report link; do not replace the original dirty README wholesale. Validate the original UTF8 content remains intact beneath the addition. |

Price, inventory, API behavior, concurrency logic and original Gateway source/routes/Render profile remain unchanged. Database cutover requires a fresh backup restored to a new supported volume and separate approval. Never perform a binary volume upgrade/downgrade or overwrite the original database.

# Integration overlap resolution plan — Docker acceptance follow-up

No patches, merges, commits or pushes have been applied. These are **20 semantic overlaps with pre-existing uncommitted work**, not 20 Git merge conflicts. Original working contents, not clean HEAD, are the merge base. The old context checks passed, but integration remains approval-dependent and must be rechecked against current hashes.

Review evidence: `.local/docker-acceptance/twenty-overlap-diffs.patch.txt` compares each accepted working file from the verified source archive to this candidate. No side is automatically selected wholesale. For every row below, preserve baseline-only changes, apply the stated candidate change, and stop if a new original edit changes the context or intent.

| Overlapping path | Resolution to review after approval | Required validation |
|---|---|---|
| `api-gateway/pom.xml` | Keep original Gateway source, ordered routes and Render values unchanged. Overlay only the coherent Boot/Cloud BOM alignment; review removed same-line overrides against resolved versions. | Gateway compile, routing/owner/auth/CORS and dependency scan. |
| `backend/pom.xml` | Retain the legacy module and its existing dependencies/data contract; apply Boot 4/Java 21 build and test-starter compatibility changes. Keep it excluded from public service deployment. | 155 legacy Java cases; package/compile. No legacy route reintroduced. |
| `discovery-server/pom.xml` | Retain Eureka configuration and module identity; align Boot/Cloud and reviewed transitive patches with Gateway/owners as one version set. | Java21 image, Eureka health and six owner registrations. |
| `docs/FINAL_RELEASE_CHECKLIST.md` | Retain original catalog/data evidence and historic results. Add dated candidate/Docker results, labeling superseded and unexecuted gates; never overwrite history with a blanket green status. | Cross-check every latest number against task logs and actual acceptance results. |
| `docs/JAVA_SECURITY_UPDATE.md` | Preserve the original Boot3 findings and rationale. Keep supported-stack evidence scoped to the isolated candidate with explicit scanner limitations. | OSV current scan and linked migration report; original branch is not falsely marked migrated. |
| `frontend/src/components/ThemeSwitcher.jsx` | Preserve themes, storage key and visual behavior. Keep guarded lazy storage initialization and theme-driven effect; no new theme system. | 62 frontend cases, theme/SSR boundaries, build; mounted browser smoke remains staging work. |
| `frontend/src/pages/Account.jsx` | Retain all account endpoints/forms. Keep memoized loading tied to current customer ID rather than stale effect captures. | Page initialization/locale tests and account/auth Gateway behavior. |
| `frontend/src/pages/Cart.jsx` | Retain cart formulas, coupons and utilities. Keep recommendation state scoped to subtotal using keyed child; do not restore stale coupon state when cart changes. | Frontend helper tests plus real CASH quote/order/payment parity, discounts/tax/shipping and refund/stock assertions. |
| `frontend/src/pages/Orders.jsx` | Retain customer/admin order and return flows. Keep memoized loaders dependent on role/customer/translation, with effect dependencies matching them. | Frontend initialization and real order/tracking/cancellation/return/refund/role acceptance. |
| `frontend/src/pages/admin/AdminDashboard.jsx` | Retain metrics/layout and endpoints; retain translation dependency so locale changes refresh labels correctly. | Three-locale initialization and admin/recommendation routing; browser locale interaction still belongs to staging. |
| `services/auth-service/pom.xml` | Preserve auth, JWT, crypto and repository dependencies. Apply compatible Boot4 modular test/WebMVC/JPA changes and managed security versions together. | 24 Auth cases plus OTP/login/revocation/admin/staff Gateway acceptance; blank provider keys only locally. |
| `services/notification-service/pom.xml` | Preserve owner/event behavior and external delivery gate; align Boot/Cloud/Jackson test dependencies. | Four Java cases and container event replay, ownership and notification state tests; no external delivery. |
| `services/order-service/pom.xml` | Preserve checkout and durable journal dependencies; use the same supported BOM/Jackson3/Boot4 test module versions as shared owners. | 62 Java cases, duplicate checkout, financial/stock parity, return recovery and Docker outage/restart checks. |
| `services/order-service/src/main/java/com/ecommerce/order/service/CheckoutCoordinator.java` | Keep original accepted concurrency locks, idempotency keys, durable steps and transaction boundaries. Diff is Jackson ObjectMapper import/exception migration only; do not replace it with an old branch version. | Existing concurrency assertions unchanged; eight duplicate CASH pairs and controlled pending-operation recovery. |
| `services/order-service/src/test/java/com/ecommerce/order/CheckoutRecoveryConcurrencyTest.java` | Preserve every concurrency expectation/fixture and the original test. Replace removed MockBean API with MockitoBean only; do not weaken assertions. | Run unchanged behavioral tests under the supported stack, then container concurrency acceptance. |
| `services/payment-service/pom.xml` | Retain cash ledger, coupons and group-payment dependencies; align managed versions without enabling demo/real processors. | Five Java cases, paid/unpaid refund consistency and disabled CARD/UPI acceptance. |
| `services/product-service/pom.xml` | Retain catalog/visibility/inventory mappings, image/data work and service dependencies; overlay compatible framework/test-module changes only. | 54 Java cases plus actual product CRUD, stock reservation and hidden-item purchase rejection. |
| `services/recommendation-service/pom.xml` | Retain recommendation/report ownership and optional-provider behavior; align framework/Jackson/test versions without feature replacement. | 59 Java cases, aggregation/admin/recommendation and smart-readiness Gateway checks. |
| `services/service-common/pom.xml` | Keep shared identity/event infrastructure and coherent managed dependency versions; no mixed Boot3/Boot4 common JAR. Build/install shared module before all owners. | Four shared-security tests plus downstream auth and event contracts. |
| `tools/deployment/validate.py` | Keep original secret/private-network/ownership/Render schema guards. Add supported Docker/container namespace/shutdown assertions and this task authenticated-TCP MySQL plus Java health checks; never remove checks to pass. | Run with official Render schema; verify real container health and negative MySQL credential oracle. |

## Five additional uncommitted-path overlaps

The Docker follow-up adds five overlaps beyond the original 20: **25 total**, with no integration applied. These are semantic overlaps, not observed conflict markers. `docker-compose.yml` also changes relative to its accepted baseline, but that original file was clean, so it is not a 26th uncommitted overlap.

| Path | Resolution and verification |
|---|---|
| `run_integration_tests.js` | Preserve all original 16 suites and add the release policy suite; the full 17-suite rerun passed. |
| `tools/tests/order_gateway.cjs` | Use CASH/PENDING, explicitly record test cash collection, retain paid cancellation/refund and stock assertions. |
| `tools/tests/cart_totals_gateway.cjs` | Keep all financial formulas/coupon/bundle/shipping parity assertions; use CASH with explicit collection before testing paid refund. |
| `tools/tests/group_gateway.cjs` | Use CASH and assert pending host obligation/demo=false while retaining exact splits, invitations and offline contribution settlement. |
| `tools/tests/notification_gateway.cjs` | Preserve replay/ownership/read-zero assertions; give the oracle its own customer and verify late arrival separately. Keep the initial asynchronous-race evidence. |

Current final results and remaining security/staging blockers are in [the acceptance report](DOCKER_ACCEPTANCE_REPORT.md). New source packages are review-only under `.local/docker-acceptance/integration-manifest.json`; baseline drift must be checked again after any original edit. No risk acceptance or integration approval is inferred from passing context checks.

## Additional acceptance changes

The 20-row matrix predates this Docker task. This task also corrects `docker-compose.yml` health behavior; changes three Gateway fixtures from mock CARD to CASH while retaining paid-refund assertions through explicit synthetic cash collection; adds `tools/tests/release_mode_gateway.cjs`; and invokes it from `run_integration_tests.js`. The new fixture asserts disabled CARD/UPI creates no order or stock change, unpaid CASH cancellation, and provider-free OTP lockout/replay/throttling. Review these additions alongside the matrix, including any newly overlapping original paths. No online payment or external email was enabled.

Existing cumulative/follow-up patch files remain immutable historical packages; they do not by themselves include later Docker acceptance edits. Use the current task's final manifest/package only after matching its exact baseline and obtaining approval. Never apply cumulative and follow-up packages to the same tree.

## Exact integration rule

1. Verify original branch/HEAD, all 3,994 current baseline hashes, 1,909 intentional absences and raw status; retain the verified source ZIP/diff/absence backup and protected database backups.
2. Finish isolated Docker and security triage; review the dated acceptance report. A context-clean patch alone is insufficient.
3. Obtain integration approval; create a separate integration worktree reproducing the actual dirty working baseline. Do not reset/stash/overwrite the original or restore an old SQL dump over current transactions.
4. Recheck the selected package SHA-256 and forward applicability. Review all 20 rows plus new acceptance edits, including baseline changes not represented as migration hunks. Stop on drift; no force-apply or automatic conflict resolution.
5. Only after approval apply one matching package there, then repeat tests/build/scan/container acceptance. Confirm both original Gateway source files/nine ordered routes/Render profile are preserved; only the documented container CORS fix differs.
6. With separate approval commit reviewed source and transfer to the feature branch without touching main; inspect hosting auto-build settings before any approved push. Provider staging and public deployment remain separate approvals/gates.

Rollback selects verified source/artifact versions and preserves all new orders/payments. Keep original work, the legacy backend, archived assets, backups and test volumes. Do not delete or clean them as part of integration.
