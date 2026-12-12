# NextMonitor installed module controls

These controls are **off by default**. Keep `features.nextMonitorInstalledLifecycle`
unset unless your installation has all of the following:

1. A reviewed host broker, reachable through the same-origin
   `/api/nextmonitor/installed` gateway routes. Do not expose Docker to
   the frontend or the gateway.
2. A trusted Setup-owned mapping of exact installed optional targets, plus
   a NextRole grant scoped to that specific module and action. Viewing a
   module is not permission to change it.
3. A staging test with the institution's real NextID, NextRole, gateway and
   broker. Check that a viewer cannot start or stop a target, a manager
   cannot affect any core/unknown target, and cancellation never applies a
   change.

The UI reads a verified status only for the expanded optional module card.
It displays an explicit module/action review before sending the one-use
confirmation. Missing, denied, expired and unverified responses do not
produce a successful display or trigger an automatic retry. This UI change
does not add a gateway, a broker, a grant, or a runtime deployment.

The control preserves the separate isolated test card. The optional allowlist
must match the host broker's reviewed list; a new catalog entry cannot add a
target on its own.
