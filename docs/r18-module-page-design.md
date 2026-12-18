# R18 design on protected module pages

Source baseline: NextDesign draft PR #59, commit [8b5bf524b6b84e23fbfae975060f3bfdd1ec0b08](https://github.com/human-centered-computing/nextdesign/commit/8b5bf524b6b84e23fbfae975060f3bfdd1ec0b08). Design text comes from the pinned EN/TR Round 18 atlas and its [input manifest](r18-design-atlas.md). This is a separate candidate for protected module pages, not deployment or a service enablement list.

## Scope and verification

The brief on an authorized page states its purpose near the original page and keeps role, scope, handoff and outcome criteria in one native disclosure. The component runs no service requests, introduces no action or link, and does not add or change permissions. The renderer checks the explicitly marked *activated route*, authenticated state and the existing permission. Administrative directory-only/status-only variants, unknown or URL-only lookups, redirect entries, placeholders, and unmarked route children never acquire a guide. Turkish is shown in the Turkish workspace; other locales get English content marked with its own language and direction without changing the shell language or direction.

Tests use the real route registry, then a fabricated activated-router snapshot and permission fixture to verify positive and negative decisions. A router integration fixture exercises the original route patterns and guards for NextVoice, NextProject, and /home/403, with controlled page bodies rather than live services. A separate DOM fixture mounts the guide and checks distinct NextVoice/NextProject copy, labelled EN fallback and a collapsed native disclosure, with no operational action. Existing Home and Shell tests are also rerun. On an isolated iMac snapshot, 23 relevant tests passed across three suites, and the app TypeScript check and Angular production build passed (four existing stylesheet-budget warnings). These are not authenticated browser walkthroughs of each module, screen-reader tests, a finding of WCAG conformance, service health checks or validated human outcomes. The guidance places meaningful labels and headings in accordance with the intent of [WCAG 2.2 §2.4.6](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html).

Re-run: `NG_BUILD_SASS_EMBEDDED=0 npm test -- --include src/app/nextdesign/module-guide/r18-module-guide.spec.ts --include src/app/nextdesign/layout/shell.component.spec.ts --include src/app/pages/home/home.page.spec.ts`; `NG_BUILD_SASS_EMBEDDED=0 npm run build`; `node_modules/.bin/tsc --noEmit --project tsconfig.app.json`. Do not use this document as a launch checklist.

## Exact mapping: 60 catalog and six supporting views

23 configured module IDs receive the guide where the relevant app routes are present; two additional IDs are specific to the localhost workspace. NextAPI module-detail, NextSupport module-detail and localhost NextAgora/NextDeveloper subpages can reuse the same guide. Counts are of unique design-view IDs, not installed apps, endpoint successes or completed user tasks.

| View ID | Inventory | Primary route in audited registry | Design disposition |
|---|---|---|---|
| NextLife | catalog | /home | Home workspace and prior atlas; not a module-page addition |
| NextDesign | catalog | /nextdesign | Guide on concrete Angular page |
| NextID | catalog | /nextid | Guide on concrete Angular page |
| NextRole | catalog | /nextrole | Guide on concrete Angular page |
| NextOrg | catalog | /nextorg | Guide on concrete Angular page |
| NextPerson | catalog | /nextperson | Placeholder route; no guide injected |
| NextConfig | catalog | /nextconfig | Placeholder route; no guide injected |
| NextLog | catalog | /nextlog | Guide on concrete Angular page |
| NextMonitor | catalog | /nextmonitor | Guide on concrete Angular page |
| NextStorage | catalog | /nextstorage | Guide on concrete Angular page |
| NextData | catalog | /nextdata | Placeholder route; no guide injected |
| NextArchive | catalog | /nextarchive | Placeholder route; no guide injected |
| NextIntegration | catalog | /nextintegration | Placeholder route; no guide injected |
| NextCollect | catalog | /nextcollect | Placeholder route; no guide injected |
| NextSearch | catalog | /nextsearch | Placeholder route; no guide injected |
| NextKnowledge | catalog | /nextknowledge | Placeholder route; no guide injected |
| NextDocs | catalog | /nextdocs | Guide on concrete Angular page |
| NextForm | catalog | /nextform | Placeholder route; no guide injected |
| NextMessage | catalog | /nextmessage | Separate/native redirect; no guide injected |
| NextNotify | catalog | /nextnotify | Guide on concrete Angular page |
| NextView | catalog | /nextview | Placeholder route; no guide injected |
| NextVoice | catalog | /nextvoice | Guide on concrete Angular page |
| NextVoiceCenter | catalog | /nextvoicecenter | Guide on concrete Angular page |
| NextVoiceResponse | catalog | /nextvoiceresponse | Guide on concrete Angular page |
| NextVote | catalog | /nextvote | Guide on concrete Angular page |
| NextSupport | catalog | /nextsupport | Guide on concrete Angular page |
| NextDeveloper | catalog | /nextdeveloper | Guide on localhost-gated Angular page only |
| NextRoadmap | catalog | /nextroadmap | Guide on concrete Angular page |
| NextAgora | catalog | /nextagora | Guide on localhost-gated Angular page only |
| NextProject | catalog | /nextproject | Guide on concrete Angular page |
| NextTask | catalog | /nexttask | Placeholder route; no guide injected |
| NextCode | catalog | /nextcode | Separate/native redirect; no guide injected |
| NextResult | catalog | /nextresult | Guide on concrete Angular page |
| NextFlow | catalog | /nextflow | Placeholder route; no guide injected |
| NextApproval | catalog | /nextapproval | Placeholder route; no guide injected |
| NextAudit | catalog | /nextaudit | Placeholder route; no guide injected |
| NextLedger | catalog | /nextledger | Separate/native redirect; no guide injected |
| NextContribution | catalog | /nextcontribution | Guide on concrete Angular page |
| NextReport | catalog | /nextreport | Placeholder route; no guide injected |
| NextAI | catalog | /nextai | Guide on concrete Angular page |
| NextShield | catalog | /nextshield | Guide on concrete Angular page |
| NextHuman | catalog | /nexthuman | Placeholder route; no guide injected |
| NextCouncil | catalog | /nextcouncil | Placeholder route; no guide injected |
| NextEthics | catalog | /nextethics | Guide on concrete Angular page |
| NextSecurity | catalog | /nextsecurity | Placeholder route; no guide injected |
| NextArchitecture | catalog | /nextarchitecture | Placeholder route; no guide injected |
| NextDevOps | catalog | /nextdevops | Placeholder route; no guide injected |
| NextOpenSource | catalog | /nextopensource | Placeholder route; no guide injected |
| NextHumanCenteredTransformationArchitect | catalog | /nexthumancenteredtransformationarchitect | Placeholder route; no guide injected |
| NextAPI | catalog | /nextapi | Guide on concrete Angular page |
| NextArticle | catalog | — | No matching route in this audited registry; no guide injected |
| NextSetup | catalog | /nextsetup | Guide on concrete Angular page |
| NextCatalog | catalog | — | No matching route in this audited registry; no guide injected |
| NextEvidence | catalog | — | No matching route in this audited registry; no guide injected |
| NextVision | catalog | — | No matching route in this audited registry; no guide injected |
| NextTeach | catalog | — | No matching route in this audited registry; no guide injected |
| NextCity | catalog | — | No matching route in this audited registry; no guide injected |
| NextHumanAI | catalog | — | No matching route in this audited registry; no guide injected |
| NextLawyer | catalog | — | No matching route in this audited registry; no guide injected |
| NextLifeCoin | catalog | — | No matching route in this audited registry; no guide injected |
| NextLife-Framework | additional | — | No matching route in this audited registry; no guide injected |
| NextAgro | additional | — | No matching route in this audited registry; no guide injected |
| NextEnergy | additional | — | No matching route in this audited registry; no guide injected |
| NextGeo | additional | — | No matching route in this audited registry; no guide injected |
| NextIoT | additional | — | No matching route in this audited registry; no guide injected |
| NextWater | additional | — | No matching route in this audited registry; no guide injected |
