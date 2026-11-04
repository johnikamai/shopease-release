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

# Supported Spring security migration — 31 October–1 November 2026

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

## Scope and decision

**Supported migration candidate verified locally, with the networking oracle corrected and external Docker/staging release gates still open; do not deploy.** The managed migration worktree is isolated from `feature/microservices-migration` at `525a051e4b7fc6e0a4dcf607fa06dc19f09647d4`. The original uncommitted application, catalog work and running 808x services were not replaced. No commit, push, merge, cloud action or real payment is authorized or performed.

The [impact assessment](SPRING_MIGRATION_IMPACT.md) was written before the major edits. The selected public, vendor-compatible combination is **Spring Boot 4.1.2 / Spring Cloud 2025.1.4**. The [official Cloud compatibility table](https://spring.io/projects/spring-cloud/) supports Boot 4.1 in the 2025.1 train; the [Boot project](https://spring.io/projects/spring-boot/) identifies 4.1.2. Public artifacts resolved successfully without enterprise repositories, a disabled compatibility verifier or independently mixed Framework generations. Java application compilation remains targeted to 21.

## Final networking/Docker follow-up — 1 November 2026

**Local verification completed; production remains blocked by missing Docker/staging infrastructure and approvals.** The final-close symptom is now classified and the oracle corrected; two genuine application/configuration defects found during this task were fixed. No rule/scanner was disabled and no original checkout/data was changed.

| Latest check | Confirmed result |
|---|---|
| Networking diagnosis | Standalone old/new Reactor controls reproduce an explicit early-close response with an ordered prefix. The original one-socket completion assumption was invalid for this permitted close behavior. Corrected safe-GET recovery completes **32/32** on both stacks; the strict observation remains available and expected to fail. |
| Actual application defect | Return approval/refund could race recovery after a durable intent became visible. Two regressions **failed before / passed after** sharing the existing operation lock through transaction commit. No schema/API/permission change. |
| Java | **367 tests passed**, all ten modules successful, 0 final failures/errors/skips; all artifacts compile for Java 21. Order now has 62 tests including two return/recovery regressions. |
| Other automated cases | Frontend **62**, catalog maintenance **13**, isolated-test guards **4**, scanner guards **4**, networking safeguards **13**: **463 total** including Java. |
| Gateway | **16 suites + 23 catalog groups + 13 smart groups passed** after the fix. Eight additional independent payment/return/refund repetitions passed; checkout's eight duplicate pairs and repeat cancellation/stock restoration passed. |
| Frontend quality | Production build, publication preflight and 1,043 translation keys/three locales passed. **55 → 38 lint warnings; 0 errors; 0 suppressions.** Remaining: 29 effect-state suggestions, 9 mixed-export/Fast Refresh warnings. |
| Docker availability | **0 image builds / 0 container startups executed**: no Windows Docker/Podman installation/service/CLI, and neither tool exists in Ubuntu WSL. Java 21 container runtime, container networking/TLS, signal drain/restart and image scanning remain **BLOCKED**, not passed. |
| Docker/config fixes | Eight owner/infrastructure Dockerfiles and root builder reviewed; stale legacy Java 17 Dockerfile aligned to Java 21. Corrected container Gateway CORS namespace; native before/after origin probes pass. Added explicit stop grace and test-only loopback port mappings; static validators and seven entrypoint guards pass. |
| Security | Fresh **1 November** OSV scan: **257 dependency versions / ten module trees / 0 findings / 0 suppressions**. Official Spring review reconfirms fixed Reactor/Security/Framework generations; additional Authorization Server consent advisory reviewed. No plugin/JDK/OS/container security clearance is implied. |
| Restore/recovery | SHA-verified backup restored into a **new** isolated datadir; all **89 table fingerprints/columns/FKs matched** before testing. After overnight interruption the same clone was resumed **without reinitialization or restore**; 89 definitions/FKs and reference integrity remained intact. |
| Preservation | Original **89 tables/seven schemas** match task-start counts/fingerprints/columns/FKs after all testing. Original **1,317 products: 15 visible / 1,302 hidden** unchanged. All **1,938 archive hashes** and 15 public photo attributions pass. |
| Clone distinction | Final clone **1,346 products: 15 visible / 1,331 hidden**, including **29 additional retained synthetic products**. No source product was restored, removed or newly hidden by this task. No missing original migrated IDs, orphan references, native payment mismatches or pending inspected outboxes. |
| Integration | Review-only cumulative and follow-up patches with file hashes/checksums are prepared against exact saved working baselines. **No commit, push, merge, automatic patch application or deployment.** |

Details: [networking/root cause](NETWORKING_INVESTIGATION.md), [Docker results/procedure](DOCKER_MIGRATION_VERIFICATION.md), [all 55 lint dispositions](FINAL_LINT_REVIEW.md), [safe integration plan](MIGRATION_INTEGRATION_PLAN.md). Latest private evidence is under `.local/network-docker/`; prior `.local/supported-spring-migration/` evidence is historical.

The repeated [official advisory review](https://spring.io/security/) included [CVE-2026-47877](https://spring.io/security/cve-2026-47877/), fixed publicly in Security 7.1.1; the candidate uses 7.1.2 and has no Authorization Server/default-consent module. Resolved trees also contain no Cloud Config, Data REST, Spring AI, Integration, AMQP/Rabbit or Batch artifacts from the additional advisory families. This is dependency/configuration evidence, not a declaration that every possible third-party path is safe.

### Limits and initial failures

The first Gateway run failed the payment suite with a return-approval 409. This led to the controlled regressions and actual ReturnService fix; it was not hidden by retrying the business request. The accepted final full suite and eight repeated flows passed afterward. An overnight interruption stopped a later partial run after Common/Auth tests and part of Gateway authentication; incomplete results were not counted. Product onward and the whole Gateway sequence were rerun. Native Order restart and clone recovery/data retention were observed; **Windows process termination is not a successful Docker graceful-SIGTERM test**.

The frontend initialization cases execute real modules under server rendering (39 page/locale renders plus theme/cart boundaries), not browser effects. Broader mounted-browser/provider smoke tests still belong to staging. The remaining lint suggestions are documented and visible. No new npm/Java dependency was added for these tests.

The final-close raw prefixes remain in historical logs and `--strict-one-connection` still exposes the old expectation. Only safe read-only health requests are retried, with a hard bound and complete frame/status/owner checks; no payment/order mutation retry was introduced. Actual ingress/TLS/HTTP2/load behavior still needs Docker/provider testing.

## Resolved stack and dependency changes

| Component | Copied baseline | Candidate |
|---|---|---|
| Boot / Cloud | 3.5.16 / 2025.0.3 | 4.1.2 / 2025.1.4 |
| Framework / Security | 6.2.19 / 6.5.11 | 7.0.10 / 7.1.2 |
| Reactor Netty / Core | 1.2.18 / 3.7.19 | 1.3.8 / 3.8.8 |
| Cloud Gateway / Netflix | 4.3.x | 5.0.4 / 5.0.3 |
| Tomcat / Netty | 10.1.61 / 4.1.139.Final | 11.0.27 / 4.2.19.Final |
| Hibernate / Data JPA | 6.x / 3.5.13 | 7.4.13.Final / 4.1.2 |
| Jackson | 2.21.7 | Default mapper 3.1.7; managed Jackson 2.21.7 retained for JJWT |
| MySQL Connector/J | 9.7.0 | 9.7.0, deliberately retained for current MySQL 8.0 |
| HttpClient 4 / Guava | 4.5.14 / 33.7.2-jre security pins | Same patches retained outside the new BOM |

[Every resolved dependency/module change](../tools/security/supported-spring-updates.json) is recorded, including additions/removals and test scopes. Parent and modular starter changes adopt one coherent supported BOM; old Boot 3 Tomcat/Netty/Jackson/HTTP overrides were removed. Unnecessary Byte Buddy pins were removed in favor of the new managed version; Lombok and JJWT were retained. Eureka's underlying client remains 2.0.6 as selected by Cloud Netflix; the older HttpClient and Guava defaults it reintroduced were detected and patched, rather than suppressed.

## Exact remaining baseline findings and applicability

[Complete baseline dependency paths/scopes](../tools/security/spring-baseline-paths.json) identify the owning module and each transitive hop. Findings were retained even when the configured application did not meet their exploit prerequisites.

| Advisory | Baseline artifact/path and application evidence | Candidate status |
|---|---|---|
| [CVE-2026-47892](https://spring.io/security/cve-2026-47892/) / GHSA-9qf2-26p9-2q2q | Gateway → WebFlux starter → `spring-webflux:6.2.19`, compile. Official prerequisite: functional endpoints with DispatcherServlet. ShopEase uses reactive Netty Gateway and annotated servlet owners; no first-party matching functional Servlet configuration found. This is a conditional non-use assessment, not proof against all third-party routes. | Framework 7.0.10 contains public 7.0.9 fix. |
| [CVE-2026-47890](https://spring.io/security/cve-2026-47890/) / GHSA-j9f9-w8pj-32f8 | Gateway `spring-webflux:6.2.19`; Auth, Product, Order, Payment, Notification, Recommendation, discovery and retained backend MVC starter → `spring-webmvc:6.2.19`, compile. No first-party SSE view-fragment rendering found. | Fixed library 7.0.10; no finding suppression. |
| [CVE-2026-47884](https://spring.io/security/cve-2026-47884/) / GHSA-pc63-qcmh-9cmg | MVC modules above → `spring-webmvc:6.2.19`. No configured first-party XsltView or untrusted implicit XSLT view selection found. Generic MVC presence alone does not prove exploitability. | Fixed library 7.0.10. |
| [CVE-2026-47874](https://spring.io/security/cve-2026-47874/) | Gateway → Boot WebFlux → reactor-netty starter → `reactor-netty-http:1.2.18`; public HTTP/1.1 server path is present. **Applicable exposure path**, not dismissed because OSV omitted it. No unbounded memory-exhaustion experiment performed. | 1.3.8 contains public 1.3.7 fix. Bounded 32-request regression is functional evidence, not an exploit test or independent proof of the patch. |
| [CVE-2026-47842](https://spring.io/security/cve-2026-47842/) | `spring-security-crypto:6.5.11` in common/business/security and Cloud paths. Owned source/config and compiled first-party classes in nine baseline applications contain no affected AesBytesEncryptor/Encryptors API references. Auth uses JJWT and BCrypt. Added context assertion checks BCrypt and absence of configured BytesEncryptor beans. Reflection/transitive reachability is not exhaustively disproved. | 7.1.2 contains public 7.1.1 fix. Current first-party AES non-use assessed separately; **no database re-encryption was needed or attempted**. |

The first new full OSV scan also caught **CVE-2020-13956 / GHSA-7r82-7xv7-xcpj** in HttpClient 4.5.3 (eight discovery-enabled applications), and **CVE-2026-102554 / GHSA-xxph-c9ww-hj94** in discovery Guava 33.0.0-jre. They are fixed by 4.5.14 and 33.7.2-jre respectively. The original Boot 3 pins were preserved deliberately after their loss was detected.

### Additional official Spring review

These vendor advisories were reviewed independently of OSV coverage. Absence of a first-party prerequisite is a limited configuration assessment, not an accepted security exception. The candidate also updates the affected libraries.

| Official issues | Baseline applicability evidence | Candidate library |
|---|---|---|
| Reactor Netty [47843](https://spring.io/security/cve-2026-47843/), [47844](https://spring.io/security/cve-2026-47844/), [47845](https://spring.io/security/cve-2026-47845/), [47848](https://spring.io/security/cve-2026-47848/) | No first-party custom DNS reuse combination, Brave configuration, PROXY protocol configuration or redirecting WebSocket client found. Provider/transitive infrastructure is not comprehensively audited. | 1.3.8, beyond public 1.3.7 fixes. |
| Reactor Core [47857](https://spring.io/security/cve-2026-47857/), [47863](https://spring.io/security/cve-2026-47863/) | No first-party fair-backpressure windowTimeout/bufferTimeout calls found. | 3.8.8, beyond public 3.8.7 fixes. |
| Data JPA [47834](https://spring.io/security/cve-2026-47834/) | No owned native repository accepts untrusted Sort/Pageable. Retained native price-history query has neither parameter. | 4.1.2, beyond public 4.1.1 fix. |
| Security [41707](https://spring.io/security/cve-2026-41707/), [47841](https://spring.io/security/cve-2026-47841/), [59270](https://spring.io/security/cve-2026-59270/), [59276](https://spring.io/security/cve-2026-59276/) | Stateless JWT/BCrypt; no configured DPoP, WebAuthn session serialization, embedded LDAP or affected comparison mechanisms found. | 7.1.2 supported patch line. |
| Framework [59280](https://spring.io/security/cve-2026-59280/), [59281](https://spring.io/security/cve-2026-59281/), [47883](https://spring.io/security/cve-2026-47883/), [47893](https://spring.io/security/cve-2026-47893/) | No owned untrusted view/error rendering or broad redirect setup found. Eureka includes FreeMarker and Gateway includes generic WebSocket infrastructure, so source grep cannot certify whole dependency reachability. | 7.0.10 includes 7.0.9 fixes. |

## Compatibility changes

- Adopted Boot 4 MVC/RestClient and modular test starters; moved EntityScan, health and security auto-configuration classes to their new packages.
- Replaced removed Boot mock annotations with Spring MockitoBean/MockitoSpyBean. Preserved test assertions and active coverage.
- Migrated owned mapper APIs to Jackson 3, retaining Jackson annotations and JJWT's managed Jackson 2. Updated immutable mapper construction, JacksonException catches and JSON property iteration.
- Updated both response-advice converter checks to `JacksonJsonHttpMessageConverter`; otherwise customer-reference enrichment silently skipped the new default converter. Added coverage for converter selection, enrichment and per-response identity caching.
- Jackson 3 auto-selects public all-argument constructors, overwriting field initializers for omitted properties. Explicit JsonCreator on the existing no-argument constructors of 68 dual-constructor models preserves prior behavior, including order tracking collections. Added active/retained durable-snapshot regressions. The [Jackson maintainer's explanation](https://github.com/FasterXML/jackson-databind/issues/5384) supports this targeted compatibility choice.
- Migrated DaoAuthenticationProvider construction with the same custom user service and BCrypt encoder. JWT claims, permission rules, prices, inventory, checkout locks, database ownership and entity field mappings were not redesigned.

## Previous verification — 31 October (superseded by the follow-up above)

| Check | Confirmed result | Private evidence under `.local/supported-spring-migration/` |
|---|---|---|
| Ten Java modules | Clean build/package/install success; **365 tests**, 0 failures/errors/skips. Common 4, Auth 24, Product 54, Order 60, Payment 5, Notification 4, Recommendation 59, retained backend 155. Gateway/discovery have no unit cases. | `java/*.log`, `java-results.json` |
| Other automated cases | Frontend 44, catalog maintenance 13, isolation guards 4, audit guards 4: **430 total** with Java, all passed. | `frontend-test.log`, `maintenance.log`, `audit-guards.log` |
| Native Gateway | **16 suites passed**: auth/JWT/profile/revocation/deletion, staff lifecycle/permissions, product/stock, orders, duplicate checkout recovery, group orders, cart totals, payments/returns/refunds, events/notifications/alerts, smart contracts, route ownership and catalog visibility. | `gateway-full.log` |
| Checkout concurrency | Active Order race and retained last-unit/rollback regressions passed. **Eight duplicate CASH request pairs** each create one order and deduct stock once; cancellation and order/payment consistency pass. | `java/order-service.log`, `java/backend.log`, `gateway-full.log` |
| Catalog / smart readiness | **23 / 13 groups passed**. All 1,317 original fields, visible image URLs/HTTP/build hashes, hidden-product restrictions, recommendations, wishlist and five checkout quote cases verified. | `gateway-release.log`, `gateway-smart.log` |
| Runtime health/discovery | All eight components UP, all six owners UP in Eureka, 15 products returned through Gateway with Product owner header. Tests use separate Gateway **9080**; original 8080/808x artifacts were not replaced. | `health.json` |
| Frontend | Production HTTPS-placeholder build passed; 1,043 translation keys in three locales resolve; **0 lint errors / 55 existing warnings**. | `frontend-*.log` |
| Published / archived images | 15 distinct attributed photographs and **1,938 archive hashes** passed; 27 unresolved package-artwork uses remain unpublished. | `image-check.log` |
| Production configuration | Render-profile Gateway health/discovery and exact HTTPS CORS acceptance plus three origin rejections pass. Blueprint/Compose static validation and **seven startup guards** pass. These are additional guard checks, not included in the 430 case total. | `production-cors.json`, `deployment.log`, `deployment-entrypoint.log` |
| Complete OSV scan | **257 public dependency versions across ten module trees; 3 baseline matches → 0 final**, 0 suppressed. Intermediate HttpClient/Guava regressions were detected and fixed. | `trees/*.json`, `osv-after.json` |
| Packaged libraries | All ten artifacts inventoried (nine executable applications plus common); first-party class version 65 = Java 21. No prior Framework/Security/Netty-server generation mixed into the executable libraries. | `packaged-libraries.json` |
| Original preservation | **3,994 source file hashes**, 1,909 baseline-missing paths and original Git status match exactly. Original **89 tables/seven schemas** retain counts, fingerprints, columns and FKs. | `original-preservation.json`, `source-before.json`, `source-final.json`, `source-final-preservation.log` |
| Fresh clone integrity | Verified backup and exact fresh restore; all 89 definitions/FKs remain unchanged after tests; 11 reference checks find no orphans, all inspected original migrated IDs remain, native payment mismatches/outboxes are zero. | `restore-verification.log`, `restored-before.json`, `clone-after.json`, `references.log`, `migration-audit.json` |
| Bounded keep-alive pipeline | **32/32** Auth-owned health responses pass through the candidate Gateway using Python's standard HTTP parser. Same bounded test passes on separate Boot 3 baseline probe. | `pipeline-keepalive.log`, `baseline-pipeline-keepalive.log` |
| Additional final-close diagnostic | **FAILED in both versions:** 32 pipelined requests with `Connection: close` on the final request disconnect before all responses. Recorded run: candidate 12/32, baseline 1/32, all received responses 200. This is not counted as a pass or hidden from the final result. | `pipeline-close.log`, `baseline-pipeline-close.log` |

**Historical classification:** the final-close observation below was investigated in the follow-up above and is no longer an unexplained application release blocker. The corrected protocol oracle passes; actual Docker/provider networking remains unverified. It was reproduced using an isolated copy of the verified Boot 3.5.16 Gateway on 19081; no test was sent to the user's original running Gateway. Counts vary with timing and are not performance/security measurements. No unsafe transport override or vendor-source patch was introduced. All original business regression suites and the new application compatibility tests pass. The clean OSV result does not resolve this diagnostic or certify resistance to all resource-exhaustion attacks.

### Warnings and failed attempts

The new mapper/converter/constructor defects found during migration were fixed and their active regressions passed. Earlier failed builds remain in private attempt history where retained; the final module logs and Surefire totals above are the accepted reruns. The first pipeline parser incorrectly assumed newline-separated responses; it was replaced with the standard HTTP parser, which independently confirmed keep-alive success and the final-close failure in both stacks. The failing final-close command intentionally returns nonzero and is still reproducible with `--close-last`.

Windows JDK 25 AF_UNIX selector connections fail in this host's AppData temporary directory; a direct minimal socket probe reproduced it. A dedicated **ignored socket-only directory** in the original workspace passed the probe and was used for tests/runtime. No original source, uncommitted file or database was changed. This is a host environment workaround, not a framework patch. Installed native JDK 25.0.1 ran the tests with Java 21 application compilation; Java 21 execution remains unverified here.

Remaining warnings include the 55 baseline frontend warnings, Mockito dynamic agent attachment/JDK class-sharing messages, Lombok/JDK Unsafe notices, the intentional custom AuthenticationProvider warning, default LoadBalancer cache and upstream Hibernate Validator container-`@Valid` deprecations in Cloud route/filter/predicate configuration. No warning level or scanner was disabled. The initial static-deployment invocation omitted its required schema argument and a unittest discovery invocation found zero standalone entrypoint cases; the correct direct validator/guard commands subsequently passed. Neither initial invocation is presented as successful coverage.

The scan covers resolved application/test Maven dependencies, **not Maven plugin classpaths, the native JDK, operating systems, container images, provider configuration or every future advisory**. No assertion that all possible vulnerabilities are eliminated is made. A full third-party reachability audit and staging load/fuzz testing remain outside the verified evidence.


## Preservation, isolation and rollback

A byte-checked copy of 3,994 current nonignored source files was used. The 1,909 HEAD-only paths absent from the original working tree were quarantined in the candidate's ignored evidence folder, not removed from the original or discarded. A dedicated Maven repository prevents candidate `service-common:1.0.0` from replacing the original artifact cache. Original source hashes, missing paths and NUL-separated Git status are checked again at completion.

A new consistent seven-schema backup was hash-verified, then restored to a fresh MySQL 8.0.44 instance on 33306. All 89 table fingerprints, columns and foreign keys matched before acceptance. Each owner uses its own fresh least-privilege account; cross-schema reads are denied and Hibernate uses validate-only DDL. Stateful acceptance runs only on the clone through Gateway 9080. External AI/email/SMS credentials are blank, notification delivery is disabled, and mock payment acceptance is local-only. The existing 808x stack and source MySQL 3306 were not replaced.

Private backups, clone data, secrets, baseline copies, original source manifest, trees and test logs remain under `.local/supported-spring-migration/`. Do not commit them. The private `migration-only.patch` compares the candidate against the copied working baseline, not against an older Git HEAD that would also include thousands of unrelated existing edits. Apply it only after owner review and a matching-baseline check. Rollback means stopping candidate processes and retaining/reviewing these isolated changes; no original checkout reset or database restore is needed. Never restore a historical SQL dump over subsequent real customer activity without a separately approved recovery plan.

## Remaining release gates

1. The local final-close diagnosis is resolved; validate the intended Docker/staging proxy, TLS and load behavior before public exposure. Review/approve this isolated candidate before integrating, committing, pushing or replacing any existing running artifact. Re-run security/acceptance if dependencies or code change.
2. Docker is unavailable on this machine. Java 21 container execution, JDK/OS/container scanning, GitHub workflow execution, provider networking/TLS/restarts and staging load remain unverified. Native JDK 25 tests compile application classes for Java 21; they do not replace Java 21 runtime validation.
3. After approval, build all eight fresh coherent service images, restore a protected staging backup, validate migrations and six own-schema grants, configure private Eureka/services/MySQL, expose only Gateway with exact HTTPS CORS, keep maintenance/delivery gates on, and test health/discovery, auth, roles, checkout concurrency, stock, refunds and backup/restore/rollback.
4. Keep Order single-instance until distributed checkout coordination has been verified. Local in-process locks and duplicate-request tests do not certify multi-replica recovery.
5. Verify hosting accounts/plans, MySQL TLS hostname trust and backup retention, verified Brevo sender/delivery in staging, and production smoke tests. No email or provider account was configured by this task.
6. Owner confirmation remains required for all 15 sellable variants, supplier authenticity/stock/warranty/fulfillment, prices, store policies and sustainability claims. Keep 442 identity/photo candidates and 27 packaging-rights uses withheld until evidence exists. Public photo rights do not certify supplier authenticity.
7. Keep real online payments disabled. Current CARD/UPI flows are demo functionality, not a production payment gateway; only approved local tests may enable mock behavior. Cash-only operation also needs owner fulfillment and policy approval.

**No production-readiness claim follows from a clean dependency scan.** This candidate's technical findings, regression results and remaining infrastructure/human gates must be reviewed together.

## Exact source/clone counts and handoff

Read-only SQL confirms the untouched source has **1,317 products: 15 visible / 1,302 hidden**. The test clone has **1,327: 15 visible / 1,312 hidden**, including ten additional retained synthetic acceptance records. No clone row is represented as a recovered source product. No catalog restoration or newly hidden source product was performed by this security migration.

The migration worktree is `%USERPROFILE%\.codex\worktrees\supported-spring-migration\ecommerce-store`, detached at the stated baseline for review. The original `feature/microservices-migration` checkout remains unchanged. No new commit exists. Candidate processes and clone data are handled only by the recorded private lifecycle helpers; final shutdown evidence is `cleanup.json`. Keep the worktree, backup, datadir and patch for review; do not reset the original checkout or remove its existing legacy backend.

Final lifecycle verification: ten task-owned Java processes (eight candidate components plus two comparison/configuration probes), temporary frontend and clone MySQL were stopped; no task listeners remain. MySQL shutdown completed cleanly. Original services were not targeted, and all backup/datadir/archive files remain retained. The original database was fingerprint-checked again **after all stateful acceptance** with no differences. The migration-only patch passed `git apply --check` against the unchanged original checkout; it was **not applied**. Generated clone credentials were checked against all changed public files and none were present.

The current handoff supersedes the earlier migration-only patch: use the checksum-identified packages in `.local/network-docker/integration-manifest.json` and the linked integration plan. Do not apply cumulative and follow-up patches together. Current clone/process evidence is retained under `.local/network-docker/`; original source and all archived assets remain preserved.

Final follow-up lifecycle: all eight current task-owned Java processes and the temporary frontend were stopped after final health verification; clone MySQL shut down cleanly, no task listeners remained and original listener identities were unchanged. Both clone datadirs, protected dumps, source baselines and archived assets remain retained. See `.local/network-docker/cleanup-final.json`. Native forced Java process termination is explicitly not counted as Docker graceful-signal verification.
