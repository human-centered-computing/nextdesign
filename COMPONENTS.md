# NextDesign Component Contract

This file defines the minimum contract for reusable NextDesign components. It is implementation-framework neutral.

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

