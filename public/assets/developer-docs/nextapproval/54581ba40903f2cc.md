# NextApproval — foundation plan

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Plan ID:** NAP-01  
**Status:** Proposed / deferred — planning only.  
**Design reference:** [Existing NextApproval workspace](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextApproval).

## What and why
Manage human decisions and enforceable approval contracts, not duplicate the Council or independent audit.

## Planned work (not started)
1. Specify authorized decision owners, scope/risk thresholds, exact artifact and policy revision references, evidence requirements, decision outcomes and expiry.
2. Separate evidence verification (NextAudit), impact evidence (NextResult), Council decisions if later delegated, and final publication authorization.
3. Design independent review, recusals, appeals, conditional approval, revision invalidation and reasoned rejection; a merged plan does not authorize deployment.

## Prerequisites and acceptance
Human authorization, responsible owner, approved scope, dependency and privacy review, independent reviewer, and synthetic test data.
- No self-approval, AI vote, authorization by stale revision or missing mandatory human review; fail closed with explicit reason.
- Check permission boundaries and tamper-evident decision history using synthetic data. Binding gates require separate deployment and tests.

## Result and next step
Existing architecture documentation reviewed. No code, service, configuration, access grant, deployment or actual acceptance test is authorized or claimed here. Link future implementation and evidence to this plan. See [foundation sequencing](../NextLife-Framework/README.md).
