# NextRoadmap module details — 2026-12-04

The requesting human asked for longer module explanations and visible open-source components, infrastructure and versions on the NextRoadmap page.

## Behavior

All 46 existing catalog cards have a curated two-sentence purpose in Turkish and English. German and Arabic retain localized controls and infrastructure labels, with an explicit English fallback notice and language/direction attributes for the longer purpose. These summaries describe module purpose; the existing maturity badge remains authoritative about development stage.

Each card has a native keyboard-operable details section. Expanded cards use the row width; narrow screens scroll the labeled tables within the card. Technology tables separate documented source evidence, locally tested candidates and migration targets. Open-source tables show recorded components, observed and last-checked upstream versions, licenses and source/Core links. Canonical per-module technology records and candidate PRs are linked. Source dates are visible; no installed-runtime version is inferred. Database startup candidates do not imply completed migration of existing data.

Unverified modules show explicit missing-inventory text rather than invented stacks or an empty claim of no dependencies. NextVoice Center/Response identify NextVoice as their shared infrastructure. Unknown catalog IDs retain a safe fallback; profile metadata does not create or hide catalog entries.

## Data and maintenance

`module-profiles.ts` contains curated nonsensitive display metadata from the 2026-12-04 NextRoadmap per-module TECHNOLOGY-VERSIONS records and the exact local candidate evidence in NextRoadmap PR #62. Module purposes are independently written summaries. No private analysis bodies, credentials, runtime reports or user data are embedded. The browser does not fetch private GitHub content or require a GitHub token. Existing NextRoadmap route/permission guards and institutional maturity classification are unchanged.

NextRoadmap remains canonical. This is a dated display snapshot, not a live collector or a dependency inventory authority. Refresh profiles and assessment dates through review when source evidence or local candidates change; preserve baseline/candidate/target distinctions. Full dependency graphs remain in source locks/BOMs and the linked runtime inventory. Source and candidate versions must never be relabeled as installed versions without deployment evidence.

## Validation

Local pinned Node 26 Linux Docker: 109 Angular tests (including source-versus-candidate separation, shared aliases, unknown/prototype IDs, rendered tables and Arabic English fallback), 10 native tests and production build passed. All 46 EN/TR purposes and canonical technology-record mappings were checked. Existing catalog grouping/link tests remain intact. Author-run technical evidence is not independent acceptance or authenticated/mobile/RTL visual review. AI-assisted implementation. No running service or institutional deployment pin changed.
