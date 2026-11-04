## Prepared Render deployment and security correction - 4 November 2026

This local proposal keeps UID **10001** non-root and changes the eight Java runtimes (plus the root Gateway alias) to primary GID **1000**, as documented for Render runtime secret files. The original identity could not read a harmless root:1000/0440 fixture; the corrected identities can, with unchanged application-JAR hashes and application-directory access.

The optional public MySQL CA import uses the Render secret filename `mysql_ca.pem` (BuildKit ID `mysql_ca_pem`) and public build argument `MYSQL_CA_SHA256`, which must equal the approved PEM-file SHA-256. A missing or incorrect checksum fails when the CA file is present. The import adds to existing JRE trust roots, preserving Brevo HTTPS trust. `changeit` is the standard public-certificate truststore access password, not a database/API credential. Local fixture tests reject invalid checksums and preserve all existing roots; actual provider CA/hostname/TLS tests remain external gates. Without an optional CA file, local builds retain their existing behavior. No real provider certificate or key is included.

The manual-only GitHub Actions security workflow additionally prepares all nine image builds, official OS/Java database refresh, explicit freshness checks and complete image scans. Stale data, vulnerabilities or scanner errors fail the job; no severity/unfixed filters or suppression are used. The two jobs are capped at 75 hosted runner-minutes total. No workflow has been dispatched, no images are published, and no deployment step exists. Quota/spend and dispatch require approval.

This proposal has **13 modified paths**, still **866 source files**. `FILE_MANIFEST.csv` describes the proposal; the historical `SOURCE_CHANGES.csv` remains the initial root-snapshot review. The published commit is unchanged pending correction commit/push approval. The earlier report below is retained verbatim as dated evidence. Provider TLS, protected access, approved email, role/browser, load, backup restoration and rollback still require staging. Demo online payments stay disabled.

# ShopEase final completion and launch handoff — 4 November 2026

## Decision

**Original branch: NOT SAFE TO PUSH as-is. Staging deployment: NOT APPROVED / provider checks incomplete. Public production: NOT READY.** A concrete asset-free publication candidate is implemented and locally verified; this is not another image-recovery cycle. No commit, push, merge, history rewrite, provider resource creation, deployment, real message, real payment or original business-data write was performed.

The two approved original commits remain `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc` and `88159682bb7b11a3312c423fea5d6b590f1679bf`. Original `feature/microservices-migration`, `main` and existing work are preserved. Safe source/test/packaging corrections are supplied as reversible working-file changes; the exact original index is not changed. The clean publication snapshot is a separate disposable repository with an **unborn** `codex/clean-publication-20261103` branch: no new commit SHA exists yet. The private, checksum-pinned file manifest/tree is the approval authority, not an invented future commit SHA.

## Completed local work and scope

The handoff was finalized on **4 November 2026**; the dated regression and feed evidence below was collected during 3–4 November. Advertised hosting prices remain the explicitly dated 3 November check.

| Issue | Classification | Confirmed outcome |
| --- | --- | --- |
| Local exposed MySQL credential | Completed | Replacement still authenticates over TLS; old value returns 1045. Ignored local settings retain the approved rotation. No further rotation or original account/session change. |
| Historical JWT/key investigation | Completed | Two expired signed credentials and the historical key remain exposed in the old public history. Local settings differ. A fresh valid fixture's claims/fingerprint re-signed with the exposed key are rejected through Gateway with 401; current-key token succeeds. Original Auth was not running, and hosted settings are not attested. |
| Favicon branding | Completed | Replaced the leftover Vite mark with the existing ShopEase S brand treatment as a small native SVG; old bytes retained privately. Product photos and layout logic unchanged. |
| Legacy build dependency | Completed | Nine root/module Dockerfiles no longer copy retired static assets; Product's extra legacy resource packaging removed. Production Docker context excludes the retired static directory. No API architecture or business behavior replaced. |
| Windows/Linux script portability | Completed | Git blobs were LF, but the Windows archive/export path produced CRLF, causing Linux `exec /app/start-java.sh: no such file or directory`. Candidate scripts normalized; `.gitattributes` pins shell scripts/Dockerfiles to LF. Corrected runtime layers were rebuilt using the already-passed Java test layers; eight services then became healthy. Earlier Linux LF qualification is not invalidated. |
| Discovery startup 503 | Completed | Recommendation logged `No servers available for service: auth-service` during initial cache propagation. An authenticated cross-service startup gate waits only on 503; 401, wrong owner and deadline remain failures. Four new guard tests pass. Feature assertions remain intact. Keep hosted ingress closed until dependent routes, not just Eureka UP, are ready. |
| Product test's legacy-directory dependency | Completed | Retired-URL denial uses the preserved retirement manifest instead of requiring unapproved image files. Gateway must still return 404/non-image. No test disabled. |
| Private catalog verification inputs | Completed | Catalog verifier accepts explicit read-only baseline/archive roots and guarded loopback frontend URL. All archive/preservation checks still run; private images and baseline data are not copied into publication. |
| Docker engine startup | Completed | Inaccessible zero-byte socket-only directory preserved under a new name, failed Docker application restarted. No socket/data/volume/credential/settings deletion; engine 29.9.2 recovered. |
| Legacy publication cleanup | Awaiting approval | Exact 1,185-path index-only probe succeeded in a disposable clone, with every physical byte retained. Separate 58-photo and five-entrypoint exclusions are proposed, not silently added to that original-index scope. |
| Clean publication and original-history disposition | Awaiting approval | Verified snapshot and exact manifests prepared. No root commit/new remote created. Old public copies are still accessible. |
| Hosted database/JWT/Brevo settings | Requires external account access | No authorized provider secret-store access is available. Attest actual deployed keys; separately approve rotation of any exposed match. Do not share secret values in chat. |
| Current OS vulnerability feed | Awaiting approval | Native and container downloads from official GCR/GHCR/ECR sources timed out; one host transfer remained incomplete. Obtain a fresh official database through a working network or approved verified air-gap transfer, then rescan. Cached zero findings are not current all-vulnerability clearance. |
| Provider TLS, protected stage, real-role browser/email/load/backup tests | Requires external account access | Runnable checks and ordered runbook prepared; actual hosted execution has not occurred. |
| 38 lint warnings / basic LoadBalancer-cache warning | Deferred enhancement | Zero lint errors; no new frontend behavior changed or warnings suppressed. Caffeine is not silently added as a new dependency. |
| Real online payment, external AI, multi-replica Order | Deferred enhancement | CARD/UPI remain disabled. Assistant/gifts/Q&A use declared rules; visual search is pixel similarity. Order remains single instance with controlled non-overlapping mutation rollout. |

No unresolved application-code regression was found after the targeted fixes. That is bounded local evidence, not provider/public-launch certification.

## Images and data

**1,317 original product records: 15 visible, 1,302 hidden; newly restored: 0.** The existing 15 exact-product photographs, source/creator/license/change records and public credits remain unchanged; all returned HTTP image content with matching bytes and production asset hashes. All 27 unresolved package-artwork uses remain withheld. The earlier 442 identity/photo candidates remain held; no new rights or identities were invented.

[Exact proposed exclusions](publication/PROPOSED_ASSET_EXCLUSIONS.csv):

- **1,185** legacy copies: exact archive/hash binding rechecked; not used by the migrated frontend. The separate original-index probe staged exactly these deletions and preserved all physical copies. No original-index removal occurred.
- **58** additional versions: separately hash/metadata checked and visually triaged; none has established exact-product/commercial clearance. Examples include unrelated cars, flowers, halls and portraits under accessory filenames; type resemblance is not permission. Twenty-eight possible person/model flags and three possible-child flags are triage, not identity or consent determinations. All are withheld only in the proposed snapshot, with private copies/backups retained.
- **Five** retired standalone frontend HTML/CSS/JS/SVG files: the embedded bundle referenced **671** obsolete image URLs. Candidate retires that unsupported standalone UI; React/Vercel is the storefront. Legacy API source remains. Accept this distinct retirement scope before publication; it is not included in the 1,185-path untracking probe.

No original asset or database record was deleted. All **1,938 archived hashes**, existing image fixes, original prices, stock, customer/staff, order and payment records are preserved. Read-only sorted-row SHA-256, columns and foreign-key checks cover all **89 tables** before/after. The previously tested DPAPI-encrypted seven-schema backup was checksum-verified and restored into a new MySQL 8.4 container; all 89 tables matched. Stateful test fixtures and their cleanup occurred only in that clone. Provider/off-device backup recovery is not claimed.

## Exact test results

| Verification | Final evidence |
| --- | --- |
| Ten Java modules, Java 21 | 367 unique tests passed: common 4; Auth 24; Product 54; Order 62; Payment 5; Notification 4; Recommendation 59; legacy 155. Gateway/Eureka package successfully, no own unit cases. |
| Frontend / maintenance / security-network / initializer | 62 / 17 / 17 / 3 passed. Production frontend build and i18n passed. |
| New readiness guards | Four passed: transient discovery, non-retried auth failure, wrong owner, bounded failure. **470 unique automated tests total**, plus **seven** production configuration guards. |
| Stateful Gateway | Initial full run: **13 pass, two fail, two not run** (Auth failure skipped account-deletion/staff dependents). Auth/Product were corrected and retested; both dependent suites also passed. Final **17/17 verified**, zero unresolved failures/not-run. Thirteen unchanged passing suites were not needlessly repeated. Original failure logs retained. |
| Catalog / smart / networking | **23 / 13 groups passed**; both keepalive and final-close pipelining modes passed. Cart totals, concurrency, cash cancellation, returns/refunds, inventory, auth/staff/customer access, hidden-purchase denial, OTP controls and recommendations covered. |
| Release policy | Demo CARD/UPI checkout disabled; safe provider-free OTP lockout, replay/throttle checked. No external email/SMS/payment calls. |
| Read-only release smoke | Correct owners, exact CORS and unapproved-origin denial; 30 reads / three workers, local p95 29 ms. This small sample is not a production load/capacity certification. |
| Dependency checks | Fresh OSV: **257 versions / ten modules, zero advisory matches**; fresh full npm audit: **zero vulnerabilities**. Dependency-affecting POM sections unchanged. |
| Nine actual corrected runtime images | Zero findings against the explicitly recorded **1 November** OS database; its next update was due **2 November**. Java index's next update is **4 November**. OS-feed refresh remains incomplete. No suppression or severity filter; do not call this a fresh/current OS clearance. |
| Secret / clean checkout / archive selection | Exact proposed Git-index contents and the public-PR merge-message delta passed secret scanning with **zero findings**, with known current/historical secret-value checks in addition to the scanner. Clean checkout and canonical file hashes are verified before installation. Manifests exclude private archives/configs, logs, dumps and generated outputs while preserving SQL migration source. Original-history exposure remains separately reported. |
| Browser scope | Public catalog/detail/credits and 390×844 mobile image/layout inspected; verified 1000px product image loaded without horizontal overflow. Subsequent interaction bridge failed (`browser.user` unavailable): comparison selection and authenticated cart/wishlist/admin/staff browser completion are **not** claimed here. Their API cases pass; full real-role browser/checkout acceptance is an explicit staging gate. |

The historical baseline of 466 automated tests is extended by four readiness cases. Java tests were not repeated for the shell-only runtime correction. Lint remains **0 errors / 38 warnings**. Current OS feed and actual provider/browser gates remain limitations even when local checks pass.

## Git publication decision

Five unpublished original commits remain, in order:

1. `16d9dce5561410be9810075cd2b82ae72297d92b`
2. `8876bb145afec6dc9501f9c1e6557abaecf8440d`
3. `525a051e4b7fc6e0a4dcf607fa06dc19f09647d4`
4. `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc`
5. `88159682bb7b11a3312c423fea5d6b590f1679bf`

Original public feature is `d8f98e2ddf6afa9309e8802a25dd71d9b945b9a7`; public main, merge branch and old tag remain unchanged. PR #1 exposes both head and auto-merge refs; their trees match the already-scanned feature tree, with no new source-blob delta. A public fork, `satya-sri-karri/ecommerce_store`, is listed. Its existence is verified; all of its descendant/hidden refs and unknown clones/caches are not certified. Known original token/key/image bytes are already public. Source-history scanning found two expired JWT literals; manual signing-key/password checks are separate from the scanner result. The old local database credential is now invalid, not erased from history.

| Alternative | Decision |
| --- | --- |
| Ordinary child cleanup commits in the original branch | Least ref disruption, but retains all ancestors and other public refs/fork copies. **Not selected as a sanitized publication history.** |
| All-ref filtered history | Could reduce reachable copies on controlled refs, changes descendant SHAs, needs coordinated approval including main/tag/PR handling and cannot recall forks/caches. Not run. |
| Clean branch in the same public repository | New ancestry can be clean, but other branches/tags/PR refs/fork remain exposed. Not an erasure solution. |
| **New private publication repository from the verified snapshot** | **Recommended:** no inherited commits or historical image/secret blobs, no force push or replacement of existing work. Old repository/fork incident and rights disposition remain a separate owner decision. |

Exact selected paths/hashes are in [FILE_MANIFEST.csv](publication/FILE_MANIFEST.csv), which lists every other selected file; its own hash and the root tree are in the private approval record. [Source scope](publication/SOURCE_CHANGES.csv) and the asset manifest distinguish working-file fixes from publication-only branch selection. The clean candidate has no parent commit/ref/remote yet. Do not merge/cherry-pick old history into it. No new root SHA is claimed until an approved commit actually exists.

Existing private Git bundles, image ZIPs, the encrypted database backup and before-file journal are the rollback authority. Working-file rollback must compare after-hashes, restore only this task's paths, preserve later edits and keep the password rotated. Do not use reset/clean or republish quarantined assets. Nothing requires rewriting the original two commits.

## Deployment and exact remaining approvals

Use [the executable staging runbook](publication/STAGING_RUNBOOK.md). Four Blueprints validate against the freshly retrieved official schema. The extra `render.staging.yaml` has separate `shopease-stage-*` names, Gateway maintenance enabled and deny-all ingress. Its IP-rule option requires Render Scale/Enterprise; choose/approve that paid option or an alternative protected access design before applying it. Vercel preview protection alone does not protect Gateway. Managed DB identity-verified TLS still needs the selected provider's CA/truststore and positive/negative tests. Auth Brevo REST delivery requires approved real recipients even when Notification delivery is off.

The existing eight-service compute choice is **$200/month Render + $20/month Vercel Pro + managed MySQL and extras**. Access-control/workspace tier, backups, storage, egress, email and taxes add cost. No price is a purchase approval. Permanent hosting needs those external services and does not depend on the laptop; no such deployment has occurred.

Finish in this order:

1. **Approve the exact snapshot/source manifest and its separate asset scopes: 1,185 + 58 + five.** Approve retiring the obsolete standalone UI. Original index-only untracking, if desired, is a distinct 1,185-path action; it has not run. Do not stage the old branch wholesale.
2. **Resolve current OS-feed freshness** using a working official source/verified transfer; rescan the exact recorded runtime IDs. Do not suppress the network finding or reuse an undated zero as proof of closure.
3. **Approve the proposed local root commit**, then separately approve creating a named new private GitHub repository and its normal first push. No rewrite, force push or original main merge. Review exact hashes again if any file changes.
4. Provide authorized Render/Vercel/MySQL/Brevo account access and approve region/domain/access design, budget, data policy (prefer anonymized stage) and test recipients. Attest hosted JWT/database secrets, rotate exposed matches only under separate scope. Approve deployment separately.
5. Run the protected provider stage: real TLS/CORS/private routing, owner credentials, controlled OTP/email, customer/admin/staff browser/mobile/checkout flows, agreed load/soak, backup restore, rollout/rollback and monitoring. Approve opening public traffic only after those actual results pass. Keep online demo/live purchases off.

### Commands for the next separately authorized action

These are **not executed**. Work only in the reviewed clean candidate, never the original repository. Replace placeholders only after the corresponding owner approval. First compare `git write-tree` and the per-file manifest against the private approval record.

```powershell
Set-Location -LiteralPath '<verified-clean-candidate>'
git diff --cached --check
git write-tree
git status --short
# After approval of this exact local commit:
git commit --file '<private-reviewed-commit-message-file>'
git rev-list --count HEAD  # expected: 1
git rev-list --parents -1 HEAD  # expected: no parent SHA
# After approval/creation of a NEW empty PRIVATE repository:
git remote add publication 'https://github.com/johnikamai/<approved-new-repository>.git'
git ls-remote publication  # must be empty; otherwise stop
git push --dry-run publication HEAD:refs/heads/codex/clean-publication-20261103
# Separate push approval required immediately before the normal first push:
git push --set-upstream publication HEAD:refs/heads/codex/clean-publication-20261103
```

Never point these commands at `ecommerce_store`, use `--mirror`/force, add private verification state, upload customer data without approval, or disable the stateful isolation guards. Exact provider deployment steps and read-only smoke commands are in the runbook. **Stopped before all publication and cloud operations.**

## Canonical checkout and remaining style diagnostics

The file manifest records **canonical Git blob** SHA-256, not arbitrary platform-converted working bytes. The existing backend attributes deliberately check out two `.cmd` files with CRLF; their canonical content is separately verified. Shell scripts and Dockerfiles remain LF even under a Windows `core.autocrlf=true` checkout. No global Git settings were changed.

The new-root `git diff --cached --check` reports **167 inherited whitespace diagnostics** (blank/trailing whitespace in existing source). These are visible formatting warnings, not secret findings or an unresolved functional test failure. Existing source was not globally reformatted or SQL checksums altered to hide them. The original working diff is checked separately. A future root-commit reviewer can accept this known non-security style debt or separately request a scoped formatting change; no suppression was added.

The otherwise-unused Vite `hero.png` was additionally bound byte-for-byte to the official React template and its **CC0 template-file dedication**, with a source record. The retained 10-slide project presentation contains no embedded image payloads. These checks do not invent licenses for the withheld legacy photographs.
