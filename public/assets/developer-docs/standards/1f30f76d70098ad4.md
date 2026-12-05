# Software Standards

**Scope:** NextLife, across institutions and modules. **Last checked:** 2026-12-04. This file defines platform defaults and dated version evidence, not versions verified on a running host. Existing installations keep their reviewed pins until their migration is tested and approved.

| Purpose | Observed project baseline | NextLife default / migration target | Latest stable upstream at check date | Official source |
| --- | --- | --- | --- | --- |
| Backend language and JDK | Java 21 for most inspected Java modules; NextLog already targets 25 | **Java 25 LTS**; prefer Eclipse Temurin **25.0.5.1** for the compatible build/runtime distribution and pin the tested image | Java **27.0.1.1** is latest stable (non-LTS); Java **25.0.5.1** is the latest verified 25 LTS patch | [Oracle Java Downloads](https://www.oracle.com/java/technologies/downloads/), [Eclipse Temurin support](https://adoptium.net/support/) |
| Shared web frontend | Angular core **21.2.17**, NextDesign CLI **21.2.15** | **Angular 22.3.2**, with compatible CLI, Material/CDK, Node.js and TypeScript verified together | **22.3.2** | [Release](https://github.com/angular/angular/releases/tag/v22.3.2), [compatibility matrix](https://angular.dev/reference/versions) |
| Relational database | NextDeveloper pilot pins **PostgreSQL 17** by image digest; its exact running patch is not established here | **Proposed production default: PostgreSQL 18.7** after compatibility checks; retain 17 for unvalidated upgrades, and evaluate 19 separately | **19.0**; the maintained 18 line is **18.7** | [PostgreSQL supported versions](https://www.postgresql.org/support/versioning/) |
| Java build and dependencies | NextDeveloper Docker build pins **Apache Maven 3.9.9** | **Maven 3.10.2** as the migration target; pin Maven Wrapper and build image after testing Java and plugin compatibility | **3.10.2**; Maven 4 release candidates are not stable | [Apache Maven downloads](https://maven.apache.org/download.cgi) |

Baseline references: [NextLife technology inventory](NextLife-Framework/TECHNOLOGY-INVENTORY.md), [NextDeveloper Maven/Docker build](https://github.com/human-centered-computing/nextdeveloper/blob/main/Dockerfile), [NextDeveloper PostgreSQL selection](https://github.com/human-centered-computing/nextdeveloper/blob/main/compose.yaml), [NextDesign lockfile](https://github.com/human-centered-computing/nextdesign/blob/main/package-lock.json).

## Modules below the Java 25 LTS default

Verified Java **21** in the selected Harran source: [NextID](NextID/TECHNOLOGY-VERSIONS.md), [NextVoice](NextVoice/TECHNOLOGY-VERSIONS.md), [NextOrg](NextOrg/TECHNOLOGY-VERSIONS.md), [NextProject](NextProject/TECHNOLOGY-VERSIONS.md), [NextResult](NextResult/TECHNOLOGY-VERSIONS.md), [NextAI](NextAI/TECHNOLOGY-VERSIONS.md), [NextDeveloper](NextDeveloper/TECHNOLOGY-VERSIONS.md), [NextContribution](NextContribution/TECHNOLOGY-VERSIONS.md). [NextHuman](NextHuman/TECHNOLOGY-VERSIONS.md) also targets **21** in its NextCode snapshot; reconcile the standalone source before rollout. [NextLog](NextLog/TECHNOLOGY-VERSIONS.md) already targets **25** in source; the running image still needs verification. Java is not required for non-Java modules.

See the [per-module Technology Versions index](TECHNOLOGY-VERSIONS.md).

## Applying and maintaining these standards

- Track **used**, **selected target**, and **latest upstream** separately in NextDeveloper. Recheck the upstream source when planning a change. Do not let a new release silently change a default.
- NextLife-wide Java 25 adoption is the first implementation task. Inventory all modules; third-party or non-Java components keep their supported technology and must pass integration checks. Plan Angular, Maven and PostgreSQL changes explicitly and verify compatibility before rollout.
- Pin exact dependencies, toolchain versions and tested container digests. Verify build, tests, isolated Docker and integration paths. For a PostgreSQL major migration, verify extension compatibility, backup, restore/rehearsal and rollback before changing a real database; do not repoint an existing data volume at a different major image without a migration.
- Document justified exceptions, owning team and review conditions. Update this versioned file with evidence and approval when a standard changes. Keep the observed deployment version separate from the stated default.

## Open-source component versions

Each module's [Technology Versions file](TECHNOLOGY-VERSIONS.md) also lists significant open-source components: pinned version/revision, latest verified upstream release and source, license, [NextOpenSource Core](https://github.com/human-centered-computing/nextopensource/tree/main/Core) reference where applicable, and upgrade assessment. Do not confuse upstream latest, reviewed Core snapshot and the module's deployed image. For unverified selections, check locks, manifests and runtime provenance instead of guessing. Keep full dependency inventories in the source product's lockfiles/SBOM and record exceptions before switching pins.

## Continuous standards and maintenance

Expose the reviewed coding conventions and selected technology standards to every assigned human Developer and Developer AI. Version the rules and link applicable module-specific exceptions. Compare module pins and observed runtime evidence on a recurring basis against the **approved target** and the vendor's support status; report verified gaps rather than assuming every new upstream release is mandatory. An older or unsupported component creates or updates one scoped maintenance work item for that module/technology/target, with evidence, owner, risks and acceptance criteria. Keep exceptions and review dates visible. Do not trigger unattended dependency upgrades, merges, deployment or duplicate work items. Update the module version record once the change is verified.

## Automated upstream version detection and upgrade proposals

In the NextCode/Forgejo environment, evaluate a scoped, self-hosted [Renovate](https://docs.renovatebot.com/modules/platform/forgejo/) pilot for Maven, npm and Docker dependencies. Inspect pinned manifests and lockfiles as the source of declared use, and verify official registries and upstream releases. For bespoke Core locks or upstream snapshots, use the same pipeline with a scoped release/tag checker and explicit mapping of used version and supported line. A module's TECHNOLOGY-VERSIONS record can show a verified latest release, observation date and evidence; this metadata does not change its installed version.

Compare each release with the approved target, allowed major/patch line, support status and exclusions. For an eligible update, create or update one NextTask/NextProject maintenance item per affected module/component/target; link the version difference, release notes, risks and test requirements. Use a single bot through NextCode to avoid duplicate GitHub and Forgejo proposals. For eligible supported patches, the bot may prepare a NextCode review branch and run authorized isolated CI. Major or policy-changing updates request a human compatibility decision first; a new upstream version alone is not a request to migrate (e.g., Java 27 does not replace Java 25 LTS). Disable auto-merge and deployment, mirror approved review refs through NextCode, and use existing human review/release gates. After verified application, update the documented and runtime versions separately.

Pilot on one Maven or npm module plus one explicitly pinned Core component; verify deduplication, handling of prereleases, stale/offline sources and the no-production-write boundary. This is a platform design, not a configured running automation.

## Maintenance work re-enters the full delivery workflow

An eligible technology or open-source upgrade detected by the version check creates or updates a single NextTask maintenance item, linked to the affected module and a NextProject work package. Route to the documented module maintenance owner when one exists; otherwise use the Orchestrator assignment queue. A version observation alone does not authorize a work package or a repository modification. Once accepted, start a **new NextDeveloper run at Orchestrator → Analyst**, never jump to Developer, test or deployment. For a small eligible patch, any automatically prepared candidate branch or CI result is only evidence; it does not bypass the new run or approval.

The Analyst reads the module's current versioned NextRoadmap analysis, existing design/decisions, last reviewed and actually deployed baseline (where verified), tests and earlier risk approvals. Produce a change-focused analysis revision documenting old and proposed versions, compatibility, security/maintenance motivation, scope, acceptance criteria and rollback. Preserve prior evidence. Then follow the existing review, specialist, independent verification and human release gates for the new exact revision. A role may record why a check is not applicable if the approved workflow allows it; do not silently skip required checks. The previous release keeps running until an authorized, verified replacement is deployed. Update the inventory and close the maintenance item only when the change outcome has been verified and recorded.


## Local adoption evidence and reliable-version policy — 2026-12-04

The human requested reliable current versions across used components and authorized local implementation plus GitHub review branches. Select stable, supported, mutually compatible releases; prefer current LTS for Java/Node, exclude prereleases, pin direct dependencies and immutable images, and record any difference from newest upstream with an owner and exit condition. Verify vendor support again before release. A newer version alone does not prove reliability.

[Technology upgrade roadmap](NextLife-Framework/TECHNOLOGY-UPGRADE-PLAN.md) records eight tested Java 25/Maven 3.10.2 candidates and the central Angular 22 candidate, exact source refs, local results and pending work. Node 26 LTS and stable Nginx 1.30.8 are tested frontend selections. Angular 22 requires TypeScript >=6.0 <6.1, so TypeScript 7 is not a compatible default. Spring Boot 3.5.16 is only the tested Java-25 bridge; 4.2.0 remains the newer framework migration target requiring Spring/Jackson/security/test compatibility work. No indefinite support exception is approved by these author-run checks.

Earlier observed-version tables and institutional source pins retain their historical meaning. NextID/Core, NextHuman provenance, Spring latest-major adoption, comprehensive component security/support inventory and existing PostgreSQL data upgrades remain open with explicit acceptance criteria. No deployed-version claim follows from these PRs.

NextID follow-through: the locked Core tree was verified identical to official Keycloak 26.8.2 and the Java 25 product candidate passed isolated PostgreSQL 18.7 identity smoke checks. The roadmap now covers nine Java runtime candidates. Full vendor/browser/recovery acceptance remains separate; NextHuman canonical-source reconciliation is still unresolved.
