# NextCode

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Status:** Planned; no independent implementation or deployment is established by this document.

- [Existing NextCode design](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextCode).

## NC-01 — Provider-neutral code and revision management
**What / why:** GitHub repositories, commits, PRs, reviews and releases are the initial source. Separate stable project/revision IDs from provider IDs, preserve independent product repositories, and expose evidence to NextDeveloper/NextContribution.
**Acceptance:** Verify history and exact revision mapping, author versus uploader distinction, reviewed PR and rollback without overwriting independent local changes.

## NC-02 — Local continuity (deferred)
**What / why:** Evaluate local Docker/Forgejo backend with [NextDeveloper ND-09](../NextDeveloper/README.md#nd-09--docker-local-git-continuity-deferred); later synchronization with GitHub, not replacement.
**Acceptance:** Restore Git and LFS, authorized metadata, independently build/test offline, reconcile divergent histories through reviewed PR; record backup and recovery tests. No installation authorized.
