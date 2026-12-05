# NextMonitor

[English](README.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md)

> This private repository is initialized from the Framework specification. Implementation, release and operational readiness require separate review. The original Framework material and history are preserved.
>
> [Source specification](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextMonitor/README.md) · [Planning and analysis](https://github.com/human-centered-computing/nextroadmap/tree/main/NextMonitor)

> **Localization standard:** English is the canonical, default and fallback language; German, Turkish and Arabic are required selectable translations. Existing additional languages may be retained. See [HCC policy](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md#10-multilingual-and-universal-design).

## Repository and module dependencies

- **Independent product repository:** [NextMonitor](https://github.com/human-centered-computing/nextmonitor)
- [Framework repository catalog](https://github.com/human-centered-computing/nextlife-framework/blob/main/README.md)

**Related modules and repositories (design references; not proof of runtime integration):**

- [NextLog](https://github.com/human-centered-computing/nextlog) · [Framework specification](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextLog/README.md)
- [NextIntegration](https://github.com/human-centered-computing/nextintegration) · [Framework specification](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextIntegration/README.md)

## Purpose

NextMonitor is the NextLife application workspace for service health, observability, metrics, and operational monitoring.

## Design and acceptance criteria (proposed)

Define health indicators, observable service objectives and escalation paths. Keep monitoring independent from deployment authorization and protect sensitive telemetry.

## Architecture

Application-specific configuration, interfaces, and integrations belong here. Shared open-source Core components should remain independently versioned and be referenced through the central [Core catalog](https://github.com/human-centered-computing/nextlife-framework/blob/main/Core/README.md), rather than copied into this module.

## Existing work

The personal NextLife repository contains an [existing NextMonitor app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextMonitor). It is a reference for later assessment and migration; **its source code and configuration have not been copied here**. Review dependencies, licenses, privacy, and secrets before any migration.

**Status:** Documentation scaffold only; this repository does not yet contain the migrated application implementation.
