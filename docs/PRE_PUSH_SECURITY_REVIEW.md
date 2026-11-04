## 3 November 2026 final publication candidate

See [the concrete final report](SHOPEASE_FINAL_COMPLETION.md) for the 470-test candidate, final 17/23/13 results, exact quarantined-image scope and clean private publication alternative. The original branch is **NOT SAFE TO PUSH as-is**; current OS-feed freshness and provider approval/verification remain open. No history rewrite, push or deployment is performed. Earlier dated sections are historical evidence, not the current permission state.

# Pre-push security and image-rights review — 1 November 2026

## Final decision: NOT SAFE TO PUSH

### 2 November 2026 — approved local MySQL rotation verified

This dated follow-up supersedes the historical **active local MySQL password** finding below. The owner explicitly approved this local rotation only. The earlier audit statements and approval gates remain historical evidence; the local database rotation gate is now completed. **NOT SAFE TO PUSH** remains the publication decision because image rights/retention decisions and hosted credential verification are still outstanding. No publication work was started.

- Rotated the sole native `root@localhost` account to a cryptographically generated replacement. The exposed password was **not** retained as a secondary password. New TLS logins pass and the old password returns MySQL 1045 on both `127.0.0.1` and `localhost`, including the final recheck. No password, key or complete token was printed.
- Updated exactly two ignored `.local/application.properties` files: the original project and the saved supported-Spring migration worktree. The six native services and legacy backend consume that shared local datasource setting when launched with it. Their JWT settings and all other bytes were preserved. No original Java service or container was running initially, no other database client was connected, and no original service was started, stopped or restarted. No matching persistent user/machine database environment override was found. Credential-file read access is restricted to the current Windows user and SYSTEM. A manually configured database GUI or external client not represented in these files must use the new credential if it reconnects; no unrelated client/store was changed.
- Created a Windows-user-bound **DPAPI-encrypted** seven-schema backup with no plaintext SQL backup on disk, and verified its checksum and decryption. Restored it into a fresh, separate MySQL 8.4 container: all **89 tables**, sorted-row SHA-256 hashes, column definitions and foreign-key definitions matched the original. The native server stayed separate on 3306. The encrypted backup and encrypted new-credential recovery copy are retained privately under `.local/credential-rotation-20261102/` in the integration-acceptance worktree. Recovery requires this Windows user's DPAPI profile; do not publish these files or roll back to the exposed password.
- After rotation and after acceptance, all **89 original application tables** still matched their before-rotation row hashes, columns and foreign keys; all **1,317 original products**, customers, staff accounts, orders, payment records, stock and prices were preserved. Only the intended MySQL system-account password changed. All **1,938 archived image hashes** and all **1,185 legacy image-copy hashes** still matched. No original business rows, source files or images were changed/untracked/deleted.
- The application's **Connector/J 9.7.0** successfully reconnected with the replacement credential using TLS and read-only transactions to all **seven original schemas and 89 tables**. Eleven native cross-service relationship checks passed with zero orphans. Original live application pools were not tested because they were not running; these native JDBC checks and the shared configuration update verify their credential path without starting write-capable applications against preserved data.
- On the independently restored clone only, all eight Java 21 application containers became healthy; Eureka registered Gateway and six owners. All **17 stateful Gateway acceptance suites passed**, covering authentication, authorization, products, cart, checkout concurrency/recovery, orders, cancellation, refund/inventory consistency, payments, notifications and recommendations. Release-mode checks confirmed CARD/UPI demo online checkout disabled and safe provider-free OTP lockout/replay/throttle behavior. External delivery keys were empty; no real message or payment was sent. Eleven clone relationship checks also passed.
- No pre-existing local Java/container runtime needed JWT rotation. Both identified operational JWT settings differ from the exposed historical signing key. All **122 local container configurations**, including stopped containers, were inspected in memory: zero exposed signing-key matches and zero exposed old database-password matches in the inspected credential fields. The temporary running Auth configuration used a distinct fresh key. This is configuration/functional evidence, not arbitrary process-memory or hidden-secret attestation. **Hosted MySQL and JWT configurations remain unverified**: separately inspect the actual provider secret stores; rotate any exposed match and invalidate affected sessions only with separate hosted approval. No hosted credential or JWT key was rotated here.
- An initial isolated restore attempt failed because its generated test passwords used URL-safe rather than the initializer's required standard Base64 alphabet. It was corrected in private test setup and rerun in a new fresh container; the original database/credential had not yet been changed. A final ACL-reader compatibility error was corrected in the verification helper. Neither failure was bypassed or suppressed; the final backup, rotation, permissions and acceptance checks passed. Failed/finished test resources are retained privately; only this task's running verification containers are stopped afterward, with no volume deletion.
- Both existing commits and all Git refs/staging remain unchanged. No history rewrite, image cleanup, commit, push, merge, deployment, hosted rotation or external service activation is authorized or performed. Existing source/build/security migration work was not repeated. Remaining publication gates are the image/rights/history-retention decisions, hosted-secret attestation, and separately approved commits/push.

The sections below describe the preceding pre-push audit **before this approved rotation**; references to a still-active exposed local password or pending local-rotation approval are historical and superseded by this result.


The current committed tree scans clean, but independently confirmed credential and image-publication concerns remain. No push, merge, history rewrite, credential rotation, database write, image untracking/deletion or deployment was performed. The two local commits remain `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc` (application) and `88159682bb7b11a3312c423fea5d6b590f1679bf` (documentation).

This is an audit and bounded hygiene change, not a production-readiness declaration. The private evidence folder is `.local/pre-push-review/` in the separate integration-acceptance worktree. It contains sensitive history/backups and must never be published.


### Final read-only reconfirmation and exact remaining actions

This pass preserves both existing commit SHAs. Original local refs and GitHub's advertised refs were rechecked; the public feature branch remains at `d8f98e2ddf6afa9309e8802a25dd71d9b945b9a7`, with five unpublished local commits. The completed development/build work was not repeated: its exact source and history inputs were verified unchanged, while the revised report is separately secret-scanned.

**Credentials:** T01 (ADMIN) and T02 (CUSTOMER) are expired HS384 signed credentials, not demonstrated dummy strings. Their signatures still verify against the exposed historical key and their subjects still match enabled local accounts. Signature validity does not attest which original server minted them; a published key also allows forgery. The inspected local JWT setting is different, but no currently running or hosted signing key was attested. A fresh read-only database login reconfirmed that the configured local MySQL credential is active and matches five public historical versions. No values were printed and no credential/account was changed.

**Image decision:** retain the 15 currently approved public photographs and attribution. None of the 1,185 requested legacy copies is required by the migrated frontend or approved resolver. None is currently cleared for continued public retention by this review: 82 have official source-license declarations but unfinished stored-copy/other-rights checks; 553 have historical claims only; 550 have no recorded source/license. This is an evidence/retention decision, not an assertion that all 1,185 are unlawfully licensed. Recommend index-only removal after approval, preserving private bytes. The old embedded frontend references 671 of them, so accepting retirement of those legacy image URLs is a prerequisite. The separate 58 other legacy image versions remain further-review items; no automatic extra deletion or untracking is permitted. All original 1,938 archive hashes still match.

**New commits versus history:** ordinary new commits can remove files from the new tip and record hygiene/documentation without changing the existing two commits. They cannot remove those files, tokens or keys from their ancestors or from other public refs. Keeping both existing commit SHAs also keeps their parent history; it is impossible to purge that ancestry while preserving those SHAs. Credential rotation/attestation can resolve the access risk without automatically requiring a rewrite. If the owner requires eliminating reachable historical image/secret copies, that requires a separately approved all-ref rewrite (changed SHAs) or a separately approved clean publication repository. Neither can undo previous downloads or erase the old public repository automatically. No rewrite is authorized or necessary to execute during this read-only request.

Complete these gates in order before a GitHub push:

1. **Approve and perform controlled rotation of the exposed active local database credential.** Update only the ignored clients/secret settings, verify reconnects and preserve all customer/product/order/payment data. Do not roll back to the exposed password. Inventory actual hosted database/signing keys; rotate every exposed match and invalidate affected sessions. The distinct inspected local JWT setting alone is not evidence that all deployments are safe.
2. **Approve an image retention policy and exact current-tree cleanup.** Either complete asset binding, attribution and consent/other-rights evidence for each retained legacy photo, or approve the 1,185-path index-only removal and retirement of the dependent old UI image URLs. Decide the separate 58-version scope explicitly. Preserve all ZIPs and archive hashes; do not remove the 15 approved storefront photographs or alter product records.
3. **Choose the historical publication standard.** For accepted incremental cleanup, acknowledge that 1,909 archived byte copies and the credential history are already public. If that retention is unacceptable, separately approve the exact historical path/blob/ref plan or a new clean publication repository. Do not silently rewrite main/tags, change repository visibility, install rewriting software, or force-push.
4. **Separately approve any cleanup/report commits**, then inspect the exact resulting branch and all five currently unpublished commits. Re-run checks affected by the actual approved changes and rescan the exact proposed current/history publication scope. Existing proposal results are evidence, not permission to bypass those gates.
5. **Give separate push authorization only after these gates pass.** Current decision remains **NOT SAFE TO PUSH**. No merge, deployment, credential rotation, history rewrite, archive deletion, untracking or commit is performed by this final review.

For a later approved local image cleanup, the exact reversible sequence is:

```text
NOT EXECUTED — requires separate approval and a fresh manifest/hash check.
Required starting HEAD: 88159682bb7b11a3312c423fea5d6b590f1679bf
Required staging: empty; reject unexpected working edits or a changed HEAD.
Verify the 1,185 paths and file hashes against legacy-image-actions.csv.
Verify private legacy ZIP SHA-256:
a24af4f12fcdb8cbe38260528c77a250e93b546e68f8d633a1bb6d9393a09c41
Retain a private HEAD/index snapshot before any approved staging.

From the original repository, using the private review folder's exact NUL list:
git rm --cached --pathspec-from-file="<private-review>/untrack-legacy-paths.z" --pathspec-file-nul

Before any cleanup commit, restore only those index entries if rollback is approved:
git restore --staged --source=88159682bb7b11a3312c423fea5d6b590f1679bf --pathspec-from-file="<private-review>/untrack-legacy-paths.z" --pathspec-file-nul
```

These index-only commands leave physical image files and archives untouched. Reject a stale HEAD or changed hash rather than forcing either command. Once a cleanup commit exists, rollback requires a reviewed corrective commit; do not automatically republish withheld images. The conditional history plan below has verified bundles, exact path inventories and seven scoped blob replacements; it has not run. Its old-key replacement intentionally revokes the historical default, and no globally applied weak-password substitution is allowed. The original repository and bundles provide a private recovery path without resetting or discarding this working tree.

### Detailed evidence retained from the completed audit

## 1. Historical credentials and current accounts

Both reviewed JWTs are present in 82 commits in the combined local/public audit graph and 77 publicly reachable commits. Their HS384 signatures verify offline against the **same exposed historical signing key**. They are not safely dismissible as arbitrary dummy strings: each has a subject matching an enabled local account with the corresponding role in both Auth and the preserved legacy schema. Their original issuing runtime cannot be attested; treat them as exposed, expired development/application credentials, not proof of cloud-account compromise. No legacy token was sent to an API or logged in full.

| Token ID | Role claim | Expiry (explicit UTC) | Public containing commits |
| --- | --- | --- | ---: |
| T01 | ADMIN | 2026-08-29T17:41:05+00:00 | 77 |
| T02 | CUSTOMER | 2026-08-28T07:09:03+00:00 | 77 |

Exact non-secret commit/path inventories: [tokens](pre-push-review/token-commits.csv) and [signing-key occurrences](pre-push-review/signing-key-commits.csv). There are 45 key-containing commit/path occurrences. The public `good-2026-10-04` tag still points to a tree containing that key; current public branch tips have removed that exact key blob, but their ancestry retains it. Current local content contains safe token placeholders and requires configured signing keys. Current JWT validation also checks expiry, enabled-account state and a credential fingerprint. These protections do not justify continued use of an exposed signing key.

**Additional confirmed incident:** the credential currently used to connect to the original local MySQL instance matches literal settings in five already-public historical configuration blobs (54 commit/path occurrences). This is active local credential exposure, independent of the expired tokens and independent of a zero Trivy result. Its value and lookup manifest are kept in private incident evidence, not reproduced here. Network reachability and whether a hosted database uses the same credential were not established; do not infer internet accessibility or cloud compromise.

### Rotation decision

- **Required owner-approved remediation:** rotate the exposed active local database credential through a controlled maintenance procedure, update only the ignored connection configurations/secret store, and verify authorized clients reconnect. Do not change customer/product/order/payment records. Do not revert to the exposed password as a rollback.
- The one explicit local JWT setting inspected differs from the exposed historical key. This alone does not require rotating that distinct setting, but the currently running auth process and hosted environments were not attested. Inventory all actual deployments; any use or reuse of the exposed key requires owner-approved rotation and session invalidation. Hosted credential settings were not inspected, and no credentials were changed.
- Enabled accounts were identified with a read-only query; no account was disabled or password changed. Expiry of these two bearer tokens does not revoke a leaked signing key or the live local database credential.

[GitHub's sensitive-data guidance](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) prioritizes revocation/rotation; a history rewrite may be unnecessary once access is invalidated. Rewrites change SHAs and require coordination, and cannot recall existing clones/caches. Therefore do not automatically rewrite history solely because these expired tokens exist. Credential remediation comes first.

## 2. All 1,185 requested legacy image copies

Every path is listed in [legacy-image-actions.csv](pre-push-review/legacy-image-actions.csv), with SHA-256, Git blob, byte-identical archive mapping, source/license claims, attribution metadata, usage evidence, privacy flags and proposed action. All 1,185 match the original retired-assets archive; no original archived byte was changed. None matches a currently approved product-photo URL or content hash. The current frontend's 74 reachable modules contain no exact reference to these legacy URLs; shared resolver/tests use the 15 reviewed `/catalog-verified/` photographs.

| Evidence category | Files | Interpretation |
| --- | ---: | --- |
| Official Commons source-file license metadata retrieved | 82 | CC/CC0/public-domain declarations, creators and required credit/license links recorded; source-page evidence does not by itself bind the exact stored derivative or clear all other rights. |
| Historical source/attribution/license claim only | 553 | Current source confirmation and stored-copy binding remain outstanding. |
| No historical source/license record | 550 | Unknown provenance; many are label placeholders or unrelated legacy imports. No reuse permission inferred. |
| Fully cleared stored legacy copies approved for retention/public use | 0 | None is needed by the current approved storefront; do not manufacture a clearance decision to retain obsolete assets. |

All 82 Commons source lookups were completed (a batched retry resolved the initial per-file request failures). Other historical claims span Flickr, StockSnap, Rawpixel, iNaturalist and WordPress. Historical claimed license text is not independently verified permission. Creator/attribution fields from the official Commons metadata are included; no missing attribution was invented. A CC source license allowing commercial copying is distinct from model/privacy, trademark or underlying artwork clearance. [Commons reuse guidance](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia) and the [Creative Commons FAQ](https://creativecommons.org/faq/) explain these separate requirements. Where attribution/share-alike applies, it remains necessary even when a file is obsolete in the catalog.

### Privacy triage

All 1,185 images were inspected as private contact-sheet thumbnails. **173 files** have potential person/model, document/record, private-interior or sensitive-source-context concerns; **32** include possible children. No subject identity was inferred. No GPS EXIF was detected. This is risk triage, not consent clearance, a full-resolution personal-data/OCR review, or evidence that these are ShopEase customer images. Exact flags are in the image manifest; thumbnail sheets are private and are not published in this report.

### Usage and proposed image actions

1. Keep all 15 approved current storefront photos, their attribution, current mappings and all product records unchanged.
2. **Propose untracking the exact 1,185 legacy paths only after owner approval**, while retaining physical copies and the private archive. A verified private ZIP of those exact legacy paths has SHA-256 `a24af4f12fcdb8cbe38260528c77a250e93b546e68f8d633a1bb6d9393a09c41`. The plan uses index-only removal and exact NUL-separated paths; no broad deletion command is permitted.
3. The migrated frontend passed all 62 tests and production build in a disposable 910-file candidate omitting those copies; affected Gateway/legacy Java packaging passed too. This proves the current storefront/build boundary, not every legacy UI path. The old embedded bundle still literally references 671 of these files. A clean legacy standalone UI would lose that imagery after untracking. Owner acceptance of retiring those legacy image URLs, or a separate private asset-delivery solution, is required before applying the plan.
4. **58 additional legacy image versions** do not byte-match the 1,938-file archive. They were separately inventoried and privately backed up, not silently included in the 1,185-file action. Their exact paths are in [additional-legacy-assets.csv](pre-push-review/additional-legacy-assets.csv). None matches an active approved photo hash. Rights/binding and the wider legacy-image retirement scope require review. The other five legacy entrypoint/CSS/JS/SVG files remain preserved.

No product, inventory, price, order or account field was altered. No original image was actually untracked, removed from disk, re-encoded or re-assigned.

## 3. What is public and what a normal push would add

The GitHub connector confirms `johnikamai/ecommerce_store` is **public**. Read-only advertised refs and an isolated audit mirror verify the current feature tip is `d8f98e2ddf6afa9309e8802a25dd71d9b945b9a7`. Main is `0370f7bf58a7cb20bf425c60299ded91e3de86f4`; merge/gpt-zip is `358a89c9f6352761597275793fe734720f64ae5c`; tag good-2026-10-04 is `42d1f45d8733f59bf579da7b1cdb962a306a2af7`. Original local refs were not fetched/updated; the newer public main objects were read only into the private mirror.

There are **five**, not just two, unpublished feature commits; the branch is not behind its advertised target:

- `16d9dce5561410be9810075cd2b82ae72297d92b` — Fix catalogue lifecycle and ground smart shopping explanations
- `8876bb145afec6dc9501f9c1e6557abaecf8440d` — Repair product imagery and polish responsive shopping workflows
- `525a051e4b7fc6e0a4dcf607fa06dc19f09647d4` — Document final acceptance and prepare guarded deployment verification
- `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc` — feat: complete ShopEase microservices integration and release fixes
- `88159682bb7b11a3312c423fea5d6b590f1679bf` — docs: finalize ShopEase architecture and release documentation

[Exact proposed push commits](pre-push-review/push-commits.csv). A normal push of the current committed branch would make 629 additional Git objects reachable through the target. It would not publish the uncommitted review/hygiene changes from this task. No new copy of either old token, the old signing key, the known exposed database credential, or the archived-image bytes was identified as newly exposed by that push; those known exposures already exist publicly. This does **not** make a push approved or make all added material independently privacy-certified.

All 1,185 matching legacy copies already exist at the current public feature tip. Across the entire private archive, **1,909 image byte sequences are already publicly reachable in Git history**; the remaining 29 archive files are not reachable through the current local HEAD. Normal push introduces zero additional archived-image byte exposures. The 1,938 archive-directory paths remain ignored and private on disk, but earlier descriptions of all their *contents* as confidential were too broad: moving them to an ignored folder did not undo publication.

No current tracked `target/` outputs or real environment/backup/dump files were found. Historical sensitive-name hits were `.env.example` templates, not evidence of a database dump. One existing public blob is 1,272,561 bytes; no larger blob was found in the reachable audit graph. Old compiled artifacts and machine-path metadata exist in public history, not newly exposed objects. Two unused tracked photo-fetch caches and the preserved legacy compiled bundle are inherited generated material; do not silently drop provenance or legacy functionality while cleaning them up. No actual native customer/order/payment database export was added to this review. Text scans cannot certify hidden image text or arbitrary binary/encoded content.

## 4. Safe local corrections versus restricted actions

Safe local work is limited to this report/manifests, publication-blocking notices in README and the completed Git review, and three `.gitignore` rules preventing new unreviewed imports into the legacy images/product-photos/products directories. **Ignore rules do not untrack existing files or purge history.** Current application source, Gateway routes, all 1,317 database product records and all archives remain unchanged. No new commit is created by this task; the previous authorization created the two recorded commits only.

Restricted/pending actions: rotating live credentials; untracking or committing the legacy-image cleanup; discarding or rewriting old commits; changing any remote ref/tag or repository visibility; creating a clean publication repository; installing the absent history-rewrite tool; pushing; and deployment. None has been performed.

## 5. Exact conditional history-cleanup inputs and rollback

If the owner requires removing the known exposed material from reachable repository history, a rewrite or separately approved clean publication repository is needed; a new deletion commit is insufficient. Source backups remain private:

| Backup | SHA-256 | Scope |
| --- | --- | --- |
| `all-local-refs-before-review.bundle` | `16bf68edcd7491e2bd7d3369f9a1acee5640880ecb7b0c1d5f3b859d52e5ca15` | All original local refs before review; verified. |
| `public-and-local-refs-before-review.bundle` | `abefbd0ef1ea92efae70fba55a4b9ad4b9b3299eba38df2ff8b9dbfd11b07744` | Also includes every currently advertised public branch/tag; verified. |
| `legacy-copies-before-untracking.zip` | `a24af4f12fcdb8cbe38260528c77a250e93b546e68f8d633a1bb6d9393a09c41` | 1,185 exact current legacy paths; every contained hash verified. |
| `additional-legacy-variants-private.zip` | `0ffa3a999d6263015f7f833cd7b2ef1bbc4e390633abd7b3756db79710f2b61a` | 58 additional raw legacy versions; all hashes verified. |

The original verified 1,938-file archive ZIP and original integration/source backups remain retained. The conditional inputs identify **3,094 historical image paths**, **67 historical generated-build paths**, and **seven checksum-pinned credential-bearing blob replacements**. [Image aliases](pre-push-review/history-image-paths.csv) and [generated paths](pre-push-review/historical-build-paths.csv) contain exact non-secret names. Credential replacement bytes/callback and database-incident commit locators stay private. Replacement preparation was tested against the known originals and affects zero current HEAD source blobs. No callback or history-rewrite command ran. The 58 extra variants are a separate scope decision, not covered by the 3,094-path historical image plan.

Procedure requiring separate approval:

1. Rotate/attest exposed credentials first; freeze publication, preserve these bundles and archive checksums, and agree on exact refs and image scope. No remote or data mutation is needed for this review.
2. Prefer an isolated fresh clone for any preview. Do not run rewriting against the original worktree or the backup mirror; never publish the backup mirror/private audit refs. The candidate byte maps only replace the two token literals, revoke the old hardcoded key, and replace five specific database-password fields with an environment lookup. Never globally replace a weak/common password string throughout unrelated source.
3. `git-filter-repo` is not installed. Installing an approved version (the sensitive-data-removal mode requires at least 2.47) and executing it need approval. The reviewed plan combines exact `literal:` path entries with the checksum-checked blob callback; consult the [official tool documentation](https://github.com/newren/git-filter-repo/blob/main/Documentation/git-filter-repo.txt). No broad file glob, forced fresh-clone bypass, or unreviewed callback is authorized.
4. Inspect commit/ref maps and compare the sanitized current tree; re-run current/history scans, archive checks, affected tests and release acceptance before considering publication. Existing source has not been modified by preparing these candidates. A history rewrite changes descendant SHAs, including the two recent commits; old historical builds/auth behavior may intentionally fail closed after revoked defaults are removed.
5. Any published rewrite must explicitly cover the feature branch, main, merge/gpt-zip and good-2026-10-04 tag if the goal is purging all their reachable copies. This is a **separate approval**, especially for main/tag changes. Coordinate collaborators/host caches as applicable. No force push or visibility change is authorized now, and existing clones cannot be made secret retroactively.
6. Local rollback is to retain the original repository and restore analysis into a new private clone from a verified bundle, without resetting/discarding original work. Before an index-only untrack, save the index/HEAD and verify every original file/backup hash. Before committing, its rollback can restore only the selected index paths from that recorded HEAD; physical bytes are retained. After a cleanup commit or published rewrite, rollback needs a reviewed corrective change and must not automatically republish withheld images or exposed credentials. Rotated secrets must stay rotated.

If retrospective cleanup is not required after credential remediation and rights decisions, an incremental cleanup avoids history rewriting. If a clean publication history is the goal, an owner-approved new repository seeded from a fully reviewed sanitized snapshot avoids rewriting the old repository, but does not erase that old public copy. Repository creation/visibility and any first push still need approval. Neither alternative is executed here.

## 6. Verification and limitations

| Check | Result |
| --- | --- |
| Current committed tree secret scan | 2,095 files, 0 Trivy findings; independently verified current token placeholders. |
| Historical source secret scan | 1,626 unique UTF-8 blobs, two JWT findings; known key and active local credential exposures independently confirmed, not hidden by a clean current scan. |
| Derived binary/history scan | 36 historical class/JAR-backup/PPTX containers inspected statically; 142 readable entries scanned, 0 additional scanner findings; no code executed. PPTX XML only, no screenshot OCR. |
| Original archive integrity | All 1,938 manifest hashes rechecked; no archive modified. |
| Image-removal candidate frontend | Clean locked install, 62 tests passed, production build passed; lint 0 errors/38 existing warnings. |
| Image-removal candidate Java | Java 21 Gateway packaged with common's four tests; preserved legacy backend packaged with 155 tests; all passed. No original service or database was used for these H2/build tests. |
| Full prior integration | 466 tests, seven guards, all ten modules, 17/23/13 runtime groups and previous dependency/image scans remain historical evidence for unchanged code, not re-run in full unnecessarily. |
| Live cloud credentials, provider staging, public privacy/rights clearance | Not verified or approved. |

No native database DML/DDL was issued. The security account lookup was read-only; final preservation evidence compares all 89 table hashes/counts with the prior verified baseline. The public review does not contain tokens, signing-key values, database passwords, native customer rows, private backups or image thumbnails. Zero scanner findings are not a warranty that all historical secrets, privacy rights, or binary/encoded material are cleared.

## 7. Approval decisions before publication

- Approve a controlled rotation of the confirmed exposed active local database credential; verify all live hosted signing/database keys and rotate any exposed matches. Do not reuse or print compromised values.
- Decide whether to retire the old embedded frontend image URLs, then approve the exact 1,185-file index-only removal manifest. Resolve or separately include the 58 extra versions and preserve all their backups. The current migrated storefront is independently preserved; the old UI image dependency is explicitly disclosed.
- Decide the rights/privacy standard for material already public: evidence/consent and accepted incremental cleanup, or separately reviewed all-ref history removal/new clean publication. Do not imply that ignoring files restores historical confidentiality.
- Review/approve a future commit for the small hygiene/report changes and any subsequently approved cleanup. Recheck both local and remote tips at that time; the proposed normal push currently contains five unpublished commits.
- Only after those gates are resolved, separately authorize a push. No merging, force push, visibility change, staging/production deployment, real payment, external messaging or paid resource is approved by this audit.

**Stopped before all restricted actions. The current branch is not cleared for publication.**
