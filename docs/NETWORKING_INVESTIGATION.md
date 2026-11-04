# Networking investigation — 31 October–1 November 2026

> **Current local status — 1 November 2026:** the owner-approved working-file integration and three reviewed corrections are complete on `feature/microservices-migration`, with application commit `0e8c0385bf3629a8f06088a2bd9fe28d0b2e11bc`. Two separately approved legacy-launcher path corrections are also included. The 26 overlap resolutions are preserved. Fresh canonical staged-tree verification passed all ten Java module builds, 466 automated tests, seven configuration guards, production frontend build and secret scanning (0 findings); lint remains 0 errors/38 warnings. OSV reports 0 findings across 257 dependency versions. The original 89-table database was checked read-only; all 1,938 archived files are excluded from new Git additions and hash-verified. Older tracked legacy copies/history still require separate review before any push. The 17/23/13 Gateway/catalog/smart runtime results and nine-image vulnerability results below are prior integration evidence, not newly repeated runtime/image scans. Historical claims below that the original branch is unintegrated, unchanged or awaiting local integration/commit approval are superseded by this paragraph. No push, merge, cloud deployment, live payment or external delivery has occurred; provider staging and public launch still require separate approval. See [the completed Git review](FINAL_GIT_COMMIT_REVIEW.md).


## Conclusion

The original final-close failure was an **incorrect test expectation applied to Reactor Netty's early connection-close policy**, not a demonstrated ShopEase application defect or an independent security finding. A server may announce closure before all queued requests have responses. The original client ignored that signal and unconditionally expected 32 responses on one socket. The corrected oracle honors closure and completes **only unanswered safe GET requests sequentially on a fresh connection**. The stricter original expectation remains reproducible with `--strict-one-connection`; it was not removed or silently counted as a pass.

[RFC 9112 §9.3.1](https://www.rfc-editor.org/rfc/rfc9112.html#section-9.3.1) describes recovery from asynchronous closure; [§9.3.2](https://www.rfc-editor.org/rfc/rfc9112.html#section-9.3.2) requires ordered pipelined responses and cautions against immediately pipelining after failure; [§9.6](https://www.rfc-editor.org/rfc/rfc9112.html#section-9.6) requires clients to honor the server's close signal and not assume outstanding requests were processed. This does not make malformed framing, lost committed mutations or arbitrary errors acceptable.

## Reproduction and root cause

The exact original diagnostic is `tools/security/verify_gateway_pipeline.py --close-last`: 32 HTTP/1.1 GET `/api/health` requests sent together, with `Connection: close` on request 32. Both baseline Boot 3.5.16 / Reactor Netty 1.2.18 and migrated Boot 4.1.2 / Reactor Netty 1.3.8 returned a complete ordered prefix, sent a `Connection: close` response, and closed. No ShopEase mutation was sent.

Identical standalone Java echo servers were compiled for Java 21 and run with each packaged Reactor/Netty generation, without Gateway, Spring controllers, authentication or databases. A bounded 50 ms response delay and numbered paths make ordering observable. Three trials per combination produced:

| Standalone version | Keep-alive, three trials | Final-close, three trials | Evidence |
|---|---|---|---|
| Reactor Netty 1.2.18 / Netty 4.1.139 | 32/32 each | 1/32 each, complete response plus close header | private `probe/results.json`, `probe/old.log` |
| Reactor Netty 1.3.8 / Netty 4.2.19 | 32/32 each | 15/32 each, complete ordered prefix plus close header | private `probe/results.json`, `probe/new.log` |

`HttpTrafficHandler.channelRead` changes the connection-wide `persistentConnection` flag when the queued close request is decoded. `shouldKeepAlive` combines this flag with the pending-response count. The write path then adds a close header and closes after the current complete response, even with queued responses. The new standalone trace explicitly reports closure with **18 pending responses**. Backpressure changes when the final request is decoded; differing prefix lengths are not performance or security scores. Exact matching source comes from the public [1.3.8 source artifact](https://repo.maven.apache.org/maven2/io/projectreactor/netty/reactor-netty-http/1.3.8/reactor-netty-http-1.3.8-sources.jar).

The old and new actual Gateways were also compared against the same six owning services and isolated clone. Keep-alive passed 32/32 in both. The close/recovery oracle completed all 32 in both: baseline initially returned 1 then retried 31 safe GETs; migrated initially returned 12 then retried 20. Strict one-connection observations still failed as expected, with the complete prefix preserved. Counts vary with scheduling. These controls exclude ShopEase business logic and the parser as the source of the early-close behavior.

## Corrected oracle and safeguards

`tools/security/verify_gateway_pipeline.py` uses Python's standard HTTP parser with unbuffered per-response readers; it validates status, Auth owner, JSON `UP`, bounded body size and complete framing. Only GET `/api/health` is available. CLI checks require the acknowledged isolated Gateway on loopback 9080. There is no configurable mutation path or POST retry.

For keep-alive, all 32 initial responses remain required. For close-last, a server-declared close may trigger sequential recovery, bounded to 63 transmitted GETs and exactly 32 complete successful responses overall. Timeouts, unannounced EOF, invalid/truncated bodies, incorrect owners, bad JSON, DOWN status and non-200 responses fail rather than being hidden by retries. After closure the client does not immediately pipeline again. A mutation must use application-level idempotency, not this GET-only recovery mechanism.

Thirteen new unit cases exercise success, declared-close recovery, preservation of strict failure, incomplete keep-alive rejection and negative status/owner/body/target cases. The existing four scanner safeguards also pass. The final native Gateway passed both keep-alive and corrected close/recovery checks. Source: `gateway-network-comparison.json`, `pipeline-keepalive.log`, `pipeline-close-recovery.log`, `security-tests.log` under ignored `.local/network-docker/`.

No Reactor source, backpressure limit or Gateway protocol handling was patched. [CVE-2026-47874](https://spring.io/security/cve-2026-47874/) is a separate memory-exhaustion advisory fixed in public Reactor Netty 1.3.7; the candidate packages 1.3.8. These bounded functional probes are not a DoS exploit or independent proof of that patch.

## Separate genuine defects found during verification

**Return approval/refund versus recovery:** the first fresh Gateway run returned 409 during return approval. HTTP return handling created a durable PENDING intent but did not hold the recovery operation lock. The worker could load the same return and perform the stock/payment step again before the HTTP transaction committed. Two controlled H2 regressions failed before the fix, observing two stock adjustments or payment updates where one was expected. This was not dismissed as a flaky test or fixed with HTTP retries.

ReturnService now acquires the same existing operation key as CheckoutCoordinator **before** starting its transaction and holds that lock through commit and after-commit journal completion. It clears stale persistence-context state after obtaining the lock. Existing durable payloads, operation IDs, remote idempotency keys, authorization and database mappings are unchanged. Both regressions pass; the complete Gateway acceptance and eight repeated payment/approval/refund flows pass afterward. Keep Order single-instance: this establishes in-process coordination, not distributed locking.

**Container CORS:** the old container profile used the removed Gateway property prefix. With the same explicit origin configuration it rejected the approved HTTPS origin while admitting an unrelated Vercel origin and localhost. Correcting the profile to `spring.cloud.gateway.server.webflux.globalcors` reverses those outcomes as required. Native before/after probes demonstrate this actual configuration defect; Render already used the correct namespace. Docker execution itself remains unavailable.

Actual Docker signals, ingress/TLS/HTTP2 behavior and staging load remain unverified. Correcting the final-close oracle does not close those release gates.
