# NextDesign Tokens

NextDesign uses semantic tokens so products can change visual themes without changing the meaning of UI decisions.

## Token hierarchy

Use three levels when implementation begins:

1. **Primitive tokens** — raw palette, spacing and type values.
2. **Semantic tokens** — meaning such as `text.primary`, `surface.default`, `border.focus`, `status.danger`.
3. **Component tokens** — optional aliases for a specific component when semantic tokens are insufficient.

Product code should prefer semantic tokens over primitives.

## Required semantic groups

### Color

- `surface.default`
- `surface.subtle`
- `surface.raised`
- `text.primary`
- `text.secondary`
- `text.inverse`
- `border.default`
- `border.strong`
- `border.focus`
- `action.primary`
- `action.primary.hover`
- `action.secondary`
- `status.info`
- `status.success`
- `status.warning`
- `status.danger`

Exact color values are intentionally not fixed here until contrast validation and visual identity approval are completed.

### Typography

Define semantic roles rather than product-specific font sizes:

- `type.display`
- `type.heading.1`
- `type.heading.2`
- `type.heading.3`
- `type.body`
- `type.body.small`
- `type.label`
- `type.code`

Each role must specify family/fallbacks, size, weight, line height and letter spacing.

### Spacing

Use a constrained spacing scale and map layouts/components to semantic spacing roles:

- `space.2xs`
- `space.xs`
- `space.sm`
- `space.md`
- `space.lg`
- `space.xl`
- `space.2xl`

### Shape and elevation

- `radius.sm`, `radius.md`, `radius.lg`, `radius.full`
- `elevation.0`, `elevation.1`, `elevation.2`, `elevation.3`

Elevation must not be the only way to communicate hierarchy.

### Motion

- `motion.fast`
- `motion.normal`
- `motion.slow`
- `motion.easing.standard`

Respect reduced-motion preferences. Motion must communicate state or continuity, not block task completion.

## Theme requirements

Any light/dark or institutional theme must preserve semantic meaning and validated contrast. A theme may alter primitives, but shared semantic token names must remain stable unless a reviewed breaking change is approved.

