# NextShield
[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)
[Architecture analysis](ANALYSIS.md)

NextShield is the NextLife **local reversible personal-data shielding module**, with both a browser workflow and a trusted API for NextAI.

- UI: detect → mask → manually review → safely copy → restore external response.
- API: tokenize entire outbound context; keep original values and restore capability within private infrastructure; restore locally after generation.
- Source reference: [pii-shield](https://github.com/human-centered-computing/pii-shield).
- NextAI must maintain the current CONFIDENTIAL local-only and RESTRICTED deny policies. Masks are not proof of anonymity.
- Status: local NextLife/NextID/NextAI integration deployed and tested; 11 NextShield and 32 NextAI tests pass. Document/OCR/NER parity and production review remain pending.

- API: `POST /api/v1/encode` and `POST /api/v1/decode`; legacy mask/restore aliases retained.

## Institution-local privacy update — 2026-12-05

[NextShield / NextAI / NextEthics](../NextShield/INSTITUTION-PRIVACY.md) · [Analysis](ANALYSIS.md)
