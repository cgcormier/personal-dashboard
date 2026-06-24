# Feature Specification: Personal Dashboard Hub

**Feature Branch**: `main`

**Created**: 2026-06-23

**Status**: Draft

**Input**: User description: "Plan and implement a local, extremely personalized personal dashboard with complex but clean modules for todo list, epiphany list, to-watch movie list, guitar learning dashboard, music listening dashboard, Codex CLI integration that understands and can change the project autonomously while using the local CLI plan rather than separate API credits, plus possible Codex/agent interface and Obsidian memory integration depending on feasibility."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Capture and review personal lists (Priority: P1)

As the dashboard owner, I want one local place to capture, organize, update, and review personal todo items, epiphanies, and movies to watch so that daily planning and personal tracking do not live across scattered tools.

**Why this priority**: This is the core dashboard value and creates a usable first release before deeper learning, media, or agent features are added.

**Independent Test**: Can be fully tested by creating, editing, completing, filtering, and deleting items in each list and confirming the information remains available after closing and reopening the dashboard.

**Acceptance Scenarios**:

1. **Given** the dashboard has no saved list items, **When** the user creates a todo, epiphany, and movie entry, **Then** each entry appears in its matching module with the entered content and status.
2. **Given** multiple saved list items exist, **When** the user filters or searches within a module, **Then** only matching items are shown and no saved data is lost.
3. **Given** a todo item is active, **When** the user marks it complete, **Then** the item moves into a completed state while preserving its original details.

---

### User Story 2 - Track personal learning and listening dashboards (Priority: P2)

As the dashboard owner, I want dedicated dashboards for guitar learning and music listening so that practice, discovery, listening habits, and personal notes are visible without becoming complex project management systems.

**Why this priority**: These modules make the dashboard personally valuable beyond basic lists, while remaining independently useful and testable.

**Independent Test**: Can be fully tested by recording guitar practice activity, goals, repertoire, music listening notes, favorite discoveries, and progress summaries, then verifying each dashboard presents useful recent and historical views.

**Acceptance Scenarios**:

1. **Given** the user practices guitar, **When** they log a session with focus area, duration, notes, and next step, **Then** the guitar dashboard shows the session and updates progress summaries.
2. **Given** the user discovers or listens to music, **When** they save an album, artist, track, or listening note, **Then** the music dashboard shows the item with enough context to revisit it later.
3. **Given** saved guitar and music data exists, **When** the user opens each dashboard, **Then** recent activity and meaningful next actions are visible without requiring manual reporting.

---

### User Story 3 - Add new personal modules with low effort (Priority: P2)

As the dashboard owner-developer, I want the dashboard to support new feature modules with predictable structure so future personalized areas can be added without rewriting the dashboard shell.

**Why this priority**: The project is expected to grow, and extensibility is a first-class requirement rather than a later refactor.

**Independent Test**: Can be fully tested by adding a small example module and verifying it appears in navigation, stores its own data, and follows the same interaction conventions as existing modules.

**Acceptance Scenarios**:

1. **Given** a new module definition exists, **When** the dashboard starts, **Then** the module is discoverable from the main dashboard navigation.
2. **Given** the new module stores personal entries, **When** the user creates and updates entries, **Then** the module persists its data without affecting other modules.
3. **Given** multiple modules are installed, **When** the user switches between them, **Then** each module retains its state and uses consistent controls.

---

### User Story 4 - Use a local agent workflow on the project (Priority: P3)

As the dashboard owner-developer, I want a local agent workflow that can inspect the project, explain its structure, propose changes, and apply approved edits using the existing local CLI plan so that the dashboard can help evolve itself without unexpected paid API usage.

**Why this priority**: Agentic project assistance is high value but has higher safety and feasibility risk than the core dashboard modules.

**Independent Test**: Can be fully tested by asking the dashboard to summarize the project, propose a scoped change, show the intended file edits, and apply the change only after explicit user approval.

**Acceptance Scenarios**:

1. **Given** the project files are available locally, **When** the user asks for a project overview, **Then** the agent workflow summarizes relevant files and current capabilities without exposing secrets.
2. **Given** the user requests a code or content change, **When** the agent workflow prepares the change, **Then** it presents the intended scope and waits for approval before applying edits.
3. **Given** a change is approved, **When** the agent workflow applies it, **Then** the dashboard shows the outcome, changed files, and verification status.
4. **Given** a request would require usage outside the existing local CLI plan, **When** the agent workflow evaluates it, **Then** it stops and explains the limitation before any chargeable action occurs.

---

### User Story 5 - Explore optional memory and agent interfaces (Priority: P4)

As the dashboard owner-developer, I want feasibility paths for an agent interface and Obsidian memory integration so that they can be added later if they fit the local-first and low-maintenance goals.

**Why this priority**: These are explicitly tentative and should not block the core dashboard.

**Independent Test**: Can be fully tested by reviewing a feasibility decision record that states whether each optional capability is included now, deferred, or rejected with clear reasoning.

**Acceptance Scenarios**:

1. **Given** optional capabilities are under consideration, **When** feasibility is assessed, **Then** each capability has a clear decision, rationale, risks, and next step.
2. **Given** Obsidian memory integration is included, **When** the user connects a local vault, **Then** dashboard memory features read or write only the user-approved vault scope.
3. **Given** an agent interface is included, **When** the user starts an agent session, **Then** the interface makes current project context, proposed actions, and approval state visible.

### Edge Cases

- The dashboard starts for the first time with no saved personal data.
- A module has a large number of entries and needs filtering or summaries to stay usable.
- A saved entry has incomplete optional fields.
- The local data store is unavailable, locked, corrupt, or cannot be written.
- The user attempts to add duplicate or near-duplicate list entries.
- A module fails to load while other modules are still usable.
- The agent workflow encounters files that may contain secrets or private data.
- The agent workflow cannot complete a requested action using the existing local CLI plan.
- Optional integrations are unavailable, misconfigured, or intentionally disabled.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide a local dashboard home that shows available modules and enough recent activity to orient the user quickly.
- **FR-002**: Users MUST be able to create, view, edit, complete or archive, search, filter, and delete todo items.
- **FR-003**: Users MUST be able to create, view, edit, search, categorize, and archive epiphany entries.
- **FR-004**: Users MUST be able to create, view, edit, search, categorize, prioritize, and mark status for movies or shows to watch.
- **FR-005**: Users MUST be able to record guitar practice sessions with focus area, duration, notes, progress signal, and next action.
- **FR-006**: Users MUST be able to maintain guitar learning goals, repertoire, exercises, and practice history.
- **FR-007**: Users MUST be able to record music listening items and notes, including artists, albums, tracks, moods, ratings, discovery source, and revisit status.
- **FR-008**: System MUST present useful summaries for guitar learning and music listening, including recent activity and suggested next actions based on saved data.
- **FR-009**: System MUST persist all dashboard data locally by default.
- **FR-010**: System MUST support adding new personal modules through a documented, repeatable module pattern.
- **FR-011**: System MUST keep module data logically separated so one module can evolve without forcing unrelated module changes.
- **FR-012**: System MUST provide consistent module-level interactions for navigation, empty states, creation, editing, deletion, search, and filtering.
- **FR-013**: System MUST distinguish implemented modules from roadmap, experimental, or disabled modules.
- **FR-014**: System MUST include a local agent workflow that can inspect approved project files and summarize project structure, current features, and likely change locations.
- **FR-015**: System MUST require explicit user approval before the agent workflow applies file changes.
- **FR-016**: System MUST show the scope, changed files, result, and verification status for agent-applied changes.
- **FR-017**: System MUST prevent the agent workflow from reading, printing, or summarizing secret files or credentials.
- **FR-018**: System MUST stop and notify the user when an agent request cannot be completed within the existing local CLI plan or local-only constraints.
- **FR-019**: System MUST include feasibility decisions for a fuller Codex/agent interface and Obsidian memory integration before either becomes part of the committed implementation scope.
- **FR-020**: If Obsidian memory integration is included, users MUST be able to approve the local vault scope before any read or write operation.

### Key Entities *(include if feature involves data)*

- **Module**: A dashboard capability area with a name, navigation identity, enabled state, data ownership boundary, and standard interactions.
- **Todo Item**: A personal task with title, optional notes, status, priority, tags, due or target timing, and completion information.
- **Epiphany Entry**: A captured realization, idea, or reflection with text, tags, source context, importance, and review state.
- **Watch Item**: A movie or show candidate with title, type, priority, status, notes, source, and optional metadata.
- **Guitar Practice Session**: A logged practice event with date, duration, focus, notes, progress signal, and next action.
- **Guitar Learning Goal**: A target skill, song, exercise, or habit with status, supporting sessions, and progress notes.
- **Music Listening Item**: A track, album, artist, playlist, or listening note with context, mood, rating, source, and revisit state.
- **Agent Session**: A bounded local project-assistance interaction with request, approved scope, proposed actions, applied changes, and verification result.
- **Integration Decision**: A feasibility record for optional capabilities with status, rationale, risks, and next step.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The user can create, edit, search, and archive an item in each core list module in under 60 seconds per module during manual validation.
- **SC-002**: Saved entries remain available after closing and reopening the dashboard across at least 10 consecutive manual save/load checks.
- **SC-003**: A new simple module can be added and made visible in the dashboard in under 30 minutes by following project documentation.
- **SC-004**: The dashboard home and any module view become usable within 2 seconds on the user's local machine with 1,000 saved entries distributed across modules.
- **SC-005**: The agent workflow blocks all attempted secret-file reads during validation and reports the block clearly to the user.
- **SC-006**: The agent workflow applies no file changes without explicit approval in 100% of validation attempts.
- **SC-007**: Optional Codex/agent interface and Obsidian memory integration each have a documented include, defer, or reject decision before implementation tasks are generated for them.

## Assumptions

- The dashboard is for a single local user, not multi-user collaboration.
- Local-first behavior is required for v1; external sync is out of scope unless a module explicitly opts into it later.
- The first release should include todo, epiphany, watch, guitar, music, and a constrained local agent workflow.
- The fuller Codex/agent interface and Obsidian memory integration are feasibility candidates, not guaranteed v1 deliverables.
- Personal data should be human-recoverable or exportable enough that the user is not locked into the dashboard.
- The agent workflow must treat secret files, credentials, private keys, and environment files as unavailable content.
- The dashboard should favor simple, professional workflows over exhaustive feature depth in the first implementation.
