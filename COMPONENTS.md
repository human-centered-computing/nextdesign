# NextDesign Component Contract

This file defines the minimum contract for reusable NextDesign components. It is implementation-framework neutral.

Before creating a local variant, check this contract and reuse the shared pattern for the same task. See [Learn once, use across modules](DESIGN-SYSTEM.md#learn-once-use-across-modules).

## Initial component set

- Button
- Link
- Icon button
- Text input
- Textarea
- Select / combobox
- Checkbox
- Radio group
- Switch
- Date/time input
- File upload
- Form field / validation message
- Alert / inline notice
- Toast / transient notification
- Badge / status
- Card
- Tabs
- Accordion
- Dialog
- Drawer
- Dropdown menu
- Breadcrumb
- Pagination
- Table / data grid
- Empty state
- Loading / progress
- Search
- Language selector
- User/account menu

## Every interactive component must document

- purpose and appropriate use,
- anatomy,
- variants,
- states,
- keyboard behavior,
- focus management,
- accessible name/description behavior,
- validation/error behavior,
- responsive behavior,
- localization/RTL behavior,
- examples of misuse.

## Forms

Forms should:

- keep labels visible,
- identify required fields explicitly,
- place validation messages near the affected field,
- preserve user input after recoverable errors,
- provide an error summary for long or critical forms where useful,
- never rely on placeholder text as the only label.

## Dialogs

Dialogs must have a clear accessible title, intentional initial focus, keyboard containment while open, an obvious close path and focus restoration on close. Avoid dialogs for information that can be presented inline.

## Data tables

Use tables for genuinely tabular relationships. Provide understandable headers, sorting/filter state where applicable, keyboard accessibility for interactive controls and a responsive strategy that does not hide essential meaning.

## Destructive actions

Use explicit action labels such as “Delete project” rather than ambiguous labels such as “OK”. Confirmation should be proportional to impact; high-impact irreversible actions require stronger safeguards.

## Component acceptance

A component is not considered shared-ready until its accessibility, responsive behavior, localization and major interaction states have been reviewed and evidence is linked from a NextDesign work record.

## Search and selection pattern

Use one visual pattern: an accessible label above the field, then input and action on the same row (shared search-action-row styles). The action goes on the right in left-to-right languages and the logical end in right-to-left languages. Enter runs the same search without submitting the surrounding form.

- **Show all / Tümünü göster:** Use for an already authorized browse list, such as units and programs. Display the list initially, narrow it as the user types, and let **Show all** clear the filter. Preserve the current selection unless the user changes it.
- **Search to retrieve / Arama ile getir:** Use for service-backed searches such as an identity directory. Start with no results, wait for the minimum query length, and request results only on **Search / Ara** or Enter. Clear obsolete results and selection if the query changes. Never bulk-enumerate people or display data beyond what selection requires.

Put results below the row and distinguish loading, empty, and error states. Choosing a result does not submit its surrounding form. See the [document picker](docs/DOCUMENT-TRANSFER.tr.md#aramalı-belge-seçici) for keyboard selection and optional paging.
