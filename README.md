> **Central frontend workspace:** NextLife application screens now live in `platform/src`, the shared shell and Theme Studio in `src`, reusable styles in `packages`, and independent native frontends in `native`. Build and release this repository once to update all consumers. See [release setup](docs/FRONTEND-RELEASE.md).

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

# NextDesign — Shared NextLife Angular Theme & UI Template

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

