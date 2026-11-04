# Docker security and supported MySQL qualification — 1 November 2026

> **Current local status — 1 November 2026:** the owner-approved working-file integration and three reviewed corrections are complete on `feature/microservices-migration`, with application commit `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc`. Two separately approved legacy-launcher path corrections are also included. The 26 overlap resolutions are preserved. Fresh canonical staged-tree verification passed all ten Java module builds, 466 automated tests, seven configuration guards, production frontend build and secret scanning (0 findings); lint remains 0 errors/38 warnings. OSV reports 0 findings across 257 dependency versions. The original 89-table database was checked read-only; all 1,938 archived files are excluded from new Git additions and hash-verified. Older tracked legacy copies/history still require separate review before any push. The 17/23/13 Gateway/catalog/smart runtime results and nine-image vulnerability results below are prior integration evidence, not newly repeated runtime/image scans. Historical claims below that the original branch is unintegrated, unchanged or awaiting local integration/commit approval are superseded by this paragraph. No push, merge, cloud deployment, live payment or external delivery has occurred; provider staging and public launch still require separate approval. See [the completed Git review](FINAL_GIT_COMMIT_REVIEW.md).


## Decision and scope

**Local qualification passed. This isolated candidate is suitable for an approved private staging trial; it is not deployed or declared production-ready.** Integration, hosting/provider settings, real email delivery, browser/load/security staging and launch approvals remain open. The original branch and production-like database were not changed. No integration patch, commit, push, merge, paid resource, external notification or deployment was performed.

All mutations used fresh project `shopease-secure-20261101-d09313`, new credentials and new volumes. Original MySQL 3306, the prior acceptance volumes, the original dirty checkout and unrelated `welcome-to-docker` remain preserved. Fresh test targets were Gateway 9080, discovery 9761, owners 9081–9086, database 33306, compatibility source 33316 and independent restore 33307; all host bindings were loopback-only. Evidence is private under `.local/container-security/`; do not publish its environment files, SQL dumps or auth fixtures.

## Image selection and remediation

Pins are in [deploy/images.lock.json](../deploy/images.lock.json). Java build/runtime: **Temurin 21.0.13+9 UBI10 minimal**, glibc-based Red Hat 10.2. The Maven 3.9.16 distribution is copied into the current pinned JDK; the Maven image's older bundled JDK 21.0.12.1 is never used to compile or test. Application compilation and all 367 Java tests actually ran on Java 21. No Spring/framework/dependency migration was repeated. All eight runtime processes retain UID 10001, certificates, fonts, timezone data, logging and curl health checks. Build-only tests run with build privileges, not runtime credentials. Legacy backend 155 tests ran in a build-only image; the legacy application was never started.

MySQL: **8.4.13 LTS**, released 20 October 2026, selected from the supported 8.4 line, not EOL 8.0. Oracle's container base is pinned by digest. Remove the whole unused `mysql-shell` RPM, update `curl`, `libcurl`, `libbrotli`, `pcre2` and `xz-libs`, retain the client/dump tools and package metadata, and assert the server remains 8.4.13. Security updates also update dependent `pcre2-syntax`. Base digests are immutable; package repositories are not, so final image IDs/package inventory/scans must be recorded on every rebuild. Current tested IDs are below.

The Oracle entrypoint **sources** initialization shell scripts. The existing script's strict shell options would leak into that caller and break its later optional-variable access. A subshell now contains the initializer's strict options/environment. Three new tests cover successful sourcing, unsafe passwords and missing root credentials; actual fresh initialization and all owner checks also passed. No existing credentials are rotated.

| Candidate | Reported findings | Selection |
|---|---:|---|
| Previous custom MySQL 8.0.46 / Oracle 9.7 |273 (2 critical,112 high)|EOL; diagnostic only, never deploy|
| Docker Library MySQL 8.4.13 / Oracle 9.8 |83 (2 critical,33 high)|Includes vulnerable Python/Go tooling; not selected|
| Oracle MySQL 8.4.13 / Oracle 9.8, unmodified |25 (1 critical,15 high)|Selected base; hardened before use|
| Hardened Oracle 8.4.13 |0|Qualified final database image|
| Previous Temurin 21 Jammy runtime, each |43 (27 medium,16 low)|Replaced; old distro has no scanner-listed fixes|
| Temurin 21.0.13 Noble runtime |31|Improvement, but findings remain|
| Temurin 21.0.13 UBI9 minimal runtime |419|Rejected; “minimal” did not mean fewer findings|
| Temurin 21.0.13 Alpine runtime |0|Not selected: avoid introducing musl ABI changes to this Netty stack|
| Temurin 21.0.13 UBI10 minimal JRE/JDK bases |0 each|Selected: glibc, existing health/font/CA/timezone functionality retained|

| Runtime image | Earlier findings | Final findings | Final image ID |
|---|---:|---:|---|
| mysql | 273 | 0 | `sha256:c1a07d14d5017b99f6cf9ffab3731deb9493542cdf4effc8e3f99238a3a63a83` |
| discovery-server | 43 | 0 | `sha256:1802ffceb66072e6ba621d07144b6cfb7abe2d07b5fe578df8cfaf986193278b` |
| api-gateway | 43 | 0 | `sha256:5c37a0c8061150e4e607aef37b7f11c39aaed58f7e9b98b0a5cf4d6abe47cdf3` |
| auth-service | 43 | 0 | `sha256:d4b94e5ae036e891925eb11a167efaec05ef5dd3b01598e6c9eaedb02eb392aa` |
| product-service | 43 | 0 | `sha256:7d19ca13924b5caaf8bd621519a6726f0d7ff524ca90c6d295aaee311b92073c` |
| order-service | 43 | 0 | `sha256:31eb537131c1230a27516a75984d9310a24936369e14ffc4ad7bf6bae3e84315` |
| payment-service | 43 | 0 | `sha256:80d0416010b628dab43a4d28a270a26d0c6be255f50ba1445495b7d6e602be4f` |
| notification-service | 43 | 0 | `sha256:34d091c0204fb923af07871a8db39dc7a84af217211343215d455f2b016ebe85` |
| recommendation-service | 43 | 0 | `sha256:1aedfe724b751cee48acf95de89a7f3b444a721de9546f4c7ea4312adef774a2` |

Trivy **0.76.1**, pinned scanner digest `sha256:790fd66d1697395d8693d1acaa1ea702406a20f109b6fc7bac8db623eca6c06c`. Vulnerability database updated**2026-11-01T01:13:06Z**, Java database **2026-11-01T00:58:32Z**. Online refresh succeeded and confirmed the same current database used for the earlier scans. All final scans returned exit 0 with no findings; no severity filter, ignore-unfixed option, ignore file, suppressed CVE or reachability waiver was used. Scans used offline image archives after a separate database refresh; private JSON/logs include timestamps, image IDs, OS and inventory. Before: 617 package/image occurrences, 238 distinct reported identifiers, 345 occurrences with no listed fix. After: 0 reported runtime-image matches. No JAR findings before or after. See the [complete remediation table](security/CONTAINER_FINDINGS_2026-11-01.md) and [all 617 original findings plus exact fixes/provenance](security/container-findings-2026-11-01.json).

Zero reported findings does not certify every native binary/JDK, build plugin, host kernel or future advisory. Changing OS families also changes distro advisory coverage. No exploit-reachability claim or accepted vulnerability waiver is used. Retained old diagnostic images must never be used for release.

## Supported database qualification

The official **MySQL Shell 26.10.0 upgrade checker** ran against a fresh 8.0.46 source clone restored from the verified backup, targeting 8.4.13 and checking the actual flattened source-container configuration. Result: **0 errors, 24 changed-default warnings, 2 removed-privilege notices**, no manual-check entries. The full report is retained as `upgrade-check-initial.json`, rather than disabling checks to get a clean summary. It does **not** inspect the original Windows server's separate `my.ini`, replication topology or a future managed provider's settings; these need pre-cutover review.

The checker ran in the pinned vendor image, before removing its optional Shell package from the final server. A separately downloaded official Shell archive was also signature-verified with Linux gpgv against Oracle's published full signing fingerprint `BCA43417C3B485DD128EC6D4B7B3B788A8D3785C`; that archive was not executed. Windows keyring-path verification failures were retained and resolved with signature verification, not bypassed.

The 24 warnings describe changed defaults; the 2 notices concern `SET_USER_ID` on fresh checker root accounts. No application schema incompatibility was reported. System/mysql privilege tables are not imported into 8.4: root and six new isolated runtime users are recreated with `caching_sha2_password`; each owner has onlySELECT/INSERT/UPDATE/DELETE on its schema. All six own-schema reads passed; all six cross-owner reads were denied. The actual mysqld PID 1 is UID 27, not root. The entrypoint has initialization privileges.

The test environment explicitly bounded buffer pool 256 MiB, redo 256 MiB, temp-table RAM 64 MiB and max connections 100 for the laptop. Other 8.4 defaults, including adaptive hash OFF/change buffering none/O_DIRECT, were retained and exercised. These are rehearsal limits, not a production sizing recommendation; review redo/disk/memory and the self-hosted Render 10 GiB disk before approval. Do not blindly revert defaults to silence warnings.

| Checker item | Retained finding | Assessment |
|---|---|---|
| `binlog_transaction_dependency_tracking` | default value changed from COMMIT_ORDER to WRITESET.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `group_replication_consistency` | default value changed from EVENTUAL to BEFORE_ON_PRIMARY_FAILOVER.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `group_replication_exit_state_action` | default value changed from READ_ONLY to OFFLINE_MODE.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_adaptive_hash_index` | default value changed from ON to OFF.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_buffer_pool_in_core_file` | default value changed from ON to OFF.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_buffer_pool_instances` | default value changed from 8 (or 1 if innodb_buffer_pool_size < 1GB) to 1 (or MIN(innodb_buffer_pool_size / (innodb_buffer_pool_chunk_size * 2), #vcpu/4) if innodb_buffer_pool_size > 1 GB).. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_change_buffering` | default value changed from all to none.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_doublewrite_files` | default value changed from innodb_buffer_pool_instances * 2 to 2.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_doublewrite_pages` | default value changed from innodb_write_io_threads value to 128.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_flush_method` | default value changed from fsync to O_DIRECT if supported, otherwise fsync.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_io_capacity` | default value changed from 200 to 10000.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_io_capacity_max` | default value changed from 2 * innodb_io_capacity, min of 2000 to 2 * innodb_io_capacity.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_log_buffer_size` | default value changed from 16777216 (16 MB) to 67108864 (64 MB).. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_numa_interleave` | default value changed from OFF to ON.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_page_cleaners` | default value changed from 4 to innodb_buffer_pool_instances.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_parallel_read_threads` | default value changed from 4 to (available logical processors / 8), min of 4.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_purge_threads` | default value changed from 4 to 1 if # of available logical processors is <= 16; otherwise 4.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_read_io_threads` | default value changed from 4 to (available logical processors / 2), min of 4.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_redo_log_capacity` | default value changed from 104857600 to MIN ( #vcpu/2, 16 )GB.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `innodb_use_fdatasync` | default value changed from OFF to ON.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `performance_schema_max_memory_classes` | default value changed from 450 to 470.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `temptable_max_mmap` | default value changed from 1073741824 (1 GB) to 0 (Bytes).. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `temptable_max_ram` | default value changed from 1073741824 (1 GB) to 3% of total memory: min 1 GB, max 4 GB (Bytes).. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `temptable_use_mmap` | default value changed from ON to OFF.. | Use maintained8.4 defaults, except explicit bounded rehearsal memory/redo settings; tested workload below. |
| `'root'@'%'` | The user 'root'@'%' has the following privileges that will be removed as part of the upgrade process: SET_USER_ID | Fresh target users are recreated; system privilege tables are not imported. Runtime owners have only their schema CRUD privileges. |
| `'root'@'localhost'` | The user 'root'@'localhost' has the following privileges that will be removed as part of the upgrade process: SET_USER_ID | Fresh target users are recreated; system privilege tables are not imported. Runtime owners have only their schema CRUD privileges. |

A verified 31 October dump (2,238,137 bytes, SHA256 `150503d343aa1feb68ff7a9ee62849a3c205df05beab9f33612653ed43221107`) restored into a **new8.4 volume**, with 0 application tables before restore. All 7 schemas/89 tables matched counts, aggregate row fingerprints, columns, collations and foreign-key definitions. References passed. This is aggregate CRC row comparison plus a SHA256-protected dump, not cryptographic per-row tamper proofing. All 1,317 original product records were present. Application JDBC sessions for all six owners negotiated TLS; `utf8mb4` and strict SQL mode remained correct. The rehearsal's self-signed database CA/`REQUIRED` transport is not production identity verification: managed deployment remains `VERIFY_IDENTITY` with the approved provider CA/hostname.

After stateful tests, queues settled, all Java owners were quiesced and a new consistent clone backup was taken. MySQL shut down cleanly(exit0), restarted, and all 89 tables matched. A **second fresh 8.4 volume** restored that backup and again matched all 89 tables/definitions/FKs. All eight Java containers restarted, six private owner registrations/routing recovered, customer/admin login and customer-admin denial passed. Source/original volumes were never reused. Test-clone backup contains synthetic test data and must not be used as a production seed.

## Fresh regression results

| Verification | Result |
|---|---|
| Java 21 build/test |367 passed: common 4, Auth 24, Product 54, Order 62, Payment 5, Notification 4, Recommendation 59, legacy 155; Gateway/Eureka packaged, no test classes;0 skipped|
| Frontend |62 tests passed; translations passed; production build passed with explicit HTTPS Gateway fixture URL;0 lint errors,38 existing warnings|
| Maintenance/isolation |17 passed|
| Scanner/network harness regressions |17 passed|
| New sourced-initializer regressions |3 passed|
| Production startup configuration guards |7 cases passed, recorded separately|
| Full stateful Gateway suites |17 passed; no final failing suite|
| Catalog/asset Gateway checks |23 groups passed; all 15 approved public images loaded and matched hashes in served/build assets|
| Smart readiness |13 groups passed; rule/demo/live-AI distinctions unchanged|
| Networking |keepalive32/32; close-last32/32 logical responses with safeGET reconnects; no unsafe mutation replay|
| Lifecycle |Payment outage leaves durable pending checkout; recovery once; idempotent cancellation restores stock;4 concurrent paid CASH return/refund cycles; Order restart/requeued completed intent does not duplicate stock/refund|
| Strict graceful shutdown |4 requests held before and after live Gateway SIGTERM complete after Auth release; exit 143, no OOM/forced 137|
| Backup/restart |initial and independent fresh 89-table restores passed; MySQLcleanrestart, all 8 Java healthy, post-restart authentication/owner/roles passed|
| Maven security |fresh completeOSV query:257 versions/10 module trees/0 advisory matches/no suppressions; unchanged dependency trees remain applicable because no POM changed in this task|
| Archived assets |all 1,938 hashes match;27 uncleared packaging uses remain withheld;0 published uncleared packaging uses|

Total automated test count **466**, plus 7 configuration guard cases; Gateway/catalog/smart/lifecycle groups are additional grouped acceptance checks, not added to that unit test count. No application test assertion was weakened. CARD/UPI quote/checkout stayed rejected and left no order/stock changes; CASH remained unpaid until explicit synthetic admin collection. Local OTP tests used blank provider keys and disabled external delivery, with replay/attempt/rate/role assertions. **Actual provider OTP/email was not tested and remains a staging gate.**

Initial failed attempts were retained: unsupported microdnf `--exclude` was replaced by explicit affected-package updates; the first frontend build correctly rejected a missing `VITE_API_BASE_URL`, then passed with an HTTPS fixture; a maintenance test invocation used a nonexistent file and a restricted child-process run failed, then the actual unchanged 17 tests passed with local process access. Windows GPG path problems were resolved by actual Linux signature verification. These are harness/build setup corrections, not suppressed security failures.

Official reviews: [MySQL 8.4.13 release/security notes](https://dev.mysql.com/doc/relnotes/mysql/8.4/en/news-8-4-13.html), [Oracle October2026 CPU](https://www.oracle.com/security-alerts/cpuoct2026.html), [official upgrade-checker requirements](https://dev.mysql.com/doc/mysql-shell/26.10/en/mysql-shell-utilities-upgrade.html), [Temurin 21.0.13+9 release](https://github.com/adoptium/temurin21-binaries/releases/tag/jdk-21.0.13%2B9), [Adoptium container guidance](https://adoptium.net/installation/containers), and [Spring advisories](https://spring.io/security/). The supported Boot 4.1.2/Cloud 2025.1.4 and resolved Reactor/Security generations are unchanged; prior detailed advisory applicability review remains in [the migration report](SPRING_MIGRATION_REPORT.md). Oracle JDK 21.0.13 uses a different build number from Temurin; no Oracle JDK binary was substituted.

## Integration and rollback handoff

The original 25 semantic overlaps remain. The new README summary adds one documentation overlap, for 26 total; no additional application-code overlap is introduced. See [the conflict-by-conflict matrix](INTEGRATION_CONFLICT_RESOLUTIONS.md). The original two Gateway source files, nine ordered routes and Render application profile remain byte-identical. Every pre-existing patch package remains immutable. Both prior Docker-reviewed alternatives still pass checks against their own baselines, but exclude this remediation.

The new alternatives are under `.local/container-security/`:

- `supported-spring-cumulative-security-reviewed.patch`: original accepted dirty working baseline, 3,994 files.
- `networking-followup-security-reviewed.patch`: prior migration candidate baseline, 4,000 files.

Choose exactly one matching the destination. File lists, package hashes and applicability/whitespace results are in `integration-manifest.json`. No patch was applied. Package hashes remain external to this report to avoid a self-referencing hash.

Before approved integration, recheck original HEAD, raw Git status, all 3,994 file hashes and 1,909 intentional absences. Verify the untouched source ZIP SHA256 `6e5765cfe9932187ffe61ddf7e4870c8373a2b438113aac32e47462e90f01147`. Stop on drift and preserve any new original edits. Review all 26 overlaps and the Docker pins, enabled tests, runtime privileges, health checks and initializer. Recheck the chosen patch without applying it, then obtain approval for that exact package. After approved application to a backed-up destination, verify contents, repeat tests and review the diff before the required commit/push approval. Never reset, stash or overwrite accepted original changes to make a patch fit.

Database cutover needs separate approval. Quiesce writers, make a fresh verified backup, run the checker against the actual source configuration and restore into a new supported database. Verify records, relationships, authentication, TLS and owner flows before switching approved connection secrets. Retain the old database read-only during the rollback window. **Never attach an 8.0 volume to 8.4 or an 8.4 volume to 8.0.** The tested recovery path is an 8.4 backup restored to fresh 8.4; reverse migration of new 8.4 writes to 8.0 was not qualified. Preserve new orders/payments and recover or reconcile on 8.4 rather than assuming a binary downgrade is safe.

## Exact remaining release steps

1. Approve the exact integration package and 26-path review. Recheck the baseline, integrate only after approval, rerun checks, review the result and obtain the required commit/push approval. No hosting auto-build side effect is authorized.
2. Approve staging accounts, budget and deployment. Configure private Eureka, Gateway and six owners; supported MySQL with equivalent security fixes; owner credentials; CA and `VERIFY_IDENTITY`; JWT/internal keys; HTTPS and exact CORS; backups and monitoring. The frontend production variable is `VITE_API_BASE_URL=https://<approved-gateway>/api`. Never publish secrets.
3. Verify actual provider backup restoration, Gateway/stateful/health/restart checks, browser/mobile customer/admin/staff flows, approved real email/OTP delivery, abuse/load/rate controls, alerts and rollback. Validate resource/disk limits and disabled automatic deployment before any approved push.
4. Keep demo and real online payments disabled. Real payment processing needs a separately approved provider implementation and tests. Approve commerce/privacy/returns/notification policies and obtain a separate public launch approval.

The public catalog remains 15 reviewed products. Hidden and rights-held records are preserved. Additional catalog recovery requires human evidence and was not repeated here.

## Remaining warnings and security limits

The 38 existing frontend lint warnings remain. Mockito reports dynamic-agent attachment warnings in Java tests; no agent-loading warning was hidden. Startup can briefly report missing Eureka instances until registration/cache convergence; bounded safe-GET readiness checks passed before mutations. The isolated database CA is self-signed, so production must use provider identity verification. Windows Git emitted existing LF/CRLF conversion notices; strict patch whitespace/applicability checks passed, and no global Git settings were changed. These do not replace the provider staging gates.

## Final preservation and resource state

The test clone contains 1,329 products: the restored 1,317 originals plus 12 retained synthetic products. Its backup is a rehearsal artifact, not a production seed. The final migration audit found no missing original IDs, no native order/payment mismatches and no pending product/order/payment outbox events. Original working files, absences and raw Git status still match the saved baseline.

All nine task application/database containers were healthy before deliberate shutdown and stopped cleanly afterward. The checker source, independent restore and scanner helper are also stopped, as is the temporary frontend on 5174. All images, volumes, SQL backups, fixtures and logs remain retained. Docker Desktop, original MySQL 3306, the original frontend/services and the unrelated container remain untouched. No image, volume, original record or archived asset was deleted.
