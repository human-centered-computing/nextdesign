# NextNotify in the central frontend

This change ports the tested NextNotify center/source-acknowledgement contract into the current NextDesign provider. The existing shell activity drawer and badge use one authenticated NextNotify service. The center lives at /nextnotify, reuses shared styles/EN/TR/DE/AR and routes exact source tickets through NextSupport. Preview does not mark read. Successful authorized source responses return a signed receipt; only then does the browser acknowledge. The existing slide drawer traps and restores keyboard focus; no second shell drawer.

Requires NextNotify PR #1 and NextSupport PR #2. Configure NEXTNOTIFY_API_URL on the shared network and NextID audience/tenant/roles. Institution deployment belongs in NextConfig. NextSupport remains software evaluation intake; NextResult owns outcome assessment. External channels and scheduling remain future scope. No production rollout or human benefit measurement is claimed.

This repository is the canonical frontend provider, superseding NextLife PR #10 as the deployment target. The latter remains an optional compatibility branch and must not be used to override the central NextDesign image.
