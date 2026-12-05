# NextRole — foundation plan

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Plan ID:** NROLE-01  
**Status:** Proposed / deferred — planning only.  
**Design reference:** [Existing NextRole workspace](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextRole).

## What and why
Define scoped role grants and separation of duties across projects, including individual human decisions and independent reviewers.

## Planned work (not started)
1. Inventory existing NextRole/Core contracts; agree role IDs and resource/action/project scopes, expiry, delegation, revocation and conflict-of-interest rules.
2. Map NextDeveloper roles to scoped grants without giving agents admin, direct protected-branch write or production rights. Separate human final approval from AI-supported evidence.
3. Plan authorization checks at service boundaries and independent negative tests.

## Prerequisites and acceptance
Human authorization, responsible owner, approved scope, dependency and privacy review, independent reviewer, and synthetic test data.
- Reject wrong-project, expired, revoked or unauthorized grants, self-approval, role escalation and conflicting reviewer assignments; fail closed on an unavailable authority.
- Demonstrate independent reviewer and approver identities and audit evidence on synthetic tasks; do not claim a working gate from a design.

## Result and next step
Existing architecture documentation reviewed. No code, service, configuration, access grant, deployment or actual acceptance test is authorized or claimed here. Link future implementation and evidence to this plan. See [foundation sequencing](../NextLife-Framework/README.md).

## 2026-12-01 — all-module catalog delivery

45 declared modules / 229 permission contracts; local Docker verification completed. Planned permissions are not implemented services. [Current analysis](ANALYSIS.md) · [Requirement/source/test evidence](DELIVERY-EVIDENCE.md). Eleven service regressions and the shared 41-test frontend suite pass. Independent review, main merge and production release remain pending.
