# NextLife Test — one real read-only module

This is a synthetic acceptance profile, **not** a wider Default or institutional
deployment. It requires a NextDesign image built from this reviewed change; the
old Default image cannot show this module. Keep `deploymentMode: "local-default"`
for the ordinary identity-only profile. Use `"local-test-support"` exclusively
on a private HTTPS loopback fixture at `https://nextlife.example.test`. The
fixture uses the separate `test-nextlife-setup` Docker project, disposable
TLS certificates scoped to the test browser, and synthetic users only.

## Exact service fixture

- Portal: reviewed NextDesign test-image digest (to be recorded after CI; do
  not substitute `latest`). Runtime keeps the ordinary Default configuration
  values, sets `deploymentMode` to `local-test-support`, and leaves `moduleId`
  unset. Keep `apiBaseUrl` at `/api`; the Angular interceptor only attaches
  the NextID token to this same-origin API base.
- NextID: `ghcr.io/human-centered-computing/nextid@sha256:c5a46d47dc27b00d83bc063317ad8150f60831197d9a3a76462db81a1b6d0454`.
  Use the generated NextLife test realm `nextlife-local` and portal client
  `nextlife-local-shell`, exact HTTPS portal callback/web origins, and the
  ordinary synthetic credentials. Add a second synthetic user to exercise
  failure. Use no real user, borrowed token or administrator grant.
- PostgreSQL remains the NextID dependency:
  `docker.io/library/postgres@sha256:081f1bc7bd5e143dbb6e487b710bbc27712cdcfaced4c071b8e47349aa1b4171`.
  NextSupport does not need its own database.
- NextSupport: `ghcr.io/human-centered-computing/nextsupport@sha256:11b9c6ca587ee679048b20bd9eb9f120dfcfb1b65140bc04d4c35467778f6f47`.
  Keep its port 8197 internal, on the dedicated test identity network, and
  leave `NEXTSUPPORT_NEXTAI_URL` empty. Set
  `NEXTSUPPORT_ISSUER_URI=https://nextid.example.test/realms/nextlife-local`,
  `NEXTSUPPORT_JWKS_URI=http://nextid:8080/realms/nextlife-local/protocol/openid-connect/certs`,
  `NEXTSUPPORT_INSTITUTION_ID=11111111-1111-4111-8111-111111111111`, and
  `NEXTSUPPORT_AUDIENCE=nextsupport-api`. See the
  [earlier signed synthetic API test](https://github.com/human-centered-computing/nextsupport/actions/runs/48922337904).
- Add an access-token audience mapper to the *synthetic* portal client
  (`oidc-audience-mapper`, `included.custom.audience=nextsupport-api`,
  `access.token.claim=true`, `id.token.claim=false`) and an access-token-only
  static claim mapper (`oidc-hardcoded-claim-mapper`,
  `claim.name=institution_id`, `claim.value=11111111-1111-4111-8111-111111111111`,
  `jsonType.label=String`, `access.token.claim=true`, `id.token.claim=false`).
  Assign `nextid.view` and `nextsupport.view` to only the synthetic guide reader;
  the second user receives `nextid.view` without `nextsupport.view`.
- Permit just this exact local route in the test-only HTTPS gateway:
  ```nginx
  location = /api/nextsupport/online/nextsupport/guides {
    limit_except GET { deny all; }
    proxy_set_header Authorization $http_authorization;
    proxy_pass http://nextsupport:8197;
  }
  ```
  Keep the generic `location /api/ { return 404; }`, and never expose the AI
  answer route or use an external AI provider. Keep the backend public health
  endpoint out of the browser API allowlist.
- Use a runner already authorized to pull the private images. Do not expand
  package visibility or permissions, probe an institution endpoint, expose host
  ports outside loopback, reuse existing volumes or trust stores.

## Browser acceptance

1. Log in to the HTTPS portal with the synthetic guide reader. Home must show
   both NextID and a NextSupport card. Click NextSupport and verify actual
   guide title/excerpt appear from the real authenticated guide API. The pair
   should match the [source-pinned catalogue](https://github.com/human-centered-computing/nextsupport/blob/5f524e0791e53afe4f771e1043d8b179e4b0e406/java-support/src/main/resources/support-catalog.json);
   a rendered card or health endpoint alone is not a pass.
2. Assert one read-only same-origin GET to the exact guide URL; no requests to
   an AI answer route, outside origins, other modules, or any mutation. Try an
   anonymous request directly and confirm it is rejected.
3. Sign out then use the synthetic viewer without the support role. It must
   neither see the card nor open the protected route directly. The API must
   respond with denial when independently called with that account's token.
4. Repeat stock `local-default` with the role in its token: it must still show
   only NextID. Existing institution routes and configs are not modified.
