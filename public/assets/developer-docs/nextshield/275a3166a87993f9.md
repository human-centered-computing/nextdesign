# NextShield — architecture and integration analysis

- Updated: 2026-12-05; local pilot deployed and tested; no production approval.
- Source: https://github.com/human-centered-computing/nextshield
- Delivery: NextShield + NextAI + NextDesign + NextConfig, independently versioned.
- Current test evidence: 11 Python tests, 32 NextAI Java tests, Angular production build and real NextID/HTTPS canaries; see the deployment evidence record for exact revisions.
- [Türkçe](INSTITUTION-PRIVACY.tr.md) · [Deutsch overview](INSTITUTION-PRIVACY.de.md) · [العربية overview](INSTITUTION-PRIVACY.ar.md)

## 2026-12-05 — institution-local reversible shielding contract

Founder requirement: prevent disclosure of personal information to external AI tools by masking the complete outgoing content inside the institution, sending only the reviewed masked form, and restoring the returned response inside the institution for the authorized caller. This is a data-minimization objective and a controlled processing boundary; it is not a claim that masked content is anonymous or that all personal-data processing has ceased.

### Required boundary and sequence
1. NextID authenticates the caller; NextRole supplies operation and institution scope. NextAI checks data classification, purpose and approved provider before any disclosure.
2. NextShield detects identifiers and applies manually reviewed additions to the **entire assembled request**, including task instructions, quoted material, retrieved context, tool results and any identifying metadata. The original text, token dictionary, session ID and restoration key stay in the institution-controlled trust boundary.
3. The external model receives only the approved masked payload and necessary non-identifying transport fields. It must never receive the original document, token dictionary, restoration key, original file name or raw diagnostic logs. The same rule applies to subscription CLI, API, Hybrid fallback, retry, worker and agent paths.
4. The response returns to NextAI; NextShield restores only within the same authenticated owner/institution session. Missing or expired mappings, unknown tokens and restoration failures stop delivery as a verified restored response. Delete mappings at completion/cancellation; expire idle sessions after 15 minutes.
5. Restore output is still personal data inside the institution. Existing access, purpose, retention, download, audit and deletion rules continue to apply. External-provider training/retention claims require separate evidence; masking cannot establish those claims.

### Current tested implementation versus acceptance gates
- Standalone [NextShield](https://github.com/human-centered-computing/nextshield): FastAPI text detection, manual terms, volatile single-process vault, NextID RS256 issuer/signature/expiry/audience validation, exact `nextshield.view` role and institution claim, owner-bound encode/decode/delete and private dictionary inspection. NextAI uses a separate trusted service secret; the browser never receives it.
- [NextDesign](https://github.com/human-centered-computing/nextdesign) hosts `/nextshield` in the common NextLife shell, EN/TR/DE/AR, review-before-copy, local text-file reading, selected-text additions and dictionary inspection. No direct browser-to-vendor API or vendor key field is introduced.
- [NextAI](https://github.com/human-centered-computing/nextai) uses NextShield around external gateway/CLI requests and legacy assistance; unconfigured or failed shielding blocks external calls. CONFIDENTIAL remains local-only; RESTRICTED remains denied. The legacy assistance route rejects these classifications. Local inference retains its existing policy.
- [NextConfig](https://github.com/human-centered-computing/nextconfig/tree/main/harran.edu.tr/NextShield) pins sources, provisions the private token, runs loopback port 8219 on the institution network, adds HTTPS `/api/nextshield/` routing and a health-backed menu entry. No personal values or secrets belong in Git.
- Evidence for this local pilot: Python owner/isolation and detector tests; Java client/registry/adapter tests; production Angular compilation; actual NextID synthetic identities through the HTTPS gateway, encode/restore/delete and cross-owner denial; browser round trip with fictional text. Test commands and source revisions belong in the integration evidence record. This is not an independent security audit, a multilingual recall benchmark or a production authorization.
- Regex misses free-form names, indirect identity, rare identifiers and sensitive contextual facts. `review_required=true` is a warning, not evidence of completed human review. Automated external processing of sensitive narratives is not approved by this pilot. Detector review and enforceable approval gates remain open work.

### PII-Shield reference review
Reviewed [PII-Shield source revision `23e10f7`](https://github.com/human-centered-computing/pii-shield/tree/23e10f7275a1f0491b7ec5aecc97c40d1456e709) and its [demo](https://human-centered-computing.github.io/pii-shield/). Source paths: `components/shield-editor`, `components/file-uploader`, `services/pii-shield.service.ts`, `services/llm-api.service.ts`, `workers/pii-shield.worker.ts` and `services/ocr.service.ts`.

Reuse the interaction ideas: source/preview columns, local file selection, token counts and dictionary, manual additions, explicit review, response restoration and clear-session action. Preserve NextLife identity, navigation, design and four-language accessibility. The implementation added here is independently written; no upstream code or assets were copied.

Do not copy privacy assertions without verification. At the reviewed revision the dictionary service writes to browser `sessionStorage`; the NER worker enables remotely obtained models and browser cache; the PDF worker has a CDN fallback; the LLM adapter can directly contact vendors and combines a separate user instruction with the masked document. These are integration review points, not proof of an actual document leak. NextLife requires institution-hosted/pinned parser, worker, model and OCR assets, no dictionary browser persistence, complete-prompt masking and centrally governed NextAI egress. Do not port the older Angular 16 dependency graph into the current Angular 22 shell.

### Next delivery gates
| Gate | Evidence required before claiming completion |
| --- | --- |
| Document and NER parity | Locally hosted PDF/DOCX/UDF/OCR and NER; approved licenses and pinned artifacts; safe size/time limits; no external asset requests with documents open |
| Detection quality | Synthetic EN/TR/DE/AR fixtures including names, health, IDs and indirect context; per-category false negatives/positives and human correction results; no invented universal accuracy |
| Complete egress | Capture synthetic outbound requests for every API vendor, CLI adapter, Hybrid branch, retry and tool path; assert originals and vault capabilities absent; prove outage prevents any vendor call |
| Human review | Bind reviewer, immutable masked-payload digest, purpose, destination, policy version and validity window; edits invalidate approval; unmet policy holds the request |
| Ethics and operational review | Named accountable owner and independent reviewer; scoped ethics decision, retention and residual-risk record; load/rate limits, restart/expiry and multi-instance isolation tests |
| Accessible interface | Keyboard and RTL checks; review/copy controls, file errors and session expiry; no original data in clipboard until an intentional authorized action |

No analysis document grants a new provider, enables production egress, downgrades data classification or authorizes a release.

## Recommended default — NextAI-only AI access

All AI execution uses the NextAI provider/model/agent catalog and authorization service. NextShield does not introduce a separate provider registry, vendor-key input or direct browser-to-vendor call. The current copy/paste round trip is a manual inspection/test workflow; a future in-screen model picker must invoke the governed NextAI contract.

For every institution-external destination, masking is automatic and mandatory at the NextAI gateway, with no per-user disable switch. API, subscription CLI, agent/tool, retry and Hybrid routes use the same boundary. The operator may disable external routing entirely; they cannot treat an unavailable filter as permission to send raw content. Internal models may use policy-selected masking, with a safe default and explicit data-classification rules; no caller can relabel protected data to bypass a boundary. Human review is risk-based and additional to automatic masking, not a replacement. High-risk or unresolved content remains LOCAL_ONLY or HOLD_FOR_REVIEW. This is the recommended default requested for design discussion; sensitive production egress and the dynamic policy engine are not newly enabled by this note.

Local implementation evidence: [NextConfig integration record](https://github.com/human-centered-computing/nextconfig/blob/main/docs/NEXTSHIELD-INTEGRATION.md).
