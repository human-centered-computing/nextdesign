# NextCode-Core integration

Targets Forgejo v17.0.2 registered in `nextopensource/Core/NextCode-Core/source`
at commit `eea4b0052f24f5ee986b46c00ebf30bdbbf654cb`. The existing pinned rootless
image and data volumes are retained. No upstream fork or database migration is
needed for this interface change.

Core's `templates/base/head.tmpl` exposes `custom/header`; the mounted header
loads NextDesign's theme and Forgejo shell adapter. Native repository views,
diffs, issue forms, authentication and permissions remain owned by Core.
Module links do not grant access. Application customization stays outside the
upstream source submodule.

The adapter adds module navigation, filtering and a mobile drawer with Escape
support. Shared tokens and surfaces come from `packages/theme/forgejo.scss`.
Publish assets and reapply the header with NextConfig's
`scripts/apply-local-frontend.sh`. Validate native views before upgrading Core.

Application shell ownership: NextCode/custom/templates and NextCode/custom/public.
NextDesign supplies forgejo.css only. Native menu links are reused from Core.
