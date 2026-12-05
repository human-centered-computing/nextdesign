# NextIntegration — foundation plan

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Plan ID:** NINT-01  
**Status:** Proposed / deferred — planning only.  
**Design reference:** [Existing NextIntegration workspace](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextIntegration).

## What and why
Define portable interfaces and mappings so GitHub-first work can later use independent local and NextLife services.

## Planned work (not started)
1. Inventory external and internal interface boundaries, versioned API/event schemas, ownership of each record, stable logical IDs and provider-specific mappings.
2. Plan authenticated least-privilege adapters, retry/time limits, replay protection and compatibility tests; never copy restricted data without authority.
3. Specify fail-closed degradation, controlled bidirectional reconciliation and migration/rollback without silently overwriting history.

## Prerequisites and acceptance
Human authorization, responsible owner, approved scope, dependency and privacy review, independent reviewer, and synthetic test data.
- A mock GitHub and local adapter exchange the same contract; retries do not duplicate work or attribution, and unauthorized access/unsupported versions are rejected.
- Offline operation and reconciliation preserve actual source timestamps and conflicts. Test before any real connector activation.

## Result and next step
Existing architecture documentation reviewed. No code, service, configuration, access grant, deployment or actual acceptance test is authorized or claimed here. Link future implementation and evidence to this plan. See [foundation sequencing](../NextLife-Framework/README.md).
