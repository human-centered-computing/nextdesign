[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Kurmancî](README.ku.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md)

> **Central frontend workspace:** NextLife application screens now live in `platform/src`, the shared shell and Theme Studio in `src`, reusable styles in `packages`, and independent native frontends in `native`. Build and release this repository once to update all consumers. See [release setup](docs/FRONTEND-RELEASE.md).

# NextDesign — Shared NextLife Angular Theme & UI Template

[Workflow and algorithm](docs/WORKFLOW.md)

> **Status:** Local Angular prototype & shared theme package (`@hcc/nextdesign-theme`). Not yet merged into `human-centered-computing/nextdesign` or `human-centered-computing/nextlife`. Planned modules listed from local `NextConfig` remain documentation scaffolds, not active backend services.

## Purpose

NextDesign provides a unified, human-centered visual foundation and reusable Angular application shell template so every independent module in the **NextLife** ecosystem shares the same theme, accessibility guarantees, keyboard workflows, and multilingual/RTL layout.

## Key Capabilities

- **Shared Theme Package (`packages/theme/`):** Canonical CSS Custom Properties (`--nd-*`) with backward-compatible legacy `--nl-*` aliases, 4 institutional brand presets (`nextlife`, `anatolia`, `civic`, `cobalt`), 3 color/contrast modes (`light`, `dark`, `high-contrast` WCAG AAA), and 2 density modes (`comfortable`, `compact`).
- **Upgraded Angular App Shell (`src/app/nextdesign/layout/`):** Collapsible desktop icon-rail sidebar, mobile slide-out drawer, pinned/favorite modules, sticky frosted topbar with live breadcrumbs, `Ctrl+K` quick command palette across all 46 catalog modules, and activity drawer.
- **Multilingual & RTL by Design:** External JSON translation resources (`en`, `tr`, `de`, `ar`) with English fallback and CSS logical properties for automatic Arabic right-to-left (`dir="rtl"`) mirroring.
- **Reference Module Templates (`src/app/pages/`):** Portal Home (`/home`), Live Theme Studio (`/nextdesign`), NextVoice feedback tracker (`/nextvoice`), NextOrg institutional directory table (`/nextorg`), NextDeveloper 12-role pipeline (`/nextdeveloper`), and canonical prepared module routes (`/:moduleId`).

## Running Locally

```bash
npm install
npm start
```

## Running with Docker

```bash
docker compose up -d --build
```

## Testing & Build Verification

```bash
npm test -- --watch=false
npm run build
```

## License

Licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0)**. See [LICENSE](LICENSE).

## NextLife integration — local pilot

NextLife exposes this module at `/nextshield`, through its shared shell and four-language UI. Browser API requests use a NextID RS256 access token with audience `nextshield-api`, the configured `institution_id` and the exact `nextshield.view` role. Configure `NEXTSHIELD_ISSUER`, `NEXTSHIELD_JWKS_URL` and `NEXTSHIELD_INSTITUTION_ID`. Service-token access remains available only for trusted NextAI calls. Sessions are bound to their authenticated owner, including encode reuse, decode and deletion; a different user or service cannot restore a user session even with its capability. No service secret is shipped to the NextLife browser. See the pinned deployment in [NextConfig](https://github.com/human-centered-computing/nextconfig/tree/main/harran.edu.tr/NextShield). This remains an incomplete text-detection pilot; no production approval is implied.

The PII-Shield interaction review informed text-file import (TXT/CSV/TSV/MD), selected-text manual masking, a private owner-only token dictionary and the three-step workflow. These are independently written adaptations; no upstream code or assets were copied. [Reference revision](https://github.com/human-centered-computing/pii-shield/tree/23e10f7275a1f0491b7ec5aecc97c40d1456e709). PDF/DOCX/UDF/OCR and NER remain planned. The dictionary is never sent to an external model or persisted by this UI.

## API documentation portal and privacy policy

Module API and guide snapshots are available at `/nextdeveloper/<module-id>`, for example `/nextdeveloper/nextai`; `/nextdeveloper/docs` lists all institution modules. NextRoadmap links each module to its documents. The portal shows committed source revisions, original-language fallback, local downloads and an explicit notice when no API contract is published. It does not execute examples or grant API permissions. NextAI external masking is mandatory; institution-local masking is a management setting. Pause, external access and size controls also govern legacy assistance. See [API usage](https://github.com/human-centered-computing/nextai/blob/main/docs/API-USAGE.md).

### NextSupport online pilot

`/nextsupport?help=new` opens online documentation-grounded AI support. The selected module is carried by `module=<id>` from the shared footer or guide. The list covers all 49 configured modules, filtered by server-side user permissions. The existing NextAI `support-ai` agent answers from authorized pinned guide excerpts. Modules without an approved guide explicitly report insufficient evidence. Guide excerpts remain readable if generation is unavailable; the owner-authorized retired ticket system is no longer exposed in the UI.

Set `NEXTSUPPORT_API_URL` to the single Java NextSupport API (`http://hcc-nextsupport-api:8197`). All `/api/nextsupport/` requests use Java. The Python service, database/worker dependency, ticket form and ticket API client have been retired. Old ticket links open online help with a retirement notice; retired API reads/writes return authorized 410 responses. Build with Node 26. See [NextSupport operation](https://github.com/human-centered-computing/nextsupport/blob/main/docs/JAVA-ONLY.md).
