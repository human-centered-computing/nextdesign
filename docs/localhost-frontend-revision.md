# Reproducible local NextDesign frontend

The NextLife installer can use a sibling NextDesign checkout as the Docker build context. A plain source-mode Compose build from a different or dirty checkout may replace the running local frontend. The marker `source` is not the exact GitHub revision; an HTTP 200 wrapper alone is not proof that the intended application was installed.

For a reviewed NextDesign change:

1. Use a separate clean checkout at the approved GitHub commit. Confirm the full `git rev-parse HEAD` is the expected commit and no inherited edits are present.
2. Build the Dockerfile from that checkout with `--build-arg NEXTDESIGN_REVISION=<full SHA>`. Inspect both the container image ID and its revision label. Use a unique local tag for the candidate and keep the previously running image available for rollback.
3. In the established localhost-only Compose project, select that exact image explicitly and update **only** the `nextdesign` service with `--no-deps --no-build --pull never`. Preserve the existing network, runtime JSON mount, and authentication policy. Do not reconfigure the gateway or identity services to install a frontend.
4. Verify the switch with `scripts/verify-local-revision.sh <full SHA>`, and check the actual signed-in pages and visible design without changing roles. If verification fails, restore the prior frontend image. Normal restarts of the selected container reuse it; source-mode rebuilds or other deployment scripts can still replace it. Keep the explicit clean GitHub image selection in repeat deployment instructions.

This workflow is for `nextlife.localhost`, not a public deployment. Never use a dirty checkout as the source of a GitHub-labelled image. Public assets, backend permissions and data do not become public simply because the frontend is rebuilt.
