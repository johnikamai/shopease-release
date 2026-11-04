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

# Docker acceptance and staging decision — 1 November 2026

## Decision

**Functional Java 21 Docker acceptance passed. Security acceptance failed; the candidate is not staging-ready as packaged and is not approved for public release.** Docker is now available, so the old missing-engine gate is closed. The remaining blockers are image/database support and security triage, integration approval, and provider staging/commerce approvals. No integration patch, commit, push, merge, deployment or paid resource was performed.

All testing used project `shopease-accept-20261101-e3502c`, fresh credentials, new Docker volumes and loopback-only ports. Original MySQL on 3306 and the original checkout were not modified. An unrelated Docker container and original-port listeners remained unchanged. After verification, all nine task application/database containers and temporary frontend were deliberately stopped; images, volumes, backups, logs and fixtures remain retained. Docker Desktop itself remains running.

## Actual build and startup evidence

Docker Desktop **4.97.0**, Engine **29.9.2**, Linux/amd64, WSL2; approximately 7.47 GiB engine memory and 16 CPUs. The initial default pipe was unavailable. Starting the installed Desktop exposed the `desktop-linux` engine. The first image build could not locate `docker-credential-desktop` because this app session inherited the old PATH; adding the installed directory to the build process PATH corrected it without changing Windows settings.

| Component | Actual build | Runtime/health |
|---|---|---|
| Eureka | PASS | Java 21.0.13, healthy; six owners registered UP |
| Gateway | PASS | Java 21.0.13, healthy; actual owner routing and CORS verified |
| Auth | PASS | Java 21.0.13, healthy; registration/login/OTP/revocation/roles |
| Product | PASS | Java 21.0.13, healthy; catalog/inventory/reservations/visibility |
| Order | PASS | Java 21.0.13, healthy; checkout/concurrency/returns/durable recovery |
| Payment | PASS | Java 21.0.13, healthy; CASH ledger/refunds; CARD/UPI disabled |
| Notification | PASS | Java 21.0.13, healthy; event replay/read state/alerts; delivery disabled |
| Recommendation | PASS | Java 21.0.13, healthy; recommendations/admin aggregation contracts |
| Isolated MySQL | PASS | 8.0.46; TLS sessions observed for all six schema-scoped users; security/support gate FAILED below |

The eight images were compiled inside Maven/Temurin 21 builds and ran on **Temurin 21.0.13+9** as UID/GID 10001. Actual six Eureka hostnames are the owning service names with port 10000. Business requests reached their owners, including Order-owned payment commands and Payment-owned reads; no legacy 8087 fallback was observed. Both original Gateway source/configuration files, its nine ordered routes and the Render profile remain preserved.

Rehearsal limits were 768 MiB per JVM (256 MiB heap, 96 MiB direct memory, two active processors) and 1 GiB MySQL. These are tested local limits, not production load or multi-instance certification. Keep Order single-instance. No Windows/WSL resource setting was changed.

## Confirmed tests

| Check | Final result |
|---|---|
| All ten Java modules | **367 cases passed**, zero final failures/errors/skips; native JDK 25 targeting 21. Docker compilation and actual runtime testing separately establish Java 21 compatibility. |
| Frontend | **62 cases passed**, production build and translations passed |
| Maintenance/isolation safeguards | **17 passed** |
| Scanner/network unit safeguards | **17 passed** |
| Total automated cases above | **463 passed** |
| Stateful Gateway acceptance | **17/17 suites passed**, including the original 16 plus release-mode payment/OTP policy; no skipped coupon case |
| Existing catalog / smart readiness | **23 / 13 groups passed** through Docker Gateway; existing image URLs/frontend delivery verified, no new image recovery audit |
| Networking | Keep-alive and final-close recovery each **32/32 completed**; close-last initially returned 12, then 20 bounded safe GET recoveries. No mutation retry was added. |
| Checkout | Eight simultaneous duplicate CASH pairs produced one order/one stock deduction each; repeat cancellation restored stock and cancelled unpaid ledgers |
| Release mode | CARD/UPI quote and checkout rejected without order/stock changes; CASH stayed PENDING until explicit synthetic cash collection |
| OTP | Provider-free local configuration; pending login denied, five-attempt lockout, resend throttle, single-use verification and customer-only self-registration passed; no external message sent |
| Roles | Customer/admin/staff access, suspension and password-reset token revocation passed |
| Lifecycle | Real Payment outage returned 503 with a durable pending intent, recovered once after restart, then cancelled idempotently; four concurrent paid CASH return/refund cycles passed |
| Durable return replay | Controlled re-queue of **test-created** approved/refunded intents across Order restarts did not duplicate stock/refunds; this is not a claim of arbitrary crash or distributed-lock safety |
| Signal drain | Live Docker event proved Gateway SIGTERM preceded upstream release; four requests were held before and after SIGTERM and all four completed UP. Java stopped with 143, no OOM/SIGKILL. |
| Database/restart | Initial restore matched all 89 tables; MySQL exited 0, restarted with unchanged fingerprints; a second independent restore matched all 89 tables/definitions/FKs |
| Full stack restart | All eight Java containers healthy again; customer/admin login, all six owners, private discovery and role denial passed afterward |
| Integrity | No missing original IDs in the 33 migrated tables; no native Order/Payment status mismatches; inspected Product/Order/Payment outboxes all zero |
| Lint | **0 errors / 38 existing reviewed warnings**; no suppression |

The 17 suites are Auth, account deletion parity, staff lifecycle, Product, Order, checkout concurrency/recovery, group orders, cart total parity, Payment, unpaid-refund consistency, Notification, wishlist alerts, smart features, Recommendation, Gateway contracts, catalog visibility/validation and release-mode policy. Paid cancellation/refund assertions remain intact: fixtures explicitly record synthetic cash collection rather than enabling mock online payments.

## Failures investigated and corrections

1. **MySQL readiness configuration defect:** the original `mysqladmin ping` succeeded with deliberately wrong credentials and could observe the temporary initialization socket. The initial restore probe failed before importing data. Compose now authenticates and executes `SELECT 1` over TCP against the final server; wrong credentials return failure. Restore tooling also requires authenticated readiness and zero application tables before import. Added static guards retain this requirement.
2. **Missing Java container health checks:** all eight now have bounded curl checks against their own Actuator endpoint, with startup grace. All were exercised in the real containers.
3. **Notification oracle race:** the first full run passed 16 suites and failed unread count (1 instead of 0). Event 680 was read; later refund event 682 arrived unread after read-all. The corrected suite uses its own customer, retains zero-unread assertions and additionally verifies that a later event becomes unread without reopening previously read rows. The full 17-suite rerun passed. No notification controller was changed or event delivery disabled to hide the failure.
4. **Restart readiness oracle:** the first lifecycle run attempted a refund after Order's health was UP but before Gateway discovery converged, receiving Gateway 503. Readiness now requires a bounded safe GET through Gateway to the restarted owner before mutations; observed convergence included 16.57 seconds for Payment and 7.73 seconds for Order. No mutation is automatically retried. The test-owned incomplete return was reconciled through the normal admin API, history retained, then the complete lifecycle run passed.
5. **Native Windows test access:** the first Auth run had four context errors from loopback restrictions and stalled Mockito attachment. Only that identified test fork was stopped; unchanged tests passed with the required local process access. Final Java results have no failures/errors/skips. Native Mockito dynamic-agent warnings remain test-tool notices.
6. **Drain evidence retention:** retrospective Docker events were already trimmed by frequent health probes. A dedicated live event capture repeated the drain and proved signal-before-release order; the missing retrospective trace was not counted as passing evidence.

Initial logs/results remain separately retained. No test/scanner was disabled, no vulnerable dependency was suppressed, and no real/demo online payment was enabled.

## Security gate: failed, not waived

OSV was re-queried for **257 dependency versions across ten unchanged resolved Maven trees: 0 matches**, no suppressions. Trivy **0.76.1** scanned all **nine actual runtime images**, using complete vulnerability/Java databases dated 1 November, with no Docker socket, credentials or external upload. Scans ran offline after database download; all findings are retained and all nine scanner exits are 1 because findings exist. No JAR findings were reported by Trivy. These results do not certify build plugins, every JDK binary path or exploit reachability.

| Image group | Findings per image | Critical | High | Medium | Low | Unknown | Listed fixes |
|---|---:|---:|---:|---:|---:|---:|---|
| MySQL 8.0.46 / Oracle Linux 9.7 | 273 | 2 | 112 | 148 | 10 | 1 | 272 package findings list fixed versions; not all are safe same-version database updates |
| Each of the eight Java images / Ubuntu 22.04 | 43 | 0 | 0 | 27 | 16 | 0 | None listed; vendor status affected |

This is **617 package/image occurrences**, representing **238 distinct reported identifiers**, including repeated base findings across images; it is not 617 distinct application vulnerabilities.

The MySQL image's critical findings include:

- `certifi` 2026.2.25, fixed release listed as 2026.10.18: [GHSA-6q48-6c7w-9gw2](https://github.com/advisories/GHSA-6q48-6c7w-9gw2).
- Go stdlib v1.24.6 bundled in `/usr/local/bin/gosu`: [CVE-2025-68121 / GO-2026-4337](https://pkg.go.dev/vuln/GO-2026-4337). The scanner reports a library-version finding; network exploitability in the local privilege-switch helper was not established or waived.

[Oracle's MySQL release notes](https://dev.mysql.com/doc/relnotes/mysql/8.0/en/) identify **8.0.46 as the last 8.0 release / April 2026 community EOL**; [support notice](https://www.mysql.com/support/eol-notice.html) records Sustaining Support. Updating OS packages alone would not establish a maintained database server. The original database was not upgraded, and no unverified DB major change was silently introduced.

**Mitigation/next work:** keep this test image off public hosting. The default managed-MySQL Blueprint deploys eight Java services and does not ship this MySQL image; the self-hosted alternative using 8.0 is not release-eligible. Select a supported managed/LTS target (for example 8.4), qualify a logical restore into a fresh clone plus the full acceptance suite, and review/scan its actual maintained image/provider version before changing deployment defaults. Retain the old datadir/backup; never upgrade the original in place as a test. Review the 43 unfixed Java-base findings with vendor updates or qualify a maintained alternative image, recording mitigation/owner acceptance where appropriate. No paid support, cloud database or broad vulnerability waiver was purchased/created.

## Data and backup scope

The SHA-verified **31 October** backup `shopease-20261031-105900-730.sql` (2,238,137 bytes, SHA-256 `150503d343aa1feb68ff7a9ee62849a3c205df05beab9f33612653ed43221107`) restored into a fresh volume before Java startup; all seven schemas/89 table fingerprints, columns and FKs matched. Row fingerprints use aggregate CRC comparisons (not tamper-proof row hashes); dump SHA-256 was verified before restore. Mutations and fixture promotion used only the new clone on 33306; the second restore used a new volume on loopback 33307. Six runtime users used their own schema credentials and encrypted sessions. Local TLS REQUIRED/self-signed certificates do not certify production VERIFY_IDENTITY/CA/hostname behavior.

The accepted backup has **1,317 products**. The post-test clone has **1,341 products**, including **24 additional retained synthetic fixtures**; 15 are visible and 1,326 hidden in that clone. This did not restore/hide/remove products in the original database or reprocess image rights. No archive or source image was changed.

The new quiesced **test-clone** backup is `.local/docker-acceptance/clone-backup.sql`, **2,792,806 bytes**, SHA-256 `4305b6a877099c0ddb0a38ed2b3120fc5a1540891548b1601e2788fc2236285d`. Its independent restore and MySQL restart comparisons both matched all 89 tables. **It contains synthetic test data and must not be imported into production.** No new live audit/export of the original MySQL was performed; writes after the 31 October source backup are outside this restore evidence. Production cutover requires an approved fresh consistent source backup and restore/rollback rehearsal preserving subsequent transactions.

The original 3,994-file/1,909-absence manifest, raw Git status, source backup ZIP and all archived assets remain preserved. Source rollback is artifact/tree selection, never a blind old SQL restore over later orders/payments.

## Integration and staging checklist

- [x] Actual Java 21 builds, nine-container startup/health, six-owner discovery, Gateway/stateful/release-mode acceptance.
- [x] Stock/financial concurrency and durable outage/restart recovery; controlled safe-request drain.
- [x] Initial restore, new consistent backup, independent 89-table restore and full-stack restart.
- [x] Automated tests/frontend build/lint and unsuppressed Maven/image scans completed; image scans correctly remain failed.
- [x] Per-file resolution plan for the **20 original overlaps**, plus **five additional existing uncommitted test/runner overlaps**: [resolution matrix](INTEGRATION_CONFLICT_RESOLUTIONS.md).
- [ ] Qualify the supported database target; remediate/triage MySQL critical/high image findings and unfixed Java-base findings. Do not deploy the 8.0 self-hosted image.
- [ ] Review the exact current candidate package/manifest under `.local/docker-acceptance/`, verify baseline hashes/context again, and obtain integration/commit/push approval. Original working changes and Gateway edits must remain preserved; do not touch main.
- [ ] Obtain provider/account/budget/data-transfer approvals, choose maintained managed MySQL and a pinned integrated revision, then execute private provider staging.
- [ ] Verify actual provider discovery/networking, HTTPS ingress, CA/hostname-validated DB TLS, exact production CORS, Vercel `VITE_API_BASE_URL`, approved real OTP mailbox/sender, backup/PITR/rollback, monitoring and browser/mobile flows.
- [ ] Retain Order single-instance; keep demo and real online payments disabled. Obtain existing store/supplier/policy/fulfillment approvals before real COD orders.

**Staging readiness: BLOCKED as packaged.** Local functional gates are closed, while software image/support and provider gates are open. Approval alone does not turn failed security scans into passing results. Detailed original handoff remains in [the launch plan](INTEGRATION_DOCKER_LAUNCH_PLAN.md).

## Evidence retained privately

`.local/docker-acceptance/` contains `resources.json` (exact isolated Compose arguments), build/runtime logs, `full-health.json`, `eureka-registration.json`, initial and final Gateway logs, quality/OSV results, `scans/summary.json` plus all raw reports/database timestamps, notification race evidence, initial/final lifecycle results, strict drain events, before/after restore snapshots, backup manifests, post-restart smoke, original preservation checks, cleanup evidence and review-only integration packages. Container logs are under `container-logs/`. Local operations/helpers remain private and must not be rerun against the original database. No cloud staging, public deployment, real payment or external email result is claimed.
