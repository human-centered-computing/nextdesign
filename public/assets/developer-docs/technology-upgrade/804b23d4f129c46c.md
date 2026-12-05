# Technology upgrade roadmap — 2026-12-04

Status: local source migrations merged and deployed on the authorized computer; independent acceptance remains separate. See [installed evidence and synchronization](./SYNCHRONIZATION-2026-12-04.md).
Canonical language: English. Maintainer roles below do not imply assigned reviewers.

## Current local result

The authoritative installed record is [INSTALLED-COMPONENTS.json](./INSTALLED-COMPONENTS.json). The nine Spring applications now use Boot 4.2.0; the shared UI is deployed from merged NextDesign PRs #8 and #9. Earlier candidate hashes, startup results and provisional limitations below remain dated history and are superseded for installed-version claims by [the final synchronization record](./SYNCHRONIZATION-2026-12-04.md).

## Authorized scope and purpose

The requesting human asked to inspect NextRoadmap and its portal, replace old structures such as Java 21 according to [Software Standards](../SOFTWARE-STANDARDS.md), create a roadmap, implement locally and update GitHub. They clarified there is no live server for this task and tests may run on their computer, then requested the most reliable current versions across used components. This authorizes the scoped local changes and review branches below; it does not establish independent approval or deployment.

Keep people able to build, test and maintain the same source consistently. Success means reproducible compatible builds, existing authorization regressions passing and recoverable upgrades; a version bump alone is not measured human benefit.

## Selection rules

Select stable vendor-supported releases, favor current LTS for Java/Node, and verify the whole dependency combination. Exclude alpha, beta, milestone, RC and development tags. Pin exact direct dependencies, lock transitive dependencies and pin container digests. Preserve the distinction between prior institutional pins, candidate source, local test runtime and installed deployments.

Newest upstream and newest tested compatible selection may differ. Every gap needs an explicit reason, owner role and exit criterion; never silently label a bridge as latest upstream. Before release recheck security advisories, vendor support and these dated observations. Do not override individual Spring BOM dependencies to arbitrary newest versions without compatibility evidence.

## Sequence and acceptance

| Phase | Work | Current state | Acceptance / accountable role |
| --- | --- | --- | --- |
| P0 | Exact source inventory and applicable standards | Inspected selected Java products, central frontend, NextRoadmap and existing institutional inventory | Preserve exact refs and identify uninspected services; NextArchitecture / module maintainers |
| P1 | Java 25 LTS, Maven 3.10.2, compatible Spring; align POM/Docker/CI | Nine applications deployed on Java 25 / Spring 4.2 after 181 tests; NextID seven synthetic checks passed (full vendor suite excluded) | Existing tests pass, same toolchain in CI, no authorization regression; module maintainers + independent reviewer |
| P2 | Shared Angular 22 migration with Material/CDK, TypeScript 6, Node 26 LTS, stable Nginx | Official migrations applied; 112 frontend tests, native tests and production bundle passed in Linux Docker; final image smoke recorded separately | Shared route/auth/localization/RTL acceptance and exact image evidence; NextDesign maintainer |
| P3 | Framework/Core migration | Spring 4.2/Jackson 3 deployed; NextHuman canonical source merged; NextID Java 25 smoke passed | Independent acceptance / full vendor suite remain; module maintainers + NextOpenSource |
| P4 | Database upgrade and recovery | Active existing majors retained and patched to 16.16 / 17.12; same data volumes, backups restored in isolation | Extension support, representative synthetic dataset, 17→18 dump/restore or pg_upgrade rehearsal, integrity comparison, rollback/recovery; NextDevOps + database maintainer |
| P5 | Full component security/support inventory and release | Open | Resolved lock/BOM/SBOM, current advisories, supported selections, authorized browser flows, independent acceptance, reviewed institutional source locks; NextSecurity + maintainers |

## Selected local combination and remaining differences

| Component | Tested candidate / selection | Upstream / compatibility evidence | Remaining boundary |
| --- | --- | --- | --- |
| JDK/JRE | Temurin 25.0.5.1 LTS, runtime build +2 | [Temurin support](https://adoptium.net/support/) | Java 27 is non-LTS; preserve Java 25 platform target |
| Maven | 3.10.2 in immutable Docker build | [Official downloads](https://maven.apache.org/download.cgi) | CI must execute the pinned Docker stage, not an unspecified hosted Maven |
| Spring Boot | 4.2.0 installed across nine applications | Spring 7 / Jackson 3 migration and 181 existing tests passed | Independent acceptance remains; earlier 3.5 bridge records are historical |
| Angular core / compiler | 22.3.2 | [Release](https://github.com/angular/angular/releases/tag/v22.3.2) | Shared UI and routes must be reviewed together |
| Angular CLI / build | 22.3.0 | npm published metadata at check date | CLI and core patch versions need not have identical numbers |
| Material / CDK | 22.3.2 | Official ng update migrations | Keep component packages together |
| TypeScript | 6.0.3 | [Angular compatibility](https://angular.dev/reference/versions) requires >=6.0 <6.1 | TypeScript 7.0.2 is newer but outside Angular 22's supported range |
| Node.js | 26.14.0 LTS, pinned 26-alpine image | [Release status](https://nodejs.org/en/about/previous-releases) and actual container version | Node 27 Alpha excluded |
| Nginx | stable-alpine image by immutable digest | [Stable release page](https://nginx.org/en/download.html) lists 1.30.8 | Final image smoke / actual runtime version recorded with frontend evidence |
| keycloak-js | 26.2.5 | npm registry / exact lock | Distinct from Keycloak server version |
| tslib / Sass | 2.9.1 / 1.108.2 | npm registry / exact lock | Native macOS Sass embedded runtime crashed; authoritative tests ran in Linux Docker |
| jsdom / Vitest | 31.0.1 / 5.1.2 | npm registry / Angular build peer compatibility | Both verified with Node 26 |
| PostgreSQL | 16.16 / 17.12 installed on retained existing majors | [Supported versions](https://www.postgresql.org/support/versioning/); 19.0 is newer | Future major migration requires a separate recovery/extension rehearsal |

Frontend direct dependencies are exact and its lockfile records all resolved npm packages. Compatible npm audit fixes removed three detected dependency findings; subsequent audit returned zero known findings. That is a dated npm database result, not a guarantee of absence of vulnerabilities. Maven dependencies still follow the selected tested Spring BOM; a complete Java/container vulnerability audit is pending.

## Actual Java evidence

| Module | Source baseline | Candidate / PR | Local verify | Runtime smoke |
| --- | --- | --- | --- | --- |
| nextvoice | `e796dee3434ec32e299820d39aed14efdf751ed2` | [2660aec](https://github.com/human-centered-computing/nextvoice/pull/3) | 41 tests passed | Java 25.0.5.1; health UP; PostgreSQL 18.7 |
| nextorg | `6cf8c2656944c60586d80197e7936848ea1815e9` | [8045ab6](https://github.com/human-centered-computing/nextorg/pull/2) | 19 tests passed | Java 25.0.5.1; health UP; PostgreSQL 18.7 |
| nextproject | `4b12cb3f1890508c54e7c332fb9a93671cd09940` | [49cea0d](https://github.com/human-centered-computing/nextproject/pull/3) | 5 tests passed | Java 25.0.5.1; health UP; PostgreSQL 18.7 |
| nextresult | `971ba1ba1393bf434d97e9da9191f6333cd63625` | [b7227ff](https://github.com/human-centered-computing/nextresult/pull/2) | 6 tests passed | Java 25.0.5.1; health UP; PostgreSQL 18.7 |
| nextai | `44835c120856bd69a48961cb6d4158601d502120` | [683e1b3](https://github.com/human-centered-computing/nextai/pull/3) | mvn verify passed | Java 25.0.5.1; health UP |
| nextdeveloper | `93d2cad8e0ffa29fc66cb0c0459349fe9acd9be9` | [d235b8f](https://github.com/human-centered-computing/nextdeveloper/pull/16) | 66 tests passed | Java 25.0.5.1; health UP; PostgreSQL 18.7 |
| nextcontribution | `c442747e9989eff7f865be0c0fca4b2a5c2e61b4` | [b8f550d](https://github.com/human-centered-computing/nextcontribution/pull/4) | 12 tests passed | Java 25.0.5.1; health UP; PostgreSQL 18.7 |
| nextlog | `efc547a0822d7206f1096beb54cc3ac8e50972fc` | [732c12f](https://github.com/human-centered-computing/nextlog/pull/2) | 5 tests passed | Java 25.0.5.1; health UP; PostgreSQL 18.7 |

The seven database-backed images applied their existing migrations to distinct fresh synthetic PostgreSQL 18.7 databases. NextAI is database-independent. All eight health endpoints returned UP. Temporary containers/network were removed; PostgreSQL used tmpfs, no host ports were published, and the Docker network was internal. No existing database volume or institution deployment pin was changed.

Checks are author-run local technical evidence. They do not constitute independent review, a full cross-module authenticated test, deployment provenance or demonstrated human benefit.

## Explicit outstanding exceptions

- **NextID / Keycloak 26.8.2:** selected server version is already the recorded latest, but Core and product build/runtime still use Java 21 and the listener emits Java 17 bytecode. Do not conflate build JDK, bytecode target and server runtime. Owner role: NextID/Core maintainer. Exit: verify supported JDK/Quarkus/Core combination, build locked Core plus listener, test synthetic login/token/session/logout and theme behavior, preserve lock provenance, then update pins. This initial question was later resolved by the local candidate below; full vendor/browser/recovery acceptance remains pending.
- **NextHuman:** standalone default branch contains no Java build at this observation, while Java 21 appears in a NextCode snapshot. Owner role: NextHuman/NextCode maintainer. Exit: identify canonical product ref, preserve history and test that exact source before replacing the institutional pin. Do not edit a hosting snapshot as if it were the independent product.
- **Spring 4.2:** owner role: affected module maintainers / NextArchitecture. Exit: migrate modular starters, Jackson 3 serialization/security limits, Spring Security 7 and test imports, run regression/integration/recovery checks. 3.5.16 remains a bridge, not a completed latest-major migration.
- **Other services / Core components:** sampled planning records are not a complete installed system SBOM. Owner roles: NextOpenSource / NextConfig maintainers. Exit: enumerate every installed service, source lock, image digest and resolved dependency; include Forgejo, Python-based services, database extensions and native UI images. Record latest compatible supported versions and evidence rather than assuming absent manifests mean absent software.

## Review and rollback

Each PR keeps source and evidence together; reconcile the corresponding module analysis before acceptance. This work was manually performed with AI assistance, not executed by or approved through a NextDeveloper run. A maintenance run must enter Orchestrator → Analyst under the existing workflow, preserving these candidate checks as evidence; never backdate approvals.

For new isolated instances, revert to the previous reviewed image/source if acceptance fails. For existing databases, require a tested backup/restore plan before changing major versions; keep the old volume immutable until acceptance and never point an old data directory at a new major image. Capture recovery result separately from empty-database startup. Human release and independent review gates stay in place.

## Portal integration

The central NextDesign NextRoadmap page gains localized labels in EN/TR/DE/AR linking to standards and this roadmap. The documents are English and links state EN. Existing catalog maturity, access guards and analysis mappings are preserved. Private repository access remains GitHub-enforced; no analysis content or credentials are copied into public frontend assets. Links to this new main-branch document become available after the documentation PR is merged; coordinate the documentation and UI releases.


## Central frontend review candidate

[NextDesign PR #7](https://github.com/human-centered-computing/nextdesign/pull/7), source `c497aca8084457188514f2c202cef873d7fea89f`, based on `4631ac3c9e96a936c102e4e419dfcbcef1ef0206`. See its `docs/TECHNOLOGY-MIGRATION.md` for test environment, exact versions and limitations.

## Reproduce isolated startup checks

Build the listed candidate product images as `nextroadmap-check/<lowercase-module>:java25` using the candidate Dockerfiles. Place the NextOrg checkout under `<workspace>/nextorg`, then run `python3 scripts/verify-java25-images.py --workspace <workspace>` from this repository. The script uses only uniquely named disposable containers, a fresh internal network and a tmpfs PostgreSQL 18.7 database; it publishes no host ports. It writes local smoke results and removes resources in a finally block. The [recorded result](JAVA25-SMOKE-RESULTS.json) comes from the tested local candidate images, not institutional services.

## Resolved Java runtime inventory

[Local runtime JAR inventory](LOCAL-RUNTIME-JARS.json) lists the packaged libraries actually extracted from the eight tested Spring application archives plus the NextID vendor distribution, Maven coordinates where embedded, and the corresponding local immutable image IDs. It is an author-built candidate snapshot, not deployed provenance, a full OS SBOM or a completed CVE/support audit. Framework-BOM compatibility and per-component security review remain separate acceptance gates.

## Remaining container follow-through

NextDeveloper and NextContribution product-specific UI wrappers also use pinned stable Nginx 1.30.8 and passed isolated health/root/native asset checks. NextDeveloper's credential-free runner uses pinned Python 3.15.2, with all four existing runner tests passing, including the exact read-only/network-none CI invocation. The API image keeps its vendor-managed Ubuntu Python package; it is not relabeled as Python 3.15. Third-party Core build dependencies remain the vendor's locked selection until that Core is reviewed as a whole.

## NextID follow-through after the initial batch

Official Keycloak configuration documentation supports Java 25 and PostgreSQL 18. The exact official 26.8.2 tree matched the reviewed Core lock, so the source was built without vendor modifications. [NextID PR #5](https://github.com/human-centered-computing/nextid/pull/5) adds pinned Java 25/Maven 3.10.2 build/runtime images and a reproducible official-Python client smoke script. Core's 53-module build and product listener/optimized build succeeded. The vendor command skips upstream tests; do not include these as passed Java unit tests.

Final readiness and seven synthetic identity checks passed on Java 25.0.5.1/PostgreSQL 18.7: discovery, JWKS, password login, login HTML, unauthenticated-admin denial, refresh and logout-refresh rejection. That makes nine Java product runtime candidates, eight using a database. Existing PostgreSQL 16 data is unchanged. Full vendor tests, browser/mobile/RTL/themes, audit delivery and database recovery remain open. The listener's Java 17 bytecode target preserves vendor SPI compatibility and does not mean the server runs on Java 17. The earlier NextID exception is superseded only for the local build/runtime candidate.
