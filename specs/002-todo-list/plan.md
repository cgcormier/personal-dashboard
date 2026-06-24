# Implementation Plan: Todo List

**Branch**: `main` | **Date**: 2026-06-23 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/002-todo-list/spec.md`

## Summary

Build the todo list as an expansion of the existing local dashboard todo module. Keep the feature inside the established TypeScript monorepo pattern: shared schemas define todo validation and response shapes, the Express server owns local SQLite persistence through the existing list-service layer, and the React module view provides capture, edit, completion/reopen, filtering, sorting, due-state display, and delete confirmation. The plan focuses on closing the gap between the current basic todo flow and the new spec requirements without creating a separate task system.

## Technical Context

**Language/Version**: TypeScript on Node.js 20+

**Primary Dependencies**: Vite, React, Express, SQLite driver, Zod, Vitest, Playwright

**Storage**: Local SQLite database through the existing server database and migration layer

**Testing**: Vitest for shared schema and server behavior; Playwright for browser workflow validation

**Target Platform**: Local desktop development environment on Windows first, with browser UI served by the local web app

**Project Type**: Local web application with frontend, backend, and shared schema package

**Performance Goals**: Todo list view remains usable within 2 seconds with at least 100 saved todo items; filtering by status, priority, tag, or timing lets the user identify matching tasks in under 10 seconds during validation

**Constraints**: Local-first; single user; no collaboration, external sync, calendar integration, notifications, or recurring tasks in this feature; preserve existing module registry and list-module conventions where practical

**Scale/Scope**: One todo module, one todo data model, private local API contract, schema/service/UI/test updates, and validation guide

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

The repository constitution is still the default placeholder and does not impose project-specific gates. Global repository instructions apply:

- Read relevant code before editing.
- Keep changes scoped and reviewable.
- Add tests for behavior changes.
- Do not read, print, or summarize secrets.
- Keep documentation honest about implemented behavior versus roadmap.
- Perform a skill update audit after substantial file changes.

Initial gate status: PASS. The plan keeps the feature inside the existing local dashboard architecture, avoids unrelated refactors, and requires schema, server, and browser workflow coverage for behavior changes.

Post-design gate status: PASS. Design artifacts define a bounded local API, data model, and validation flow without adding collaboration, sync, or new infrastructure.

## Project Structure

### Documentation (this feature)

```text
specs/002-todo-list/
|-- spec.md
|-- plan.md
|-- research.md
|-- data-model.md
|-- quickstart.md
|-- contracts/
|   `-- local-api.md
|-- checklists/
|   `-- requirements.md
`-- tasks.md             # Created later by /speckit-tasks
```

### Source Code (repository root)

```text
apps/
|-- web/
|   |-- src/
|   |   |-- modules/
|   |   |   |-- todos/
|   |   |   |   `-- TodosView.tsx
|   |   |   `-- shared/
|   |   |       `-- ListModuleView.tsx
|   |   `-- shared/
|   |       |-- api.ts
|   |       `-- ui.tsx
|   `-- tests/
|       `-- core-lists.spec.ts
`-- server/
    |-- src/
    |   |-- db/
    |   |   `-- migrations.ts
    |   |-- modules/
    |   |   |-- listService.ts
    |   |   |-- todos/
    |   |   |   `-- service.ts
    |   |   `-- registry.ts
    |   `-- routes/
    |       `-- crud.ts
    `-- tests/
        `-- todos.test.ts

packages/
`-- schemas/
    |-- src/
    |   |-- common.ts
    |   |-- index.ts
    |   `-- lists.ts
    `-- tests/
        `-- list-modules.test.ts
```

**Structure Decision**: Use the existing monorepo layout and todo module locations. The todo feature should improve the shared list service and shared list UI only where the behavior is truly reusable by other list modules; todo-specific controls, labels, due-state behavior, and completion/reopen affordances should live in the todo module boundary.

## Complexity Tracking

No constitution violations or complexity exceptions are needed.
