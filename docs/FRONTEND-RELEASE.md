# Central frontend build and release

NextDesign owns frontend implementation for NextLife. Backend repositories continue to own data, business rules and APIs. `nextlife/frontend` is a retained migration archive. Do not edit that copy to change production screens.

| Path | Responsibility |
| --- | --- |
| `src/app/nextdesign` | Shared shell, theme, navigation and four-language UI |
| `src/app/pages` | Portal home and Theme Studio |
| `platform/src/app/features` | Working NextLife application screens and API integrations |
| `platform/src/app/core` | Validated NextID session, refreshed bearer tokens, permissions and translations |
| `native/nextdeveloper`, `native/nextcontribution`, `native/nextledger` | Existing independent screens, retaining their native API/session implementations |
| `packages/theme` | Shared tokens and reusable styles |

## Local verification

```sh
npm ci
CI=true npm test
CI=true npm run build
docker build --build-arg NEXTDESIGN_REVISION=$(git rev-parse HEAD) -t hcc/nextdesign-ui:local .
```

CI mode disables Angular's local LMDB cache, which crashes with the installed Node/macOS combination in this workspace. Font inlining is disabled so that building does not depend on a Google Fonts request. System fonts remain available offline.

## Publishing and automatic deployment

`.github/workflows/frontend.yml` tests pull requests. A successful main-branch build publishes an AMD64/ARM64 image to `ghcr.io/human-centered-computing/nextdesign-frontend:sha-<commit>`. The deployment uses its immutable SHA-256 digest. Never deploy a mutable `latest` tag.

Automatic deployment requires a trusted self-hosted runner labeled `nextlife-harran`, Docker access, GHCR access, and a maintained NextConfig checkout on that host. Set repository variables `NEXTCONFIG_ROOT` to its absolute path and `NEXTDESIGN_AUTO_DEPLOY=true`. The deployment environment is `harran-frontend`; its protection rules still apply. Keep the runner dedicated to trusted main-branch work. Publishing uses the repository's GitHub token; the deploy job logs in to GHCR with that token.

The runner calls `nextconfig/scripts/release-frontend.py`. That script verifies the immutable image's source/revision labels and embedded frontend metadata, builds every active institution wrapper first, updates only running `ui` services, checks health and exact frontend revision, and writes `deployment/frontend.lock.json`. Backend services, databases and volumes are outside its commands. On failure it restores previous environment files and exact previous frontend image IDs. A file lock prevents overlapping releases.

The first release is intentionally recorded as `awaiting-first-published-release` in NextConfig until an actual verified image is deployed. This code alone does not register a runner or enable repository variables.

## Themes and external applications

The portal serves `/api/nextdesign/theme` and `/api/nextdesign/theme.css` from the released manifest. Native screens consume the manifest with bundled fallback tokens. Personal Theme Studio changes remain browser preferences; institution-wide defaults require a source change and release. Existing tabs receive updated defaults on reload or explicit theme synchronization. Native screens adopt the shared shell through `native-shell.js` while preserving existing application forms, element IDs and backend integrations. `packages/theme/application.scss` normalizes the inner Angular and native application surfaces.

The active NextCode/Forgejo service consumes `forgejo.css` through its custom header template. Keycloak administration, NextDocs native service, NextMessage native service and other external product administration interfaces retain their existing product themes; the corresponding NextLife portal pages use the shared frontend.

## Initial migration checks

Production Angular bundling, shared-auth integration tests and existing application tests must pass before publication. Docker/native-wrapper and live OIDC verification must run on a Docker-enabled host; the editing sandbox cannot access the host Docker socket.

## Complete local frontend update

Run `bash nextconfig/scripts/apply-local-frontend.sh` from the parent workspace. The script builds the current NextDesign checkout once, validates its local version metadata and updates every running frontend consumer. A separately deployed NextLedger UI is adopted under its existing Compose project name. NextCode gets a theme-only custom header, preserving existing customization and its running server configuration. Inactive applications are not started. Existing tabs must reload to load updated scripts. The native layout adapters preserve application form IDs and controls; they do not grant or remove any permissions.

Local releases are explicitly labeled `local-pilot`, separate from published immutable images. Published release validation continues to reject mutable tags. Docker access is required; source preparation and browser previews do not imply runtime deployment.
