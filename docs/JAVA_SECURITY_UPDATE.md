# Java dependency and security update — 31 October 2026

> **Current local status — 1 November 2026:** the owner-approved working-file integration and three reviewed corrections are complete on `feature/microservices-migration`, with application commit `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc`. Two separately approved legacy-launcher path corrections are also included. The 26 overlap resolutions are preserved. Fresh canonical staged-tree verification passed all ten Java module builds, 466 automated tests, seven configuration guards, production frontend build and secret scanning (0 findings); lint remains 0 errors/38 warnings. OSV reports 0 findings across 257 dependency versions. The original 89-table database was checked read-only; all 1,938 archived files are excluded from new Git additions and hash-verified. Older tracked legacy copies/history still require separate review before any push. The 17/23/13 Gateway/catalog/smart runtime results and nine-image vulnerability results below are prior integration evidence, not newly repeated runtime/image scans. Historical claims below that the original branch is unintegrated, unchanged or awaiting local integration/commit approval are superseded by this paragraph. No push, merge, cloud deployment, live payment or external delivery has occurred; provider staging and public launch still require separate approval. See [the completed Git review](FINAL_GIT_COMMIT_REVIEW.md).


> Historical Boot 3 update report. The subsequent **isolated** supported Spring candidate and its current security/test/transport status are in [SPRING_MIGRATION_REPORT.md](SPRING_MIGRATION_REPORT.md). The original working checkout was not changed by that migration.

**Result: verified incremental updates applied; the public security release gate remains open.** All ten Java modules build, 361 Java tests pass and all sixteen isolated Gateway suites pass. The complete OSV version scan decreased from **167 to 3 advisory matches**, with **164 removed and zero new matches**. Official Spring advisories identify additional issues outside those three scanner results. This is not a claim that all vulnerabilities are resolved or that the application is production-ready.

Work remains on `feature/microservices-migration`, HEAD `525a051e4b7fc6e0a4dcf607fa06dc19f09647d4`. No commit, push, merge, deployment, paid support subscription or production credential change occurred. Existing uncommitted work was preserved. No business Java implementation or database mapping was rewritten by this update.

## Compatibility decision and updates

There is no repository-wide Maven parent. All ten modules inherit independently from the Spring Boot parent; nine import Spring Cloud dependency management. The retained backend originally used a different Boot minor. They now share Boot **3.5.16**, with Cloud **2025.0.3** wherever Cloud is used. This is the [documented compatible pair](https://spring.io/projects/spring-cloud/) within the existing Boot 3 / Framework 6 architecture. Java remains release **21**. [Boot 3.4](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.4-Release-Notes), [Boot 3.5](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.5-Release-Notes) and [Cloud 2025.0](https://github.com/spring-cloud/spring-cloud-release/wiki/Spring-Cloud-2025.0-Release-Notes) migration notes informed the candidate and tests.

**Compatibility is not current OSS support:** Cloud marks 2025.0 as end-of-life; Framework describes 6.2.19 as probably its [last OSS 6.2 release](https://spring.io/blog/2026/06/08/spring-framework-7-0-8-and-6-2-19-available-now/). No commercial repository entitlement was assumed. Boot 4 / Framework 7 / Security 7 were not mixed into the existing architecture. A supported vendor maintenance path or a separately established compatible major migration is still needed before public launch.

| Component | Before | Verified result | Reason / qualification |
|---|---|---|---|
| Spring Boot parent/plugin/BOM | 3.3.5 native; 3.4.1 retained backend | **3.5.16** | Align Boot 3 modules on the final public 3.5 release; replace old managed dependency graphs. |
| Spring Cloud BOM | 2023.0.3 | **2025.0.3** | Official pairing with Boot 3.5; compatibility verifier remains enabled. |
| Spring Framework | 6.1.14 / 6.2.1 | **6.2.19** | Clears the previously identified CVE-2025-41249 version match and earlier framework fixes. Later advisories remain below. |
| Spring Security | 6.3.4 / 6.4.2 | **6.5.11** | Managed security updates, including [June fixes](https://spring.io/blog/2026/06/09/spring-security-releases-2026-06/); later maintenance is not publicly available in this line. |
| Cloud Netflix / Eureka client | Cloud 4.1.x / client 2.0.3 | **4.3.3 / 2.0.6** | BOM-managed discovery updates; actual registration and interservice requests passed. |
| Cloud Gateway | 4.1.5 | **4.3.5** | BOM-managed security/maintenance changes, with the required starter/property migration below. |
| Embedded Tomcat | 10.1.31 / 10.1.34 | **10.1.61** | Same Servlet 6 branch; [vendor security fixes](https://tomcat.apache.org/security-10.html), including later HTTP/2 fixes. Explicit patch beyond the Boot BOM's 10.1.55. |
| Netty family/BOM | 4.1.114.Final | **4.1.139.Final** | Same 4.1 branch; [October security release](https://netty.io/news/2026/10/06/4-1-139-Final.html). Separate Reactor Netty issues remain. |
| Jackson family/BOM | 2.17.2 / 2.18.2 | **2.21.7** | BOM-aligned JSON libraries; [2.21.7 fixes](https://github.com/FasterXML/jackson/wiki/Jackson-Release-2.21.7) address parser/resource-exhaustion findings left by Boot's 2.21.4. Java time, JSON contracts and checkout totals tested. |
| Connector/J | 8.3.0 / 9.1.0 | **9.7.0** | Boot-managed driver; [vendor supports MySQL 8.0+](https://dev.mysql.com/doc/relnotes/connector-j/en/news-9-7-0.html). Real isolated MySQL 8.0.44 validation and writes passed. |
| Hibernate ORM | 6.5.3.Final / 6.6.4.Final | **6.6.53.Final** | Boot-managed 6.x; H2 tests plus validate-only restored MySQL checks passed. No schema or entity mapping edits. |
| Spring Data Commons/JPA | 3.3.5 / 3.4.1 | **3.5.13** | Boot BOM alignment; later native-Sort advisory is separately assessed below. |
| Apache HttpClient 5 / HttpCore 5 | 5.3.1 / 5.2.5 | **5.6.5 / 5.4.4** | [Stable vendor maintenance](https://hc.apache.org/news.html); connection/header exhaustion fixes. No beta 5.7/5.5 artifacts. |
| Apache HttpClient 4 | 4.5.3 | **4.5.14** | Transitive Jersey/Eureka HTTP stack; same-line URL-validation patch. It was not replaced with incompatible HttpClient 5 APIs. |
| Guava | 33.0.0-jre | **33.7.2-jre** | Explicit management of the transitive deserialization/resource-allocation finding. |
| Commons Lang | legacy 2.6 removed with old graph; candidate Lang 3.17.0 | **Lang 3.18.0** | Corrects the remaining CVE-2025-48924 match; no incompatible 2.x substitution was attempted. |
| Bouncy Castle family | 1.78 | **1.85** | Align bcprov/bcutil/bcpkix jdk18on artifacts and clear matched certificate/ASN.1 advisories. |
| Log4j API/BOM | 2.23.1 / 2.24.3 | **2.25.5** | Same-major maintained patch for serialization finding. |
| FreeMarker | 2.3.33 | **2.3.35** | Fix matched template-loading issue; this does not fix separate SpringTemplateLoader advisories. |
| JJWT API/impl/Jackson | 0.12.5 | **0.12.7** | Consistent same-line patch across Auth/backend; [algorithm-collection/parser fixes](https://github.com/jwtk/jjwt/releases/tag/0.12.7). No matched JJWT CVE was asserted. JWT and revocation contracts passed. |
| Logback / Jersey and other transitive dependencies | See machine inventory | **Logback 1.5.34 / Jersey 3.1.11**, others BOM-managed | Full before/after list records every addition, removal and version change rather than treating all changes as separate security fixes. |

The unchanged Lombok 1.18.46 and existing Byte Buddy 1.18.11 pins were retained where already specified. No scanner, compatibility check or vulnerability check was disabled. Targeted overrides are explicit in each existing POM rather than introducing a new parent architecture.

**Connector/J boundary:** [26.10.0 requires MySQL 8.4+](https://dev.mysql.com/doc/relnotes/connector-j/en/news-26-10-0.html), so blindly selecting that latest version would violate the current MySQL 8.0 target. No database server upgrade was attempted. Provider/server support, TLS and the eventual supported driver/server combination still need staging verification; no driver-wide vulnerability clearance is claimed from an empty OSV match alone.

Full machine records:

- [`tools/security/dependency-updates.json`](../tools/security/dependency-updates.json): **181** changed/added/removed package coordinates, with before/after versions and module/scope use.
- [`tools/security/advisory-comparison.json`](../tools/security/advisory-comparison.json): all **167** original advisory records, aliases, packages and final dispositions. No suppression list.

## Required Gateway migration — verified

Cloud 2025.0 requires the new **`spring-cloud-starter-gateway-server-webflux`** starter and **`spring.cloud.gateway.server.webflux.*`** prefix. Both packaged Gateway configuration and the external Render overlay were migrated. A structural comparison confirms all nine existing route definitions, owning services, order, headers, filters and CORS values were preserved. No deprecated-property migrator was used to mask a misbound configuration. The upstream starter still has an implementation-module dependency with the old server artifact name; it was not forcibly excluded.

All native Gateway suites passed under the new prefix. A second local Gateway on 19080 loaded the **render** overlay: health and discovery passed, the exact `https://shop.example.test` origin was accepted with one permission header, and unapproved Vercel, localhost and HTTP origins returned 403 without permission headers. This is a local configuration proof, not a Render networking/deployment test. Automatic forwarded-header trust was not broadened; provider proxy trust and production network details remain staging responsibilities.

## Scan evidence and remaining vulnerabilities

The repository audit client (`tools/security/audit_maven.py`) queries the documented [OSV API](https://google.github.io/osv.dev/api/) using complete Maven Dependency Plugin 3.11.0 JSON trees. It sends only public coordinates/versions, requires all ten named modules, follows pagination, retains every finding, and returns **1 for findings** or **2 for incomplete scans/errors**. Four regression tests verify incomplete inventory, incomplete responses, pagination and network failures cannot produce a false-green result.

| Stage | Public package/version pairs | Advisory matches |
|---|---:|---:|
| Original ten modules | 283 | 167 |
| Boot/Cloud candidate without targeted overrides | 213 | 43 |
| Final graph including the new Gateway starter | **214** | **3** |

**164 matches no longer occur, zero new OSV matches were introduced, and three remain.** These are dependency version matches, not 164 demonstrated application exploits. Scan scope includes application and test dependencies; it excludes Maven plugin dependency graphs, JDK/container/OS vulnerabilities, proprietary advisories unavailable to the feed and a comprehensive reachability audit. A manual Spring check found additional issues absent from OSV, so “three” is not the total number of all possible security issues.

### Three unsuppressed OSV matches

| Advisory | Library | Application assessment | Required resolution |
|---|---|---|---|
| [CVE-2026-47892](https://spring.io/security/cve-2026-47892/) / GHSA-9qf2-26p9-2q2q | Framework webflux 6.2.19 | No first-party functional endpoints deployed with DispatcherServlet were found; Gateway runs Netty. Conditional non-use is not a library patch. | Vendor-maintained 6.2.20+ or an established compatible supported framework migration. |
| [CVE-2026-47890](https://spring.io/security/cve-2026-47890/) / GHSA-j9f9-w8pj-32f8 | Framework MVC/WebFlux 6.2.19 | No first-party SSE view-fragment rendering was found. Finding remains recorded. | Same maintenance/migration decision. |
| [CVE-2026-47884](https://spring.io/security/cve-2026-47884/) / GHSA-pc63-qcmh-9cmg | Framework MVC 6.2.19 | No first-party XsltView configuration was found. No exploit was asserted. | Same maintenance/migration decision. |

### Supplemental official Spring review — not removed by the OSV result

| Advisory / family | Installed line and evidence | Disposition |
|---|---|---|
| [Reactor Netty CVE-2026-47874](https://spring.io/security/cve-2026-47874/) | **1.2.18**, actually packaged in Gateway; HTTP/1.1 pipelining can exhaust memory. | **Actual unresolved security release blocker.** A unit/functional pass does not fix it. Same-line 1.2.19 is enterprise-only; 1.3.7+ belongs to a different Reactor generation. No unsupported cross-generation override was applied. Do not expose publicly on the basis of the OSV count. |
| [CVE-2026-47843](https://spring.io/security/cve-2026-47843/), [47844](https://spring.io/security/cve-2026-47844/), [47845](https://spring.io/security/cve-2026-47845/), [47848](https://spring.io/security/cve-2026-47848/) | Reactor Netty 1.2.18: DNS configuration reuse, Brave exception detail leakage, PROXY protocol handling and redirecting WebSocket clients. | No first-party custom resolver mix, Brave/HAProxy setup or redirecting WebSocket client was found. Library line remains unpatched; transitive behavior/provider configuration requires review. |
| [CVE-2026-47857](https://spring.io/security/cve-2026-47857/), [47863](https://spring.io/security/cve-2026-47863/) | Reactor Core **3.7.19**: fair-backpressure windowTimeout/bufferTimeout. | No first-party calls found; indirect usage not comprehensively disproved. 3.7.20 is enterprise-only. Keep recorded pending maintenance. |
| [CVE-2026-47834](https://spring.io/security/cve-2026-47834/) | Data JPA **3.5.13**; crafted Sort input to native-query methods. | No native-query methods with untrusted Sort/Pageable were found in native owners. Retained backend has a native wishlist price-history query with no Sort/Pageable parameters. Conditional non-use, not patched; 3.5.14 is enterprise-only. |
| [CVE-2026-41707](https://spring.io/security/cve-2026-41707/), [47841](https://spring.io/security/cve-2026-47841/), [47842](https://spring.io/security/cve-2026-47842/) | Security **6.5.11**: DPoP replay, WebAuthn serialized sessions and deterministic AES/CBC. | Current first-party auth is stateless JJWT/BCrypt, without these configured features. 6.5.12 is enterprise-only; no claim these libraries are patched. |
| [CVE-2026-59270](https://spring.io/security/cve-2026-59270/), [59276](https://spring.io/security/cve-2026-59276/) | Embedded LDAP and specific Digest/Password4j/token comparisons. | No embedded LDAP module/listener or affected first-party mechanisms found; BCrypt/stateless configuration retained. Record as reviewed feature/usage limitations, not newly fixed vulnerabilities. |
| [Framework CVE-2026-59280](https://spring.io/security/cve-2026-59280/), [59281](https://spring.io/security/cve-2026-59281/), [47883](https://spring.io/security/cve-2026-47883/), [47893](https://spring.io/security/cve-2026-47893/) | Framework 6.2.19: SpringTemplateLoader, escaped field errors, broad redirect filters, WebSocket error details. | No corresponding first-party untrusted view/error rendering or redirect setup was found. Eureka has transitive FreeMarker and Gateway has generic WebSocket infrastructure, so third-party/provider reachability still needs review. These remain unpatched library-line issues; updating FreeMarker alone does not patch SpringTemplateLoader. |

These records are not scanner suppressions or a formal external risk acceptance. A supported maintenance path is the finite next decision. No paid entitlement, major framework migration or speculative source backport was introduced to make the report green.

Maven Central metadata was checked again after verification: the last public same-line releases are Framework 6.2.19, Security 6.5.11, Reactor Netty 1.2.18, Reactor Core 3.7.19 and Data JPA 3.5.13. The vendor-only patch numbers above were not assumed to be downloadable public updates. Cached proof is `public-maintenance-availability.json` and the corresponding metadata files in the private evidence directory.

## Executed validation

| Check | Result | Private evidence under `.local/java-security-update/` |
|---|---|---|
| Shared / Auth / Product / Order / Payment / Notification / Recommendation / retained backend | **4 / 23 / 53 / 59 / 5 / 4 / 59 / 154 = 361 passed**, 0 failures/errors/skips | `java-final/*.log`, `java-results.json` |
| Eureka / Gateway | Successful clean build/package/install; no module unit cases; actual runtime health/discovery verified | `java-final/`, `health.json` |
| Checkout concurrency | Unit race regression passed; **8 duplicate-request pairs** produced one order/stock deduction each; repeat cancellation restored stock and CANCELLED CASH ledgers | `java-final/order-service.log`, `gateway-final.log` |
| Full native Gateway acceptance | **16 suites passed**, including auth/profile/JWT/revocation, staff lifecycle, product/stock, checkout/groups/totals, payment/returns/refunds and notifications | `gateway-final.log` |
| Release catalog / current smart features | **23 / 13 groups passed** | `gateway-release.log`, `gateway-smart.log` |
| Frontend | **44 tests passed**, production build/publication preflight passed, 0 lint errors / **55 warnings**, 1,043 translation keys across 3 locales | `frontend-*.log` |
| Catalog maintenance / isolated-test guard / audit guard tests | **13 / 4 / 4 passed** | `maintenance-tests.log`, `audit-tests.log` |
| Total automated test cases | **426 passed**, no final failures | 361 + 44 + 13 + 4 + 4; HTTP assertions counted separately |
| Production configuration | Exact-origin runtime test passed on separate render-profile Gateway; all Blueprint/Compose static checks passed | `production-cors.json`, `deployment.log` |
| Production startup guards | **7 cases passed**, including rejection of mock payments, weak keys and unsafe database/CORS settings | `entrypoint-tests.log` |
| Published/archived image checks | 15 published / 1,938 archived verified, no catalog expansion | `images.log` |
| Packaged dependencies | Nine executable applications inventoried; Framework 6.2.19, selected server/JSON/driver versions and Java 21 application class target confirmed | `packaged-libraries.json` |
| Source equivalence | 1,802 copied module files compared with current source; POM comparison ignores formatting/comments; no differences | `source-copy-verification.json` |
| Original database preservation | **All 89 tables across seven schemas** retain counts, fingerprints, columns and foreign keys versus the task baseline | `preservation.log`, `source-before.json`, `source-after.json` |
| Isolated database references | Zero orphan references across eleven checks, zero missing original IDs/native total mismatches and empty inspected outboxes | `references.log`, `migration-audit.log` |

Tests/builds ran with installed **JDK 25.0.1**, compiling for Java **21**; Java 21 container/runtime execution remains a separate unverified deployment check. No live local 808x artifact was rebuilt/replaced in place. Private source copies included the existing uncommitted checkout fix; current repository source was compared with those copies before reporting results. The isolated MySQL restore from the prior rehearsal was reused on **33306**, with restricted owning-schema users; no new restore overwrote it. After the overnight interruption, its recovered table fingerprints/schema matched the saved pre-test clone state before testing resumed.

After final health verification, the eight candidate processes, separate production-profile probe, temporary frontend and MySQL 33306 were stopped cleanly. All clone data, private evidence and artifacts remain intact; original processes were not replaced. Shutdown evidence is `cleanup.json` and final health is `final-health.json`.

The actual source remains **1,317 products: 15 visible / 1,302 hidden**. The acceptance clone has additional retained synthetic records (**1,365 total / 15 visible**); no extra clone row is represented as a new source product. Existing source prices, inventory, customer/order/payment records and archived images were not changed. No external email/SMS/AI call or real payment was enabled.

### Warnings, limits and initial attempts

- No final Java compilation/test failures, linkage errors or failing Gateway suites were found. Existing/newer-toolchain warnings remain: Lombok's JDK Unsafe access, Mockito dynamic agent loading, Boot 3.4+ deprecation of test `@MockBean`, default LoadBalancer cache and the explicit custom AuthenticationProvider configuration. No warnings were hidden. Their existence is not evidence of an authentication failure; auth and downstream enforcement were exercised.
- Gateway deprecated starter/property migration warnings were avoided by the documented migration, not log filtering. All route/CORS assertions passed afterward.
- The first scanner-unit attempt failed on Windows temporary-directory permissions; rerunning with a writable workspace temp directory passed all four cases. This was not reported as a successful initial attempt.
- OSV baseline/candidate/final commands intentionally returned **1** while findings existed. The final audit remains non-green. Official Spring pages were reviewed separately because feed coverage is incomplete; a direct HTML-download attempt was denied, so it was not treated as advisory clearance.
- Docker images, provider networking/TLS, GitHub workflows, JDK/container/OS scanning, load/fuzz testing and a full third-party reachability audit were not executed or certified.

## Reproduce, review and next gates

The existing `verify.yml` now includes retained-backend tests and audit-guard tests. A separate **manual-only** `java-security.yml` workflow prepares all ten trees and runs the unsuppressed OSV gate, uploading the result even on failure. It was not dispatched. With current dependencies it is expected to **fail on the three known OSV matches**, not green-light a release.

For local dependency scanning, install the current shared module first, then export each of the ten modules listed in that workflow:

```text
mvn -B -f <module>/pom.xml org.apache.maven.plugins:maven-dependency-plugin:3.11.0:tree -DoutputType=json -DoutputFile=<absolute-private-tree-directory>/<module-name>.json
python tools/security/audit_maven.py --trees <private-tree-directory> --output <private-report.json>
python -m unittest discover -s tools/security -p "test_*.py"
```

Run application acceptance only with the [isolated rehearsal guard](ISOLATED_RELEASE_REHEARSAL.md); never point stateful suites at preserved/production data. This task used Gateway 9080, Eureka 9761, owners 9081–9086 and frontend 5174. The production-profile probe used 19080. Private originals, source copies, logs and configuration are retained under `.local/java-security-update/`; credentials/backups must remain ignored and protected.

Remaining finite gates:

1. **Actual security blocker / external decision:** obtain an approved supported Spring maintenance path or establish a compatible supported major migration, then re-scan official advisories and rerun the same acceptance. In particular resolve Reactor Netty CVE-2026-47874 and current framework findings before public exposure. No paid purchase is implied.
2. **Missing infrastructure:** execute the Java 21 Docker/provider staging checks, including MySQL TLS/hostname/grants, discovery/restarts and deployment health. Audit actual JDK/OS images. Current native loopback success does not prove them.
3. **Manual verification:** retain the single-instance Order restriction; distributed checkout coordination remains unverified. Review conditional third-party security reachability, supplier/store policies and the existing commercial/catalog approval gates.
4. **Approval:** review this working tree before any commit/push/merge, controlled replacement of old running artifacts, cloud resource or deployment. No default security scanner exception or risk acceptance was added.

The source and original running stack can be reviewed independently: these verified artifacts were tested only on the separate stack. Roll back this update only by comparing the saved pre-task working-tree copies and later edits; do not use Git reset or restore an old database. Retain prior checkout/catalog fixes and all data.
