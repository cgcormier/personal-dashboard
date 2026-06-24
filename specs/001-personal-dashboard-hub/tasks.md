# Tasks: Personal Dashboard Hub

**Input**: Design documents from `specs/001-personal-dashboard-hub/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: Included because the repository instructions require practical coverage for behavior changes.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the local web app, server, shared schema package, and verification tooling.

- [x] T001 Create npm workspace configuration in package.json
- [x] T002 Create TypeScript base configuration in tsconfig.base.json
- [x] T003 [P] Scaffold Vite React app structure in apps/web/package.json and apps/web/src/main.tsx
- [x] T004 [P] Scaffold local server package in apps/server/package.json and apps/server/src/index.ts
- [x] T005 [P] Scaffold shared schema package in packages/schemas/package.json and packages/schemas/src/index.ts
- [x] T006 Configure Vitest workspace test scripts in package.json and vitest.config.ts
- [x] T007 Configure Playwright browser workflow testing in playwright.config.ts
- [x] T008 Create initial project documentation in README.md with local setup and Spec Kit workflow links

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build the contracts that every module depends on: database, schemas, routing, module registry, UI shell, and safe error handling.

**CRITICAL**: No user story work should begin until this phase is complete.

- [x] T009 Create shared result and error schemas in packages/schemas/src/common.ts
- [x] T010 Create module registry schema in packages/schemas/src/modules.ts
- [x] T011 Create local SQLite connection and migration runner in apps/server/src/db/index.ts
- [x] T012 Create initial migration table logic in apps/server/src/db/migrations.ts
- [x] T013 Create Express app factory with JSON parsing and error handling in apps/server/src/app.ts
- [x] T014 Create module registry service in apps/server/src/modules/registry.ts
- [x] T015 Create module discovery route in apps/server/src/routes/modules.ts
- [x] T016 Create dashboard summary route shell in apps/server/src/routes/dashboard.ts
- [x] T017 Create frontend API client wrapper in apps/web/src/shared/api.ts
- [x] T018 Create frontend app shell and navigation layout in apps/web/src/app/App.tsx
- [x] T019 Create shared UI primitives for buttons, fields, lists, empty states, and status chips in apps/web/src/shared/ui.tsx
- [x] T020 Create baseline styling in apps/web/src/styles/global.css
- [x] T021 [P] Add unit tests for shared schemas in packages/schemas/tests/common.test.ts
- [x] T022 [P] Add server integration tests for module discovery and error shape in apps/server/tests/modules.test.ts
- [x] T023 [P] Add Playwright smoke test for dashboard shell in apps/web/tests/dashboard-shell.spec.ts

**Checkpoint**: Foundation ready. User story implementation can begin.

---

## Phase 3: User Story 1 - Capture and review personal lists (Priority: P1) MVP

**Goal**: Deliver todo, epiphany, and watch-list modules with durable local CRUD, search/filter, and archive/complete behavior.

**Independent Test**: Create, edit, search, complete/archive, delete, restart, and confirm persistence for each list module.

### Tests for User Story 1

- [x] T024 [P] [US1] Add schema tests for TodoItem, EpiphanyEntry, and WatchItem in packages/schemas/tests/list-modules.test.ts
- [x] T025 [P] [US1] Add server integration tests for todo CRUD and status transitions in apps/server/tests/todos.test.ts
- [x] T026 [P] [US1] Add server integration tests for epiphany CRUD and search in apps/server/tests/epiphanies.test.ts
- [x] T027 [P] [US1] Add server integration tests for watch-list CRUD and filters in apps/server/tests/watch.test.ts
- [x] T028 [P] [US1] Add Playwright workflow test for core list capture in apps/web/tests/core-lists.spec.ts

### Implementation for User Story 1

- [x] T029 [P] [US1] Create list module schemas in packages/schemas/src/lists.ts
- [x] T030 [US1] Create list module database migrations in apps/server/src/db/migrations.ts
- [x] T031 [P] [US1] Implement todo repository and service in apps/server/src/modules/todos/service.ts
- [x] T032 [P] [US1] Implement epiphany repository and service in apps/server/src/modules/epiphanies/service.ts
- [x] T033 [P] [US1] Implement watch repository and service in apps/server/src/modules/watch/service.ts
- [x] T034 [US1] Implement todo routes with shared CRUD router wiring in apps/server/src/app.ts and apps/server/src/routes/crud.ts
- [x] T035 [US1] Implement epiphany routes with shared CRUD router wiring in apps/server/src/app.ts and apps/server/src/routes/crud.ts
- [x] T036 [US1] Implement watch routes with shared CRUD router wiring in apps/server/src/app.ts and apps/server/src/routes/crud.ts
- [x] T037 [US1] Register list modules in apps/server/src/modules/registry.ts
- [x] T038 [P] [US1] Create todo module UI in apps/web/src/modules/todos/TodosView.tsx
- [x] T039 [P] [US1] Create epiphany module UI in apps/web/src/modules/epiphanies/EpiphaniesView.tsx
- [x] T040 [P] [US1] Create watch module UI in apps/web/src/modules/watch/WatchView.tsx
- [x] T041 [US1] Wire list module routes into frontend app shell in apps/web/src/app/routes.tsx
- [x] T042 [US1] Update dashboard summary to include list module activity in apps/server/src/routes/dashboard.ts
- [x] T043 [US1] Update quickstart validation notes for core lists in specs/001-personal-dashboard-hub/quickstart.md

**Checkpoint**: User Story 1 is fully functional and testable as the MVP.

---

## Phase 4: User Story 2 - Track learning and listening dashboards (Priority: P2)

**Goal**: Deliver guitar learning and music listening modules with activity capture, summaries, and next-action visibility.

**Independent Test**: Record guitar goals, practice sessions, music listening items, and verify dashboard summaries.

### Tests for User Story 2

- [ ] T044 [P] [US2] Add schema tests for guitar and music entities in packages/schemas/tests/learning-music.test.ts
- [ ] T045 [P] [US2] Add server integration tests for guitar goals and sessions in apps/server/tests/guitar.test.ts
- [ ] T046 [P] [US2] Add server integration tests for music listening items in apps/server/tests/music.test.ts
- [ ] T047 [P] [US2] Add Playwright workflow test for guitar and music dashboards in apps/web/tests/learning-music.spec.ts

### Implementation for User Story 2

- [ ] T048 [P] [US2] Create guitar and music schemas in packages/schemas/src/learning-music.ts
- [ ] T049 [US2] Create guitar and music database migrations in apps/server/src/db/migrations/002_learning_music.ts
- [ ] T050 [P] [US2] Implement guitar service in apps/server/src/modules/guitar/service.ts
- [ ] T051 [P] [US2] Implement music service in apps/server/src/modules/music/service.ts
- [ ] T052 [US2] Implement guitar routes in apps/server/src/routes/guitar.ts
- [ ] T053 [US2] Implement music routes in apps/server/src/routes/music.ts
- [ ] T054 [US2] Register guitar and music modules in apps/server/src/modules/registry.ts
- [ ] T055 [P] [US2] Create guitar dashboard UI in apps/web/src/modules/guitar/GuitarView.tsx
- [ ] T056 [P] [US2] Create music dashboard UI in apps/web/src/modules/music/MusicView.tsx
- [ ] T057 [US2] Wire guitar and music routes into frontend app shell in apps/web/src/app/routes.tsx
- [ ] T058 [US2] Update dashboard summary to include guitar and music activity in apps/server/src/routes/dashboard.ts

**Checkpoint**: User Stories 1 and 2 work independently.

---

## Phase 5: User Story 3 - Add new personal modules with low effort (Priority: P2)

**Goal**: Make the module pattern repeatable, documented, and proven by an example module.

**Independent Test**: Add an example module using documentation and verify navigation, persistence, and consistent controls.

### Tests for User Story 3

- [ ] T059 [P] [US3] Add module registry contract tests in apps/server/tests/module-registry.test.ts
- [ ] T060 [P] [US3] Add Playwright test for example module registration in apps/web/tests/example-module.spec.ts

### Implementation for User Story 3

- [ ] T061 [US3] Create documented module interface in apps/server/src/modules/types.ts
- [ ] T062 [US3] Create frontend module registry in apps/web/src/app/moduleRegistry.ts
- [ ] T063 [P] [US3] Add example notes module server implementation in apps/server/src/modules/example-notes/service.ts
- [ ] T064 [P] [US3] Add example notes module UI in apps/web/src/modules/example-notes/ExampleNotesView.tsx
- [ ] T065 [US3] Register example notes module behind disabled or experimental status in apps/server/src/modules/registry.ts
- [ ] T066 [US3] Document the module pattern in docs/module-pattern.md

**Checkpoint**: A future module has a clear, tested path.

---

## Phase 6: User Story 4 - Use a local agent workflow on the project (Priority: P3)

**Goal**: Provide a guarded local Codex workflow for inspect, propose-change, apply-approved-change, and review modes.

**Independent Test**: Summarize the project with no file changes, propose a small change, reject it, approve a harmless change, and verify scope/result reporting.

### Tests for User Story 4

- [ ] T067 [P] [US4] Add schema tests for AgentSession and approval records in packages/schemas/tests/agent.test.ts
- [ ] T068 [P] [US4] Add server tests for blocked secret paths in apps/server/tests/agent-secrets.test.ts
- [ ] T069 [P] [US4] Add server tests for approval-required mutation flow in apps/server/tests/agent-approval.test.ts
- [ ] T070 [P] [US4] Add Playwright workflow test for inspect and proposed-change sessions in apps/web/tests/agent-workflow.spec.ts

### Implementation for User Story 4

- [ ] T071 [US4] Create agent workflow schemas in packages/schemas/src/agent.ts
- [ ] T072 [US4] Create agent session database migration in apps/server/src/db/migrations/003_agent_sessions.ts
- [ ] T073 [US4] Implement secret path blocker in apps/server/src/agent/secretBlocker.ts
- [ ] T074 [US4] Implement Codex CLI adapter in apps/server/src/agent/codexCli.ts
- [ ] T075 [US4] Implement agent session service in apps/server/src/agent/sessionService.ts
- [ ] T076 [US4] Implement agent routes in apps/server/src/routes/agent.ts
- [ ] T077 [US4] Create agent workflow UI in apps/web/src/modules/agent/AgentView.tsx
- [ ] T078 [US4] Document agent safety behavior in docs/agent-safety.md

**Checkpoint**: Agent workflow can inspect and propose safely; mutation requires explicit approval.

---

## Phase 7: User Story 5 - Explore optional memory and agent interfaces (Priority: P4)

**Goal**: Record include/defer/reject decisions for fuller agent UI and Obsidian memory integration before any implementation tasks are generated.

**Independent Test**: Each optional capability has a decision, rationale, risk list, and next step.

### Tests for User Story 5

- [ ] T079 [P] [US5] Add server tests for integration decision records in apps/server/tests/integration-decisions.test.ts
- [ ] T080 [P] [US5] Add Playwright test for integration decision UI in apps/web/tests/integration-decisions.spec.ts

### Implementation for User Story 5

- [ ] T081 [US5] Create integration decision schemas in packages/schemas/src/integrationDecisions.ts
- [ ] T082 [US5] Create integration decision database migration in apps/server/src/db/migrations/004_integration_decisions.ts
- [ ] T083 [US5] Implement integration decision service in apps/server/src/modules/integration-decisions/service.ts
- [ ] T084 [US5] Implement integration decision routes in apps/server/src/routes/integrationDecisions.ts
- [ ] T085 [US5] Create integration decision UI in apps/web/src/modules/integration-decisions/IntegrationDecisionsView.tsx
- [ ] T086 [US5] Create initial decision records for Codex/agent interface and Obsidian memory in docs/integration-decisions.md

**Checkpoint**: Optional capabilities cannot silently become implementation scope.

---

## Final Phase: Polish & Cross-Cutting Concerns

**Purpose**: Improve quality, documentation, and validation across all delivered stories.

- [ ] T087 [P] Add export and backup notes to README.md
- [ ] T088 [P] Add accessibility and keyboard navigation checks to apps/web/tests/accessibility.spec.ts
- [ ] T089 Run quickstart validation from specs/001-personal-dashboard-hub/quickstart.md
- [ ] T090 Run full test suite and fix regressions across apps/web, apps/server, and packages/schemas
- [ ] T091 Review docs for implemented-versus-roadmap accuracy in README.md, docs/module-pattern.md, docs/agent-safety.md, and docs/integration-decisions.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Setup and blocks all user stories.
- **User Story 1 (Phase 3)**: Depends on Foundational and is the MVP.
- **User Story 2 (Phase 4)**: Depends on Foundational; can run after or alongside US1 once shared shell exists.
- **User Story 3 (Phase 5)**: Depends on Foundational; should follow at least one real module implementation so the pattern is grounded.
- **User Story 4 (Phase 6)**: Depends on Foundational; should follow US1 unless explicitly prioritized.
- **User Story 5 (Phase 7)**: Depends on Foundational; should happen before tasks are generated for optional integrations.
- **Polish**: Depends on all desired user stories for the milestone.

### MVP Scope

Complete Phases 1, 2, and 3. Stop and validate User Story 1 before adding learning, agent, or optional integration scope.

### Parallel Opportunities

- T003, T004, and T005 can run in parallel after T001 and T002.
- T021, T022, and T023 can run in parallel once foundational code exists.
- US1 test tasks T024 through T028 can run in parallel.
- US1 services T031 through T033 and UI views T038 through T040 can run in parallel after schemas and migrations.
- US2 server services and UI views can run in parallel after schemas and migrations.
- US4 tests can run in parallel because they target separate safety behaviors.

## Implementation Strategy

1. Build MVP first: setup, foundation, and core list modules.
2. Keep each user story independently demoable.
3. Commit or checkpoint after each completed phase, not after broad mixed changes.
4. Do not implement optional Obsidian or fuller agent UI until the decision records explicitly include them.
5. For agent workflow work, start with inspect-only and secret blocking before mutation flows.
