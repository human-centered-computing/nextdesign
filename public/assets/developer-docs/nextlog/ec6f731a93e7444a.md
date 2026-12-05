# NextLog — foundation plan

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Plan ID:** NLOG-01  
**Status:** Proposed / deferred — planning only.  
**Design reference:** [Existing NextLog workspace](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextLog).

## What and why
Operational and security event logging, distinct from NextAudit's independent evidence and NextContribution attribution.

## Planned work (not started)
1. Plan structured events, correlation IDs, source revisions, timestamps, classification, redaction and retention; keep raw secrets and unnecessary personal data out of logs.
2. Separate log writers from sensitive read/admin functions, integrity and time assumptions; design access and incident investigation.
3. Specify export, recovery and non-destructive correction; avoid worker surveillance, automated personnel ranking and confusing telemetry with contribution.

## Prerequisites and acceptance
Human authorization, responsible owner, approved scope, dependency and privacy review, independent reviewer, and synthetic test data.
- Synthetic logs demonstrate correlation and redaction, deny unauthorized access and preserve relevant incident evidence; recovery and retention tested later.
- Security events inform NextAudit only under authorization; logs are not proof of human benefit or legal authorship.

## Result and next step
Existing architecture documentation reviewed. No code, service, configuration, access grant, deployment or actual acceptance test is authorized or claimed here. Link future implementation and evidence to this plan. See [foundation sequencing](../NextLife-Framework/README.md).
