# NextDesign Design System

This document defines the shared design foundation for Human-Centered Computing products that adopt NextDesign. Product repositories remain responsible for implementation and product-specific assets.

## Principles

1. **Human benefit first** — optimize for understandable, useful and safe outcomes rather than visual novelty.
2. **Accessible by default** — accessibility is a design requirement, not a later audit step.
3. **Consistent, not identical** — shared patterns should reduce cognitive load while allowing justified product-specific variation.
4. **Evidence over preference** — important design decisions should reference user needs, task analysis, usability evidence or explicit constraints.
5. **Progressive disclosure** — show the minimum information needed for the current task and reveal complexity when required.
6. **Reversible actions** — destructive or high-impact operations require clear consequences, confirmation where justified, and recovery paths where feasible.
7. **Multilingual from the start** — layouts must support English, Turkish, German and Arabic, including RTL behavior for Arabic.
8. **Privacy by design** — interfaces should request and expose only the information required for the task.

## Layers

NextDesign uses four layers:

- **Foundations**: color roles, typography, spacing, radii, elevation, motion and layout.
- **Tokens**: implementation-neutral semantic values described in [TOKENS.md](TOKENS.md).
- **Components**: reusable interaction building blocks described in [COMPONENTS.md](COMPONENTS.md).
- **Patterns**: task-level compositions such as authentication, forms, search, feedback, approval and result presentation.

## Learn once, use across modules

For a workflow that already exists, reuse the shared component or pattern before building a module-specific variant. The same intent should have the same label, placement, input behavior, keyboard alternative, and outcome. A module can set its own eligibility rules, but must not silently change the meaning of the action.

When something genuinely new is needed, define it as a shared pattern first, document the decision, and verify it in the modules that adopt it. Layout can adapt to screen size and context without changing how the task works.

The [document transfer pattern](docs/DOCUMENT-TRANSFER.tr.md) applies this rule to search, preview and drag-and-drop in NextStorage, Tools and NextApprove.

## Required design states

Interactive components must define, where applicable:

- default
- hover
- focus-visible
- active
- selected
- disabled
- loading
- success
- warning
- error
- empty

Do not encode status with color alone.

## Responsive model

Design mobile-first and validate at representative narrow, medium and wide widths. Components must reflow without loss of functionality, clipped essential content or forced horizontal scrolling except for data structures where an accessible alternative is provided.

## Localization

English is the canonical specification language. Turkish, German and Arabic are supported product languages.

Designs must account for:

- text expansion,
- locale-aware dates, numbers and names,
- RTL mirroring for Arabic where appropriate,
- icons that retain meaning across cultures,
- no meaning embedded only in images containing text.

## Governance

A shared component or token change should include:

- problem and affected products,
- rationale and evidence,
- accessibility impact,
- localization impact,
- migration impact,
- reviewer and accountable human,
- version/revision reference.

No design artifact by itself authorizes implementation, deployment or collection of personal data.
