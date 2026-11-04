# Final Git commit review and approved local application commit — 1 November 2026

> **Pre-push review — 1 November 2026:** Local integration commits exist, but publication is blocked pending the credential and image-rights decisions in [the pre-push security review](PRE_PUSH_SECURITY_REVIEW.md). No push, history rewrite or credential rotation has occurred.


## Completed approval scope

Application commit: `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc` (`feat: complete ShopEase microservices integration and release fixes`) on `feature/microservices-migration`. The owner approved the three exact corrections, private-archive exclusions, 1,909 manifest retirements and two local commits, then separately approved only the two legacy launchers' path-only changes. All five corrections are applied; the launchers were not executed.

The application commit contains **77 additions, 211 modifications and 1,909 retirements** (explicit no-renames count). The documentation commit adds 34 documents and modifies six existing documents, for combined **111 additions, 217 modifications and 1,909 retirements**. The reviewed eight subjects remain below; groups 1–7 were committed atomically, plus the two specifically approved launchers, and group 8 is the documentation boundary. No file from the four private archive directories is newly added or tracked. **Privacy limitation:** 1,185 byte-identical image copies already exist in the unchanged, tracked legacy backend static directory, and old public copies remain in Git history. Those baseline files were not added, removed or modified in this task. Archive-folder exclusion does not establish global image confidentiality or permission to redistribute these inherited copies. Separate rights/privacy review is required before any push; no history rewrite or extra deletion is authorized here.

Fresh staged application verification: **367 Java tests + 62 frontend + 17 maintenance + 17 security-harness + 3 initializer = 466 tests**, all ten Java modules packaged, seven guards, lint 0 errors/38 warnings, i18n and frontend production build passed. All 15 production product photographs returned HTTP 200 with matching bytes/MIME types and public credits. Complete staged-tree secret scan: 0 findings; complete ten-module OSV check: 257 versions, 0 findings. The earlier 17/23/13 runtime suites and nine image vulnerability scans remain bounded prior evidence; they were not rerun as runtime suites or scans of the newly packaged images during this Git task.

Clean export used canonical committed LF bytes, matching a Linux checkout for Java 21 containers; no original/global Git settings were changed. A local Windows checkout using automatic CRLF conversion is not the qualified Linux container source export. Windows contributors should use an LF-preserving checkout for Docker/shell files; a repository-wide attributes policy would be a separately reviewed change, not an unapproved addition here. The normal frontend test suite passes without private archived images. Physical archive SHA verification remains separate and passed against all 1,938 original files and the verified private ZIP.

The two previously tracked signed tokens are absent from the new tree. Their removed values can still occur in ancestral commits and deletion diffs; no history rewrite was requested or performed. The two legacy launchers now resolve their own directory, and four documentation paths use a generic home placeholder. Generic Windows software-install discovery paths remain intentionally portable fallbacks, not private home paths. No database passwords, JWT signing keys, provider keys, dumps or private local configuration are staged. Secret detection does not certify full historical credentials or every possible binary/encoded secret.

Original database preservation is checked using read-only per-table hashes/counts and column metadata across all 89 tables, compared with the earlier integration baseline; 1,317 product records and all existing account/order/payment/inventory records are unchanged. No DML, DDL, restore, reseeding or credential update occurred. All 1,938 private archived images remain in place and in a separately hash-verified private ZIP. Off-device retention and archive distribution rights are not asserted.

## Rollback and next approval

The old working-file rollback helper is now **historical and deliberately refuses the new HEAD**. Do not bypass it, reset the branch, or overwrite later work. Pre-integration and pre-correction bytes remain in the private review evidence. Any rollback requires separate approval and a reviewed corrective/revert commit; blindly reverting image retirements would republish withheld or unrelated photographs. Source rollback never authorizes a database restore.

Review both local commits, their explicit file counts and secret-scan evidence before separately authorizing a push. `main` and remote references remain unchanged. No push, merge, deployment, paid resource, live payment or external provider activation is approved. Private staging/TLS/email/browser/load/monitoring/backup-restore gates and public launch remain unverified or require separate approval. This is not production readiness.

## Historical pre-approval audit

The audit below is retained as dated evidence. Its statements about pending corrections, absence of commits and required local approvals describe the **pre-approval** state and are superseded by the completed status above. Exact raw-byte review hashes are historical working-file targets; the application commit tree is the authoritative canonical Git content.


Review only. Nothing is staged, committed, pushed, merged or deployed. No original database was opened or modified during this review. Original application working files remain byte-identical to the verified integration; only this report and its 12 manifests/path lists were added.

## Decision

The integrated application is build-verified, but **do not stage or publish it as-is**. Two signed JWT literals are already tracked in `backend/requests.http`, and automatic inclusion of 1,938 retired/rights-held photographs would distribute assets whose public reuse is not established. Excluding those archives also exposed a frontend test dependency on private assets; a test-only separation is proposed below. All three proposed corrections exist only in the disposable review copy. Approve the exact corrections, deletion manifest and archive policy before a separate commit operation.

## Original repository baseline and counts

- Branch: `feature/microservices-migration`; HEAD: `525a051e4b7fc6e0a4dcf607fa06dc19f09647d4`.
- Audit entry: **213 modified, 2,036 untracked, 1,909 deleted, 0 staged additions or other staged changes**. Git index/ref unchanged.
- 4,020 existing nonignored files matched the previous integration SHA-256 manifest exactly. No unexpected additions, missing files or content changes. `git diff --check` passed. Windows LF-to-CRLF notices are informational; no line-ending conversion was performed.
- `git diff --stat`: 2,122 tracked paths; 1,622 inserted / 2,476 removed text lines plus binary image retirements. Untracked files are not represented by that diff statistic.
- After creating these 13 review-only files: **213 modified, 2,049 untracked, 1,909 deleted, 0 staged**. Existing 2,036 untracked files are unchanged.
- Recommended future scope, after separately approving three corrections (the test file is already among the 213 modified files): **215 tracked modifications, 111 additions (98 existing + 13 review documents), 1,909 manifest-approved retirements**. Keep all 1,938 archived files outside the Git selection. The resulting export contains 2,095 files, including this report bundle; no archive or database is a deployment seed.

## Why the dirty categories exist

The 213 modifications combine accepted pre-integration work with the reviewed migration: Jakarta/Jackson/Spring updates, service fixes, checkout/refund recovery, frontend behavior, catalog policy, tests, Docker and release documentation. The previous integration changed 154 existing files and added 26 files; overlapping edits were preserved, so these are not 180 additional independent Git changes. All 26 preservation resolutions remain in `INTEGRATION_OVERLAP_REVIEW_26.md`.

All 2,036 untracked entries are classified, not sampled: **1,938 archived photographs + 98 required source/test/configuration/documentation/catalog files**. The 98 consist of 9 security-migration files, 5 deployment files, 21 documents, 53 catalog files/assets, 9 test files and 1 checkout-lock implementation (owner-oriented inventory; test files also appear in their eventual test review group). No eligible untracked logs, compiled outputs, database exports, private configuration, disposable test results or local database files were found. Required database migrations are the seven already tracked SQL scripts; none is dropped or treated as a dump.

Exact path, status, classification and hashes for every eligible change are in [changes.csv](git-commit-review/changes.csv). Every held archive is in [held-archives.csv](git-commit-review/held-archives.csv). Their union accounts for all 2,036 original untracked files. These generated review manifests are deliberate review evidence, not build output.

## All 1,909 deleted entries

Every entry is an intentional retirement of a public image. Git HEAD blob bytes were SHA-256 hashed and compared with the corresponding preserved archive bytes, not merely matched by filename:

| Deleted public directory | Entries |
| --- | ---: |
| `frontend/public/images` | 487 |
| `frontend/public/product-photos` | 33 |
| `frontend/public/products` | 1,389 |
| Total | 1,909 |

1,884 match `retired-assets.json`; the remaining 25 match `superseded-package-assets.json`. **Unmatched deletions: 0. Files requiring restoration based on current evidence: 0.** No file was restored or removed during this review. [deletions.csv](git-commit-review/deletions.csv) lists every path, original hash, archive path, matching manifest and approval requirement.

All 15 currently approved photo mappings resolve to existing, verified photographs. None references a deleted path. Shared resolver/rights checks passed; all 1,938 archived hashes passed. The additional 29 archives are two quality supersessions and 27 later rights-held images. Keep these outside public frontend assets and Docker contexts. The 1,248 pre-existing legacy backend static files remain unchanged; they are generated/historical tracked material, not new build output to stage or automatically remove. Their separate eventual cleanup requires review; Gateway business routes do not fall back to the legacy monolith.

## Archive backup and recovery

All 1,938 original archive files remain in place. A new private `archived-assets-preserved.zip` contains every archive path and was reopened to verify all 1,938 per-file hashes. ZIP SHA-256: `6e132ad4f395e015d502cdef6b5f4309dbf2dd37f048d4967dc2301ec3947cae`. Private audit evidence and proposed safe replacements are under `.local/git-commit-review/` **in the separate integration-acceptance review worktree**, not the original repository, and are not in these proposed commits. Keep an independent owner-controlled copy before approving retirement staging; local ZIP verification is complete, off-device retention is not verified.

Recommended Git policy: exclude the four archived-photo directories with the proposed `.gitignore` changes. Publishing them would be a separate copyright/distribution decision; preserving them locally is not permission to redistribute them. Public repository users can build with the 15 approved photographs. Full historical archive verification requires the private ZIP: verify its SHA, restore only its four relative archive directories into an approved private verification checkout, then run the manifest check. Do not extract them into `frontend/public` or republish rights-held packaging. The existing full 3,994-file pre-integration source backup and integration rollback journal remain available and were not changed.

## Secret and privacy review

Trivy 0.76.1, pinned image `aquasec/trivy@sha256:790fd66d1697395d8693d1acaa1ea702406a20f109b6fc7bac8db623eca6c06c`, scanned the current repository export using built-in secret rules, no suppression file, networking disabled and no severity filter. Result: **FAIL, two MEDIUM JWT-token findings**, both in `backend/requests.http` (lines 1 and 157). They predate this integration. Their decoded expiry claims are August 2026, but signatures and revocation were not tested; expired credentials still should not be versioned. Their values are deliberately absent from this report and public manifests.

The proposed request file replaces both signed tokens with unmistakable placeholders and anonymizes sample contact fields. The proposed `.gitignore` protects nested dependencies/build output, private key/store extensions, local databases/backups and all four held archive directories while retaining tracked SQL migrations and `.env.example` templates. A third proposed file, `frontend/tests/productPhoto.test.mjs`, separates the private archive-byte check from public frontend testing, as described below. **None of these three proposed corrections has been applied to the original.** Before/after hashes and safe replacement bytes are private review evidence. Ignoring a tracked credential cannot remove it from current content or Git history.

A second full scan of the **2,082-file proposed selection**, including both safe replacements and excluding the private archives, reported **0 secret findings**. Generated `node_modules`, `dist` and private `.git` metadata are excluded from this scan; no source/configuration/asset suppression was added. The 13 newly authored review files and all three final proposed corrections are subsequently scanned as a delta before handoff. Together the full scan plus changed-file delta cover the final 2,095-file selection. This is secret detection, not proof that every credential or personal datum is absent: full Git history, private ignored files, encrypted/binary payloads and account/provider validity are outside coverage. Maven/runtime vulnerability scans are separate checks.

An additional text heuristic reviewed 822 UTF-8 files and found 71 credential-like code lines, 91 email-like lines, and 17 absolute-path lines. Credential candidates are environment lookups/references, runtime form fields, test fixtures or scanner fixtures, with the two JWT findings handled above; no database dump or private-key material was identified in the selected files. Product review/audit JSON contains catalog evidence, not a customer database export. Preserve author/license attribution in image credits. Synthetic seeder/test contacts and the pre-existing request examples are not evidence of a real customer export; review their public presentation before publication.

**Manual privacy/portability review before public publication:** 17 absolute-path occurrences in 16 files (already present; values not reproduced):

- `backend/boot.bat`: line(s) 2, 3
- `backend/launch_backend.cmd`: line(s) 2
- `backend/src/main/resources/application.properties`: line(s) 22
- `docs/FINAL_INTEGRATION_STAGING_HANDOFF.md`: line(s) 20
- `docs/INTEGRATION_DOCKER_LAUNCH_PLAN.md`: line(s) 38
- `docs/MIGRATION_INTEGRATION_PLAN.md`: line(s) 40
- `docs/SPRING_MIGRATION_REPORT.md`: line(s) 192
- `tools/deployment/backup-mysql.ps1`: line(s) 10
- `tools/deployment/mysql-snapshot.py`: line(s) 28
- `tools/deployment/test-mysql-init.py`: line(s) 10
- `tools/deployment/test-production-entrypoint.py`: line(s) 5
- `tools/migrations/add_wishlist_preferences.py`: line(s) 33
- `tools/migrations/audit_migration_state.py`: line(s) 26
- `tools/migrations/migrate_databases.py`: line(s) 21
- `tools/migrations/verify_service_references.py`: line(s) 9
- `tools/tests/promote_test_admin.py`: line(s) 14

Do not automatically omit essential scripts or remove required attribution. Review whether to parameterize those paths or explicitly accept them. If these tokens were ever usable with an exposed signing key, investigate that key's history and separately authorize rotation/revocation as needed. No production credentials were changed. No history rewrite is proposed or authorized.

## Exclusions and ignore status

The original ignore rules already exclude `.local`, frontend dependencies/dist, Maven targets, logs, environment secrets, mail credentials and named SQL backups. **22,614 ignored files** were counted by paths only, not copied into the proposed repository: they include private database/backup material, credentials/configuration, logs, dependency trees, compiled classes/JARs, runtime images and test output. Their contents were not secret-scanned because those private files are explicitly excluded from publication. Do not use forced staging or a broad Git add. Root/nested dependency and credential extension coverage should be hardened with the proposed `.gitignore`; no original ignore rule has been changed yet.

New generated build outputs, scanner raw matches, review scripts, dependency caches, SQL backups, local MySQL files, tokens, runtime environment files and all disposable test resources remain under private/ignored locations. They are never in the path lists. The 1,938 archives are held, not deleted. No unrelated generated files have been mixed into application changes.

## Requested eight logical commit groups

Every file belongs to exactly one group; deletion entries are explicit only in group 5. [commit-plan.json](git-commit-review/commit-plan.json) records actions, content hashes and dependencies. The following path lists are exact, not globs, and are **not authorization to stage them**:

| Group | Subject | Paths | Exact selection |
| --- | --- | ---: | --- |
| 1 | Spring Boot and dependency security migration | 18 | [Exact paths](git-commit-review/01.paths) |
| 2 | Microservices and API Gateway fixes | 63 | [Exact paths](git-commit-review/02.paths) |
| 3 | Checkout, payments and refund recovery | 41 | [Exact paths](git-commit-review/03.paths) |
| 4 | Frontend functionality and responsive behavior | 37 | [Exact paths](git-commit-review/04.paths) |
| 5 | Product catalog and image corrections | 1969 | [Exact paths](git-commit-review/05.paths) |
| 6 | Automated tests | 44 | [Exact paths](git-commit-review/06.paths) |
| 7 | Docker, MySQL and deployment configuration | 23 | [Exact paths](git-commit-review/07.paths) |
| 8 | README and documentation | 40 | [Exact paths](git-commit-review/08.paths) |

**Dependency warning:** these are eight review subjects, not eight independently tested commit boundaries. Spring Boot/Jackson changes span framework files, service models/controllers and test annotations (groups 1/2/3/6). Checkout locks and recovery tests must accompany coordinator/refund changes (3/6). Frontend page fixes, photo mappings, approved assets and retirement policy depend on each other (4/5/6). Secure container/entrypoint/MySQL initialization and their guards are coupled (1/6/7). Existing original Gateway edits are included without substituting an older migration snapshot.

**Safer proposed sequence:** one coherent implementation/security/test/configuration/catalog commit using groups 1–7, then one documentation/review commit using group 8. This preserves the fully verified baseline and avoids pretending each framework/file-only slice builds independently. If eight separate commits are required, perform an additional hunk-by-hunk dependency split and test every intermediate snapshot before approval; that split has not been verified. No commit/index operation was used to produce these lists.

## Build and acceptance evidence

PASS: all 10 Java modules packaged; 367 unique Java tests passed, zero failures/skips.

Fresh Java builds used Java 21 from pinned Docker images and the exact exported source files, with a build-stage nonce to force compilation/tests. No service was started. Common is built before owners; legacy is packaged/tested but never run. Build-stage instrumentation does not alter production sources or runtime instructions. The final archive-excluded selection has identical Java/Docker/frontend production build inputs; the only intentional pre-document differences are `.gitignore`, the non-runtime HTTP example and the test-only archive separation. All seven SQL migration scripts and all 1,248 legacy static files remain present.

PASS: clean locked install, 62 frontend tests, lint, i18n and production build in the actual archive-excluded/redacted selection.

| Verification | Result / scope |
| --- | --- |
| Java tests | 367 unique (common 4; Auth 24; Product 54; Order 62; Payment 5; Notification 4; Recommendation 59; legacy 155); Gateway/Eureka package successfully without test classes |
| Frontend | 62 tests, clean locked install, production build and i18n checks |
| Maintenance / guard-harness / MySQL initializer | 17 / 17 / 3 passed from the clean export |
| Total fresh automated tests | 466; plus 7 configuration guards |
| Lint | 0 errors; same 38 warnings, no rule suppression |
| Image checks | 15 approved photographs; 0 deleted-path mapping references; 1,938 archive hashes and licensing/publication-policy checks pass with private archive sidecar |
| Secret scan | Current export: 2 MEDIUM findings; proposed redacted selection: 0; actual original remains unremediated pending approval |
| Prior integrated runtime acceptance | 17 Gateway suites / 23 catalog groups / 13 smart-feature groups passed on this unchanged application baseline; not rerun during this Git-only review |
| Prior vulnerability acceptance | 257 resolved Maven versions across ten modules, 0 OSV findings; nine qualified runtime images, 0 findings. These are retained integration evidence, not a new image scan of fresh packaging outputs |

**Observed clean-selection failure and proposed correction:** the first archive-free frontend run passed 61 tests and failed one with ENOENT reading a private rights-held photograph. The proposed test-only correction retains all 27 resolver-denial checks, missing-public-file checks and mapping-denial checks, adds manifest hash-format/path validation and a stale-image-URL denial assertion, and leaves the existing full archive-byte SHA verification in `tools/image-audit/check-images.mjs` unchanged. No test is skipped or made conditional on file existence. The full 1,938-byte-preservation check still passes against the private sidecar; the public frontend suite can then run without redistributing held images. A first proposed path assertion also exposed the existing high-resolution filename variants and was corrected to use the manifest's exact original basename. The original test file remains untouched until approval.

The first export lint invocation found no files because the parent private directory is ignored. An explicit-path retry was insufficient evidence of file coverage, so a separate empty local Git boundary was initialized **inside the disposable export only**, with no staging or commits. The unchanged normal `npm run lint` then inspected the source and reproduced all 38 warnings. The final selected export is independently tested using the same valid boundary. This was a test-harness correction, not a disabled check.

No database-backed Gateway/stateful suite was run against the original or a new database in this audit. Retained acceptance evidence includes checkout concurrency, cancellation idempotency, refund retry/restart recovery, owner routing, Eureka registration and authentication. No production-readiness conclusion follows solely from this commit review.

## Preservation and remaining risks

- Original working source matches all 4,020 integration hashes; all 26 overlap resolutions remain intact. Approved image and photo metadata fixes have not been undone.
- No database connection or SQL command was issued in this task. The previous read-only before/after/final audit verified all 89 tables and data hashes unchanged, including 1,317 products, stock/prices, accounts, orders and payments. No original customer/product/order/payment data was copied to a public report.
- All 1,938 archived assets and 1,248 legacy static files remain on disk; verified private backups exist. No new source deletion, automatic restoration or permanent deletion occurred.
- Outstanding: original two JWT literals; personal-path/public-history review; copyright/distribution decision for archives; independent backup retention; 38 existing lint warnings; actual staging/TLS/provider-email/browser/load/monitoring validation described by the separate staging handoff. Demo online payments remain disabled in the qualified release configuration.
- Source code and archive hashes are preserved; a future commit cannot version the live database. Data migration/backups remain separate owner-approved operations.

## Exact approval required next

1. Approve applying only the proposed `.gitignore`, redacted/anonymized `backend/requests.http` and test-only `frontend/tests/productPhoto.test.mjs` replacements after their original hashes are rechecked. All production application code stays at the verified integration snapshot.
2. Approve excluding all 1,938 archived assets from Git while retaining their verified private ZIP and an independent backup. Any later archive publication requires separate rights review.
3. Explicitly approve staging the **1,909 retirements in deletions.csv**, with no additional deletion or restoration. Approving application source alone must not imply approval of all deletions.
4. Resolve/accept the 16-file personal-path and existing-history privacy review before public publication. Do not expose raw secret scan output or rewrite history automatically.
5. Approve the final exact group lists and the recommended two-commit sequence (or request a separately validated eight-commit split). Recheck HEAD, source hashes, staging state, final selected secret scan and build evidence before any future explicit-path staging. Never stage by broad directory or forced archive inclusion.

**STOPPED before staging.** No commit, push, merge, deployment, database mutation, cloud purchase or external service activation is authorized by this review. Push and deployment would each require separate approval even after commits are authorized.
