# Tasks: Todo List

**Input**: Design documents from `/specs/002-todo-list/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/local-api.md, quickstart.md

**Tests**: Included because the feature plan and quickstart require schema, server, and browser workflow validation.

**Organization**: Tasks are grouped by user story so each story can be implemented and validated independently.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify existing local app scaffolding and ignore patterns before implementation.

- [ ] T001 Verify Node/TypeScript ignore patterns in .gitignore cover node_modules/, dist/, build/, *.log, and .env*
- [ ] T002 Confirm existing todo source and test files named in specs/002-todo-list/plan.md are present before editing

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Align shared todo contracts and persistence behavior used by all stories.

**CRITICAL**: No user story work can begin until this phase is complete.

- [ ] T003 Update todo schema priority/status/filter/sort validation in packages/schemas/src/lists.ts
- [ ] T004 [P] Add shared todo schema coverage for blank titles, optional fields, priorities, filters, and sorting in packages/schemas/tests/list-modules.test.ts
- [ ] T005 Extend todo list query parsing for priority, tag, timing, sort, limit, and offset in apps/server/src/routes/crud.ts
- [ ] T006 Extend todo persistence filtering and ordering support in apps/server/src/modules/listService.ts
- [ ] T007 Update todo service defaults and status transition handling in apps/server/src/modules/todos/service.ts
- [ ] T008 Add or verify SQLite todo indexes for status, priority, due date, and updated date in apps/server/src/db/migrations.ts

**Checkpoint**: Foundation ready - user story implementation can now begin.

---

## Phase 3: User Story 1 - Capture tasks quickly (Priority: P1) MVP

**Goal**: Create todo items from the todo list view with a title-only fast capture path and clear blank-title handling.

**Independent Test**: Add several tasks from an empty list and confirm each appears immediately in the active list; blank title attempts are blocked.

### Tests for User Story 1

- [ ] T009 [P] [US1] Add server tests for title-only create and blank-title rejection in apps/server/tests/todos.test.ts
- [ ] T010 [P] [US1] Add browser workflow coverage for fast capture and blank-title feedback in apps/web/tests/core-lists.spec.ts

### Implementation for User Story 1

- [ ] T011 [US1] Implement title-only todo creation defaults and validation in apps/server/src/modules/todos/service.ts
- [ ] T012 [US1] Add fast-capture title input, submit handling, and blank-title feedback in apps/web/src/modules/todos/TodosView.tsx
- [ ] T013 [US1] Ensure active todo list rendering and empty state are correct in apps/web/src/modules/todos/TodosView.tsx

**Checkpoint**: User Story 1 is fully functional and testable independently.

---

## Phase 4: User Story 2 - Manage task progress (Priority: P1)

**Goal**: Complete, reopen, edit, and delete tasks while keeping completed history distinct from permanent removal.

**Independent Test**: Create a task, edit details, mark it complete, view completed history, reopen it, then delete it after confirmation.

### Tests for User Story 2

- [ ] T014 [P] [US2] Add server tests for complete, reopen, edit, archive/history separation, and delete in apps/server/tests/todos.test.ts
- [ ] T015 [P] [US2] Add browser workflow coverage for complete, completed view, reopen, edit, and delete confirmation in apps/web/tests/core-lists.spec.ts

### Implementation for User Story 2

- [ ] T016 [US2] Implement completedAt set/clear behavior for complete and reopen in apps/server/src/modules/todos/service.ts
- [ ] T017 [US2] Add todo update and delete UI flows with confirmation in apps/web/src/modules/todos/TodosView.tsx
- [ ] T018 [US2] Add active, completed, and all status view controls in apps/web/src/modules/todos/TodosView.tsx

**Checkpoint**: User Stories 1 and 2 both work independently.

---

## Phase 5: User Story 3 - Focus the active list (Priority: P2)

**Goal**: Filter and sort tasks by status, priority, tag, and timing so matching active work is easy to find.

**Independent Test**: Create tasks with different statuses, priorities, tags, and target dates; confirm each filter and sort mode shows the expected subset and order.

### Tests for User Story 3

- [ ] T019 [P] [US3] Add server tests for priority, tag, timing, and sort query parameters in apps/server/tests/todos.test.ts
- [ ] T020 [P] [US3] Add browser workflow coverage for status, priority, tag, timing filters, and sort modes in apps/web/tests/core-lists.spec.ts

### Implementation for User Story 3

- [ ] T021 [US3] Implement server-side priority, tag, timing, and sort behavior in apps/server/src/modules/listService.ts
- [ ] T022 [US3] Add priority, tag, timing, and sort controls in apps/web/src/modules/todos/TodosView.tsx
- [ ] T023 [US3] Keep query parameter construction for todo filters consistent in apps/web/src/modules/todos/TodosView.tsx

**Checkpoint**: User Story 3 works without breaking P1 flows.

---

## Phase 6: User Story 4 - Preserve task context (Priority: P3)

**Goal**: Persist and display optional notes, tags, priority, and target timing without making capture heavy.

**Independent Test**: Add optional details to a task, refresh or reopen the todo list, and confirm all details and timing state remain visible.

### Tests for User Story 4

- [ ] T024 [P] [US4] Add server tests for optional notes, tags, priority, due date persistence, and timing state in apps/server/tests/todos.test.ts
- [ ] T025 [P] [US4] Add browser workflow coverage for optional details persistence and due-state visibility in apps/web/tests/core-lists.spec.ts

### Implementation for User Story 4

- [ ] T026 [US4] Add optional notes, priority, tags, and due date editor fields in apps/web/src/modules/todos/TodosView.tsx
- [ ] T027 [US4] Display tags, priority, notes, due date, and derived timing state in apps/web/src/modules/todos/TodosView.tsx
- [ ] T028 [US4] Ensure todo optional field persistence maps consistently through packages/schemas/src/lists.ts and apps/server/src/modules/todos/service.ts

**Checkpoint**: User Story 4 preserves todo context across reloads.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Validate the whole todo workflow and keep docs honest.

- [ ] T029 [P] Update specs/002-todo-list/quickstart.md if final commands or field labels differ from the implementation
- [ ] T030 Run npm run test and fix todo-related failures
- [ ] T031 Run npm run playwright and fix todo workflow failures
- [ ] T032 Review implemented todo behavior against specs/002-todo-list/spec.md and specs/002-todo-list/contracts/local-api.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion - blocks all user stories.
- **User Stories (Phase 3+)**: Depend on Foundational completion; implement in priority order for a single agent.
- **Polish (Phase 7)**: Depends on all selected user stories being complete.

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational - no dependency on other stories.
- **User Story 2 (P1)**: Can start after Foundational; uses created todos from US1 for validation.
- **User Story 3 (P2)**: Can start after Foundational; benefits from US1/US2 data and controls.
- **User Story 4 (P3)**: Can start after Foundational; expands item details used by US2/US3.

### Within Each User Story

- Tests are written before corresponding implementation tasks.
- Schema and service behavior precede UI integration where API behavior is required.
- Story checkpoints validate each user story independently before moving on.

### Parallel Opportunities

- T004 can run in parallel with server route/service inspection after T003 is understood.
- Test tasks marked [P] within each user story touch different validation surfaces and can run in parallel.
- UI-only tasks and server-only tasks in later stories can be split across developers after Phase 2.

---

## Parallel Example: User Story 3

```text
Task: "T019 [P] [US3] Add server tests for priority, tag, timing, and sort query parameters in apps/server/tests/todos.test.ts"
Task: "T020 [P] [US3] Add browser workflow coverage for status, priority, tag, timing filters, and sort modes in apps/web/tests/core-lists.spec.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: User Story 1.
4. Validate fast capture and blank-title rejection independently.

### Incremental Delivery

1. Complete Setup + Foundational.
2. Add User Story 1 and validate capture.
3. Add User Story 2 and validate progress management.
4. Add User Story 3 and validate filtering/sorting.
5. Add User Story 4 and validate optional context persistence.
6. Run full automated and quickstart checks.
