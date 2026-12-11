# NextDesign · Shared shell and module screen delivery

[English](WORKFLOW.md) · [Türkçe](WORKFLOW.tr.md) · [Module page](../README.md)

NextDesign owns the shared frontend shell, theme and application screens. A route is not proof that its independent backend is installed or permitted.

![Workflow stages and stop condition](../assets/workflow.en.svg)

## Algorithm

1. **Choose the module screen or shared part.** Decide whether the change belongs to a module screen, shared shell, theme package or independent native frontend. Identify the affected routes.
2. **Use shared tokens and locale behavior.** Reuse design tokens, navigation and locale fallback. Ensure text and focus do not depend on one visual mode.
3. **Review behavior before packaging.** Exercise keyboard, focus, responsive layout, contrast and RTL at the changed routes. Record observed results and unsupported cases.
4. **Map presentation to runtime truth.** Treat menu capability, permissions, not installed, disabled, unavailable and healthy as separately evidenced states. A placeholder is not an active service.
5. **Build, record and propose release.** Record exact source revision and checks. Build the frontend artifact independently; promotion or rollout is a separate authorized step.

## Stop conditions

If focus, readability, ordered RTL layout or route behavior cannot be verified, do not claim accessibility compliance. If a backend is not installed or unavailable do not advertise it as active.

## Proposed acceptance checks

- Switch supported responsive widths and navigate the target screen using a keyboard.
- Review right-to-left layout with the selected locale and a focus path.
- Check a routed screen with an unavailable service and report the actual state.

This documentation change is not evidence of a new runtime test or deployment.

## Sources and scope

- Reviewed `main` commit: `20aa8d47751c8384aebddf83b8f27b05b9084687`.
- [Frontend release](FRONTEND-RELEASE.md)
- [NextLife](https://github.com/human-centered-computing/nextlife)
