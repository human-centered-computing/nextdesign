# NextCouncil decisions and NextEthics implementation controls

## Authority

The founder confirmed on 2026-12-05 that the human committee means the authorized human Council working in NextCouncil. The Council adopts, signs, amends, suspends and revokes decisions. NextCouncil remains the authoritative decision/case record. NextEthics is the decision publication, implementation and compliance workspace; it is not a second decision-making body and AI findings are not Council decisions.

## Required workspace

- Decisions: searchable Council decision ID/revision, safe title/summary, authoritative source link, institution and affected applications, issuer, effective period, publication audience and status.
- Applied rules: typed obligations, required actions, locked baseline, allowed bounded flexibility and policy/rule revision derived from an effective Council decision. No arbitrary executable expressions or client-declared exemptions.
- Controls: target application, decision/rule revision, check time, expected/observed condition, evidence reference, result (PASS/FAIL/UNKNOWN/NOT_CONNECTED), responsible owner and remediation deadline. A UI warning is not enforcement; distinguish observation from an actual server-side gate.
- History and explanation: immutable previous revisions, decision rationale, supersession, suspension, revocation, appeal and reassessment. Do not overwrite old evidence or publish protected case material.

## Lifecycle and boundary

A decision is received as a verified, institution-scoped NextCouncil revision; validate human authority, source authenticity, publication audience and effective dates before activating rules. Draft, expired, suspended, revoked or unverified records cannot authorize an action. A document upload, frontend field or API caller's assertion cannot create Council authority. Rules are compiled into typed policy versions, acknowledged by enforcing applications, and checked at the actual action boundary. Recheck changed user scope, purpose, recipient, payload or decision version. Missing evidence and conflicting requirements produce UNKNOWN/HOLD, not automatic allowance.

NextAI enforces external masking, approved destinations and data classification; NextShield keeps mappings and restoration institution-local. NextEthics will evaluate adopted Council decisions against those controls and show evidence. NextLog records minimal event metadata; NextAudit independently checks evidence. Raw prompts, dictionaries, credentials and protected personal records are excluded from ordinary decision/control listings. Visibility is always scoped; public summaries need separate authorization. Direct human approvals remain non-delegable.

## Current implementation boundary

The NextLife NextEthics screen provides the decision/control workspace and reads current NextAI privacy metadata with the viewer's existing NextAI permission. Those technical observations are labelled technical controls, not Council-adopted decisions. No authoritative NextCouncil decision connector is deployed, and no real decisions are fabricated or activated. The screen explicitly shows this missing connection; the existing technical baseline continues independently. The next integration must supply a verified read API and protected evidence references before real decisions appear.

The decision schema is a proposed interchange format, not a deployed write API. No browser approval or automatic activation endpoint is introduced. Council source verification, per-decision enforcement adapters, decision synchronization/revocation, appeals and independent acceptance remain required work.

## Acceptance

An adopted, scoped human decision is displayed with its exact source and revision; AI drafts are labelled separately. Unverified, cross-institution, expired, revoked and missing-source inputs never activate a rule. Controls refer to an actual enforced revision and show UNKNOWN when evidence is unavailable. Changing a decision invalidates dependent stale approvals. An authorized reviewer can inspect rationale, affected applications, violations and remediation without accessing unnecessary personal data. Demonstrate enforcement at NextAI/NextData/NextReport action boundaries with synthetic evidence before production claims.
