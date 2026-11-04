# Supported Spring migration impact assessment — 31 October 2026

> **Current local status — 1 November 2026:** the owner-approved working-file integration and three reviewed corrections are complete on `feature/microservices-migration`, with application commit `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc`. Two separately approved legacy-launcher path corrections are also included. The 26 overlap resolutions are preserved. Fresh canonical staged-tree verification passed all ten Java module builds, 466 automated tests, seven configuration guards, production frontend build and secret scanning (0 findings); lint remains 0 errors/38 warnings. OSV reports 0 findings across 257 dependency versions. The original 89-table database was checked read-only; all 1,938 archived files are excluded from new Git additions and hash-verified. Older tracked legacy copies/history still require separate review before any push. The 17/23/13 Gateway/catalog/smart runtime results and nine-image vulnerability results below are prior integration evidence, not newly repeated runtime/image scans. Historical claims below that the original branch is unintegrated, unchanged or awaiting local integration/commit approval are superseded by this paragraph. No push, merge, cloud deployment, live payment or external delivery has occurred; provider staging and public launch still require separate approval. See [the completed Git review](FINAL_GIT_COMMIT_REVIEW.md).


**Prepared before major version changes.** This document authorizes no deployment or data operation. The candidate is evaluated only in the separate managed worktree. The original feature/microservices-migration checkout and its uncommitted baseline remain unchanged.

## Candidate selection

Evaluate **Spring Boot 4.1.2 + Spring Cloud 2025.1.4**, the publicly available supported pair listed by [Spring Boot](https://spring.io/projects/spring-boot/) and the [Cloud compatibility matrix](https://spring.io/projects/spring-cloud/). Boot 4.0.9 is another compatible maintained minor, but 4.1 provides a longer maintenance runway. No 4.2 release candidate, enterprise artifact or Framework/Security cross-generation override is selected.

The downloaded public BOMs select Framework **7.0.10**, Security **7.1.2**, Hibernate **7.4.13.Final**, Reactor BOM **2025.0.8**, Netty **4.2.19.Final**, Tomcat **11.0.27**, Jackson **3.1.7** (Jackson 2 BOM **2.21.7** for libraries such as JJWT), MySQL Connector/J **9.7.0**, Cloud Gateway **5.0.4**, and Cloud Netflix **5.0.3**. Java remains release **21**. Candidate support does not establish application compatibility: the gates below must pass.

## Expected impact and preservation gates

| Area | Expected change | Required proof |
|---|---|---|
| Maven | Align ten Boot parents and nine Cloud BOM imports; remove obsolete Boot 3 Tomcat/Netty/Jackson overrides; adopt explicit Boot 4 modular starters | Public resolution, compatibility verifier enabled, complete trees, clean builds and unsuppressed scan |
| JSON | Boot 4 defaults to Jackson 3 (`tools.jackson`) while annotations remain `com.fasterxml.jackson.annotation`; JJWT may retain Jackson 2 internally | Migrate owned mapper APIs, preserve REST/durable-event fields, time formats, money, error and DTO contracts; serialization and Gateway tests |
| HTTP | Servlet 6.1 / Tomcat 11; modular RestClient and MVC test support | Existing REST/security contracts and interservice calls unchanged |
| Security | Security 7 removes old provider construction and deprecated matchers | Preserve JWT/BCrypt/roles, staff lifecycle, revocation and downstream enforcement; no AES re-encryption without evidence |
| Tests | Boot MockBean/SpyBean removed; MockitoBean/MockitoSpyBean and relocated MVC/JPA test packages | Keep original regression cases, no blanket skips, run all modules |
| Persistence | Hibernate 7 / JPA 3.2; mapping/type/query validation may differ | Validate-only isolated MySQL; no live schema/data changes; fail or explicitly review any incompatibility |
| Eureka/Gateway | Cloud 5 with the current WebFlux starter/prefix | All registrations UP, nine owner routes and exact production CORS; no legacy fallback |
| Checkout | Existing in-process operation lock and durable idempotency must remain | Controlled recovery regression, duplicate requests, stock/cancellation/payment parity |
| Deployment | Rebuild coherent artifacts after owner approval; original listeners untouched | Docker/provider/Java 21 runtime verification remains separate if unavailable |

The baseline contains 361 Java and 426 total automated test cases plus 16 Gateway suites, 23 catalog groups and 13 smart groups. No business rule, price, inventory, record, customer permission or archive is to be changed to make migration pass. All schema/data tests use a separately restored instance.

## Security applicability before migration

Exact resolved baseline paths and scopes are in [spring-baseline-paths.json](../tools/security/spring-baseline-paths.json). The three OSV records remain unsuppressed: **CVE-2026-47892** (Framework WebFlux functional endpoint/header predicates), **CVE-2026-47890** (MVC/WebFlux SSE view fragments), and **CVE-2026-47884** (MVC XsltView). Source/configuration review found no configured first-party functional Servlet endpoints, SSE fragment rendering or XsltView. These are conditional non-use assessments, not patched dependencies or an exhaustive third-party reachability proof.

**Reactor Netty CVE-2026-47874 is applicable to the baseline Gateway's HTTP server**: the affected 1.2.18 library is packaged and the public HTTP/1.1 processing path exists. Do not attempt unbounded memory exhaustion on user services. The supported Reactor generation must contain the vendor fix (1.3.7 or later), with bounded pipelining and normal integration regression checks; functional checks alone are not proof of a security patch.

**Security CVE-2026-47842:** inspect all owned sources/configuration and compiled references for AesBytesEncryptor/Encryptors use. Current authentication is stateless JJWT/BCrypt. If the affected APIs are unused, document current non-applicability separately from an actual Security-library fix; do not invent encrypted database values or run re-encryption.

## Execution boundaries

A managed worktree contains a byte-checked copy of all current nonignored source files. HEAD-only files missing from the source baseline were retained in private quarantine rather than deleted. A separate Maven repository prevents installation of the candidate service-common artifact over the original build cache. Existing cached public artifacts can be read with checksum validation; new public artifacts resolve from Central. No source commit, merge, push, paid resource, cloud action or existing user-service restart is authorized.

Before acceptance, produce a fresh read-only source database fingerprint and a verified seven-schema backup; restore only into a new separate data directory. Preserve all 1,317 products and 89 tables. Keep email/SMS/optional external AI and real online payments disabled. Preserve baseline source hashes and compare them again after work.

## Stop/rollback rule

If compatibility cannot be established, stop the candidate and retain diagnosis. Restore only this attempt's edits to the copied baseline in the migration worktree using the saved source manifest/backups; never reset Git or discard original uncommitted work. Retain failed-candidate evidence privately. Do not leave a partially broken candidate presented as a completed migration.

Implementation and final verified findings will be recorded in a separate final report. This assessment is a plan with evidence, not a claim of successful migration.
