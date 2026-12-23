# Technical Debt Register

## Purpose

This document tracks known technical debt, potential defects, architectural limitations, and engineering improvements identified during development of the Climbing Movement Platform.

The goal is to deliver the portfolio release without unnecessary scope expansion while maintaining a clear record of improvements required for the MVP and future releases.

## Priority Definitions

- **High:** Significant impact on correctness, security, reliability, or core functionality.
- **Medium:** Important for maintainability, accessibility, or user experience.
- **Low:** Minor improvements, cleanup, or optimization.

## Active Technical Debt

### TD-001 — Separate Form State and Persisted Movement Types

- **Category:** Data modeling / TypeScript
- **Priority:** Medium
- **Status:** Open
- **Target:** MVP
- **Location:** `MovementTypes.ts`

**Current issue:** The `Movement` type inherits from `MovementFormData`, allowing an empty string as a status for persisted movements.

**Impact:** Frontend types do not accurately distinguish incomplete form data from valid persisted data.

**Proposed resolution:** Define a shared movement status type and allow an empty string only in form state.

---

### TD-002 — Verify Backend Status Validation

- **Category:** Data integrity / Validation
- **Priority:** High
- **Status:** Pending investigation
- **Target:** Portfolio release

**Current issue:** Frontend validation rejects invalid movement statuses, but equivalent backend enforcement has not yet been verified.

**Impact:** Invalid data could potentially be submitted directly through the API if backend validation is insufficient.

**Proposed resolution:** Review backend validation and the Mongoose schema. Test invalid status submissions directly through the API.

---

### TD-003 — Consolidate Repeated Pagination State Updates

- **Category:** Maintainability
- **Priority:** Medium
- **Status:** Open
- **Target:** MVP
- **Location:** `AdminViewMovements.tsx`

**Current issue:** Multiple event handlers repeat the same pagination state update logic.

**Impact:** Duplication increases maintenance effort and the likelihood of inconsistent behavior.

**Proposed resolution:** Extract shared response-handling logic into a reusable function or hook.

---

### TD-004 — Investigate Asynchronous Request Race Conditions

- **Category:** Reliability
- **Priority:** High
- **Status:** Pending investigation
- **Target:** MVP
- **Location:** `AdminViewMovements.tsx`

**Current issue:** Initial data fetching and debounced search requests may overlap.

**Impact:** An older API response could potentially overwrite newer results.

**Proposed resolution:** Investigate request ordering and implement request cancellation or stale-response protection where necessary.

---

### TD-005 — Coordinate Search, Filtering, Sorting, and Pagination

- **Category:** State management / Functionality
- **Priority:** High
- **Status:** Open
- **Target:** MVP
- **Location:** `AdminViewMovements.tsx`

**Current issue:** Table controls make independent API requests without consistently preserving all active query parameters.

**Impact:** Changing one control may reset or conflict with another.

**Proposed resolution:** Establish a unified query state for search, filters, sorting, and pagination.

---

### TD-006 — Improve Loading, Error, and Empty States

- **Category:** User experience / Reliability
- **Priority:** High
- **Status:** Open
- **Target:** MVP

**Current issue:** The Manage Movements page does not comprehensively communicate loading, failed requests, or empty results.

**Impact:** Users may not understand the current application state.

**Proposed resolution:** Implement consistent loading indicators, error messages, empty states, and appropriate recovery actions.

---

### TD-007 — Sortable Header Keyboard Accessibility

- **Category:** Accessibility
- **Priority:** Medium
- **Status:** Open
- **Target:** MVP
- **Location:** `MovementTableHeader.tsx`

**Current issue:** Sorting is implemented through click handlers on table header elements.

**Impact:** Sorting controls are not inherently keyboard accessible.

**Proposed resolution:** Use semantic button elements inside sortable table headers and provide appropriate sorting accessibility attributes.

---

### TD-008 — Table Row Keyboard Accessibility

- **Category:** Accessibility
- **Priority:** Medium
- **Status:** Open
- **Target:** MVP
- **Location:** `AdminViewMovements.tsx`

**Current issue:** Navigation to movement editing relies on clickable table rows.

**Impact:** Keyboard users may be unable to access the same functionality.

**Proposed resolution:** Provide explicit, keyboard-accessible navigation controls.

---

### TD-009 — Search Input Accessible Label

- **Category:** Accessibility
- **Priority:** Medium
- **Status:** Open
- **Target:** MVP

**Current issue:** The movement search input lacks a dedicated accessible label.

**Impact:** Assistive technologies may not adequately communicate the input's purpose.

**Proposed resolution:** Add an appropriate accessible label.

---

### TD-010 — Standardize Movement Names

- **Category:** Data quality
- **Priority:** Medium
- **Status:** Open
- **Target:** MVP

**Current issue:** Movement names use inconsistent capitalization, underscores, and naming conventions.

**Impact:** Inconsistent presentation reduces readability and professionalism.

**Proposed resolution:** Establish a naming convention and review existing movement records.

---

### TD-011 — Remove Obsolete Commented-Out Code

- **Category:** Code quality
- **Priority:** Low
- **Status:** Partially resolved
- **Target:** MVP

**Current issue:** Obsolete implementations and commented-out JSX remain in parts of the codebase.

**Impact:** Unnecessary code increases cognitive load and reduces maintainability.

**Proposed resolution:** Remove obsolete code after confirming that it is no longer needed. Preserve historical implementations through Git rather than source code comments.

## Resolved Technical Debt

| ID     | Description                                                     | Status   |
| ------ | --------------------------------------------------------------- | -------- |
| TD-012 | Replace direct DOM styling with CSS hover rules                 | Verified |
| TD-013 | Remove unnecessary `any` event types from table header handlers | Resolved |
| TD-014 | Remove unnecessary Fragment from MovementTableHeader            | Resolved |
| TD-015 | Separate dropdown display labels from internal values           | Verified |
| TD-016 | Correct incomplete movement status validation message           | Verified |

## Deferred MVP Features

These items represent deferred functionality rather than technical debt.

- Search field selection dropdown.
- Search across additional movement properties.

## Maintenance Guidelines

- Record technical debt when identified.
- Distinguish confirmed defects from issues requiring investigation.
- Assign priorities and target releases.
- Do not mark an issue as resolved until its resolution has been verified.
- Review outstanding technical debt before each release.
- Maintain this document through Git version control.

### Refactor Admin Movement API Query Construction

**Priority:** Medium

**Location:** `src/api/movements/repository.ts`

**Current issues:**

- Query parameters are constructed through manual string concatenation.
- Only the first property of `queryBy` is processed.
- Filtering parameters lack specific TypeScript types.
- Pagination produces redundant query parameters.
- `nextOrPrev` has no dedicated implementation.
- Non-null assertions are used without runtime validation.

**Proposed solution:**

- Use strongly typed query parameters.
- Extract payload properties explicitly using object destructuring.
- Use `URLSearchParams` to construct and encode query strings.
- Support multiple simultaneous filters.
- Remove unused and redundant parameters.
- Verify sorting, filtering, and pagination behavior after refactoring.
