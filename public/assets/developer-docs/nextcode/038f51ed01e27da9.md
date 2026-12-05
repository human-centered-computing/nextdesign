# NextCode — current state and future analysis

- Plan ID: NCODE-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P1 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextCode) · [Existing roadmap](README.md)

## What and why
Provider-neutral source code and release history. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
GitHub operational; no separate NextCode service identified. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Git first, GitHub adapter, Forgejo (GPLv3+ since v9; https://forgejo.org/faq/) or GitLab CE candidate for local continuity.
- **HCC-specific work:** Stable repository and revision IDs, metadata exports, controlled branch and local sync.
- **Dependencies:** NextDeveloper, NextID, NextRole. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Restore Git/LFS and project metadata, offline build, conflict resolution; measure recovery time. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## 2026-12-04 — orchestrated local Git and GitHub synchronization

**Founder direction:** the NextDeveloper Delivery Orchestrator coordinates saving and synchronizing the approved software work through NextCode to an institution-local Git repository and the configured GitHub remote. NextCode performs Git operations; NextProject remains the project/work-package authority. For the project-defined publication boundary, record the local branch, exact commit, approved remote/branch, permitted operation, status, and associated review evidence.

1. Save the candidate using scoped NextCode local Git, preserve source history, and bind validation/review to the exact commit. Exclude runtime credentials, personal exports and unrelated files.
2. Push the same authorized commit to the configured GitHub branch and open or update a PR where the approved workflow requires it. Local save, GitHub push, PR creation, merge and production deployment are distinct actions; do not infer permission for one from another.
3. Verify the remote branch commit, then return references to NextDeveloper and permitted status to NextProject. If GitHub is unavailable, approved local work continues and synchronization is explicitly pending; retry idempotently under valid authority. Divergent histories, a changed destination or unavailable authorization block the sync for review; no blind overwrite or force-push.

Acceptance: one synthetic candidate is committed locally, tested, synchronized with matching revision after authorization, and traced to its project. Offline retry does not duplicate or overwrite history; scope change invalidates stale publication authorization. A successful Git synchronization does not imply a merged PR or deployment. Analysis only.

## NextAgora and NextRoadmap mirror continuity

Maintain separate, access-controlled mirrors of the NextAgora and NextRoadmap GitHub repositories in institutional NextCode. Match the tracked repository content and ref revisions after successful synchronization; do not claim that pending work during an outage is already identical. Show the last synchronized revision and any pending drafts. Preserve the canonical paths and stable cross-references so both views represent the same records.

On reconnection, compare the last common revision, upstream changes and local drafts. Deliver authorized, compatible updates using the repository's normal review path; do not convert syncing into an approval or merge. If both sides edited the same content, preserve both versions and require reconciliation before updating the affected shared revision. Verify tracked revision equality for the agreed refs after synchronization and keep private content scoped to the institution. If a record resides only in GitHub's native discussions or PR comments, a Git mirror alone does not copy it; store the continuity-critical discussion and analysis records in versioned repository files or explicitly include that metadata in a separately governed sync.

Acceptance: simulate a GitHub outage, read both mirrors, save a local analysis and discussion draft, reconcile after reconnection without duplicate records, and verify that conflicting edits and access revocation fail safely.

## Automatic GitHub–NextCode integration

**Ownership and setup.** NextCode runs the synchronization service; NextDeveloper and Analyst submit work through NextCode rather than each implementing synchronization. An authorized administrator maps each institutional NextCode repository to its intended GitHub repository and allowed refs, directions and operations. Start with NextAgora and NextRoadmap, then opt in other repositories individually. Use a scoped GitHub integration identity, separate read and write privileges as appropriate, and store credentials outside repositories. Respect the institution and repository access boundaries, branch protections and approvals in both directions.

**GitHub to NextCode.** Use authenticated GitHub change events to trigger a fetch, with scheduled reconciliation for delayed, missing or duplicate events. Verify the configured repository/ref and remote revision and update the local tracked mirror only when safe. Keep upstream refs separate from institutional work branches. Incoming changes do not overwrite local drafts or make unpublished material visible.

**NextCode to GitHub.** On an eligible local commit, durably queue the exact commit and mapped destination. When GitHub is reachable and permissions are valid, synchronize the authorized review branch automatically; prepare/update a scoped PR only when the repository policy permits. Never force-push, delete a remote branch, bypass required checks or automatically merge/publish/deploy as part of synchronization. Commits or branches outside the allowlist are not transferred.

**Availability and conflicts.** Save local work immediately during outages. Retry recoverable failures with bounded backoff and run a catch-up comparison on reconnect. Replayed events are idempotent by repository/ref/revision, so transfers do not create duplicate commits or PRs or loop between systems. Compare histories before updating: if they diverged, preserve both, flag the affected branch and suspend its outgoing updates until reviewed; unaffected repositories can continue. Reject authorization failures rather than routing around them.

**Operations and verification.** Show last verified commit on both sides, last sync time, pending work, failures and conflicts in NextCode. Record direction, commit, initiating actor or integration and outcome in NextLog without credentials or document payloads; alert the responsible operator via NextNotify for persistent errors or conflicts. Test inbound updates with a missed event, authorized outbound updates, outage recovery, duplicate events, divergent changes and permission revocation. Verify identical commits on mapped mirror refs after successful reconciliation, not while a draft is waiting. GitHub-native comments/discussions remain outside Git ref mirroring unless covered by an explicit metadata integration.

## GitHub integration implementation roadmap

| Stage | Deliverable | Exit check |
| --- | --- | --- |
| 1. Scope and baseline | Confirm institutional mappings for NextAgora and NextRoadmap, tracked refs, review branches, access owner and exact starting commits. Identify records that exist only as GitHub comments or discussions. | Initial mirror checks precisely match the approved GitHub refs; unauthorized repository/ref access is denied. |
| 2. Inbound pilot | Fetch GitHub changes into a read-only NextCode mirror using authenticated events plus periodic reconciliation. Expose last sync and revision in NextCode. | A GitHub change appears at the exact revision; a missed event is recovered and local working branches stay intact. |
| 3. Controlled outbound pilot | Queue authorized NextCode commits and automatically send the exact revisions to configured GitHub review branches; update the PR only where approved. | A local change arrives once, under the right repository and review branch; protected branches, merge and releases remain untouched. |
| 4. Continuity and controls | Test offline Analyst work, retry and reconnect, divergent edits, duplicate events, revocation, NextLog entries and NextNotify escalation. Provide operator pause and resume controls. | Both copies remain available on conflict; no silent overwrite or unauthorized transfer. When reconciled, mapped refs match; the operator can pause outbound sync without losing pending work. |
| 5. Institutional rollout | Obtain independent review and operator sign-off on both pilot repositories. Document recovery and opt-in rules before adding other repositories. | Complete one end-to-end Agora discussion/Roadmap analysis handoff, including a simulated outage; review trace and prove no automatic merge or publication. |

Proposed rollout order: NextAgora and NextRoadmap only; expand after evidence and sign-off. Owners: NextCode for synchronization and operations, repository maintainers for mappings and review, NextDeveloper for Analyst handoff. No live setup authorized by this roadmap.

## Forgejo-based local implementation plan

**Verified repository baseline, not running-host provenance.** [NextCode Compose](https://github.com/human-centered-computing/nextcode/blob/main/compose.yaml) pins rootless Forgejo 17.0.2 by image digest. [Operations](https://github.com/human-centered-computing/nextcode/blob/main/docs/OPERATIONS.md) documents Docker Compose, persistent Forgejo volumes and separate GitHub and Forgejo remotes. [sync_git.py](https://github.com/human-centered-computing/nextcode/blob/main/tools/sync_git.py) provides manual local save, comparison and explicit publish with history comparison; it is not a scheduler and is not a drop-in daemon. Confirm the actual installed revision and Docker context before editing or deploying locally. The earlier GitLab/Forgejo candidate text is historical; keep Forgejo as the baseline for this pilot.

**Decision.** Reuse Forgejo for private institutional Git, and Git's existing ancestry and explicit-ref methods for comparing revisions. Keep the Forgejo image and upstream source untouched. Forgejo's [native mirrors](https://forgejo.org/docs/latest/user/repo-mirror/) are useful for simple one-way replication, but are not the bidirectional policy engine; avoid unfiltered push mirroring. Use a small separate NextCode sync worker in an opt-in Compose overlay, with its own persistent queue and repo state, and no Docker socket. Reuse/refactor safe comparison logic from the existing CLI rather than executing the workstation-oriented publish command unchanged. Keep GitHub access limited with separate read-only and gated write configuration and short-lived [GitHub App credentials](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-an-installation-access-token-for-a-github-app) where supported. Keep secrets out of repositories and routine logs.

1. **Baseline and isolated local setup.** Record the installed source revision, Compose/image versions, existing repository visibility and baseline commits. Back up Forgejo data and config; use a separate Compose project, network and volumes for tests. Create disposable sample remotes and mock institution data. Add an overlay and example mappings without secrets. Writing is off by default.
2. **Read-only dry run and inbound worker.** Start with outbound HTTPS polling from the local machine so no inbound public port is needed. Compare without writing first, then update tracked local GitHub refs without touching editable work branches. Keep authoritative remote and editable local refs separate in NextCode. Install/enable only repository-scoped mappings; NextAgora and NextRoadmap are the first real read-only candidates after fixture verification. Add signed event acceleration later only if a suitable endpoint exists.
3. **Outbound proof in a sandbox.** Use Forgejo local events or queue scans to capture eligible local commits. Push only to allowlisted GitHub review branches without force; separate PR permission if needed. Confirm deduplication across restarts and stop on divergence, revoked access or an invalid destination. No main-branch writes, automatic merges or publication.
4. **Acceptance and local update.** Simulate disconnect, reconnect, concurrent edits, GitHub authorization failure, queue restart and an accidental cross-repository mapping. Verify tracked commit equality after reconciliation and exact review-branch commit delivery. Preserve local commits and current Forgejo persistent data. Once authorized, update the local NextCode application with the tested overlay and enable the two pilot mappings in read-only mode; enable outbound separately after review. Rollback: pause/disable the worker and revert its configuration or image, keeping Forgejo data and pending commits intact. Do not propose upgrading Forgejo for this pilot unless the installed version blocks a verified need.

## Local-first NextLife repository access

For NextLife application workflows, **NextCode is the single repository gateway**. NextDesign, NextRoadmap, NextAgora, NextDeveloper and other authorized callers read or write their own versioned artifacts through NextCode, using scoped access and exact refs. No application needs its own GitHub credentials or direct GitHub runtime integration. NextCode owns local Git/Forgejo access and separately reconciles the allowed GitHub refs through its sync worker. This supersedes the earlier proposal to access GitHub first and use NextCode only as a fallback. Existing external human review and administrative tooling are separate from the NextLife application runtime.

Keep domain ownership independent: NextDesign owns designs, NextRoadmap owns analyses, NextAgora owns discussions, and each product owns its source. NextCode stores and versions repository artifacts, not all runtime data; identities, approvals, votes and other live records remain with their own modules. Keep repository IDs and authorization distinct, avoid unrestricted cross-module access, and expose commit and sync status without blocking local work on GitHub availability. Start with NextAgora and NextRoadmap, then add NextDesign and other scoped repositories once the pilot proves continuity. Acceptance: disconnect GitHub, read an authorized design or analysis from local NextCode, save a draft, reconnect and sync to the configured review branch without duplicate records or overwriting divergence.

## Institutional contribution through NextCode and shared GitHub

GitHub is the shared integration and publication center for the common repositories, not a runtime prerequisite for an institution. Each institution runs or uses its own isolated NextCode workspace and imports only releases, repositories or analyses it is authorized to access. Its NextLife modules continue working locally against that NextCode when GitHub is unavailable. Delivery features that expressly require external services are not assumed to work offline.

An institution creates and validates its own changes in local NextCode. Shared upstream contribution goes through authorized NextCode sync to a configured review branch or approved fork and the usual pull-request review. Do not transfer private institutional analyses, configuration, credentials or records merely because a repository was imported. Keep institutional adaptations local unless explicitly cleared for upstream sharing; no direct push or merge to the common main branch by default. Queue authorized contributions while offline, and maintain commit provenance and exact source revision so other institutions can opt into the reviewed upstream change later.
