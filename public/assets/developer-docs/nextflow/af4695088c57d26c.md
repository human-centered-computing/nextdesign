# NextFlow — foundation plan

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Plan ID:** NF-01  
**Status:** Proposed / deferred — planning only.  
**Design reference:** [Existing NextFlow workspace](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextFlow).

## What and why
Provide durable, configurable workflow orchestration without duplicating project authority or embedding model providers.

## Planned work (not started)
1. Compare an initial Java state-machine approach and durable workflow candidates using an ADR; evaluate restart, timing, portability, cost and maintainability.
2. Define versioned transition rules, task references, immutable decisions, bounded retries, idempotent events/outbox and human review checkpoints.
3. Plan controlled cancellation, pause, escalation and reconciliation after outage; never auto-promote a failed or pending review.

## Prerequisites and acceptance
Human authorization, responsible owner, approved scope, dependency and privacy review, independent reviewer, and synthetic test data.
- Recover after restart, reject replay/out-of-order transitions and preserve audit history; explicit blocked state when prerequisites are missing.
- Independent tests prove failed/stale approvals cannot advance a synthetic workflow; provider change does not alter workflow rules.

## Result and next step
Existing architecture documentation reviewed. No code, service, configuration, access grant, deployment or actual acceptance test is authorized or claimed here. Link future implementation and evidence to this plan. See [foundation sequencing](../NextLife-Framework/README.md).
