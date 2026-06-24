# Research: Todo List

## Decision: Expand the existing todo module instead of creating a new task subsystem

**Rationale**: The repository already has `packages/schemas/src/lists.ts`, `apps/server/src/modules/todos/service.ts`, `apps/server/src/routes/crud.ts`, and `apps/web/src/modules/todos/TodosView.tsx`. Reusing these keeps the feature aligned with the dashboard module pattern and avoids duplicating persistence, validation, and routing.

**Alternatives considered**:

- Create a standalone todo app area: rejected because it would duplicate module registry, routing, and list behavior already present.
- Build todo behavior entirely in the frontend: rejected because persistence, validation, and API tests already belong to the server/schema boundary.

## Decision: Keep todo persistence in the current SQLite table, adding only compatible migrations if fields or indexes are missing

**Rationale**: The existing `todos` table already includes title, notes, status, priority, tags, due date, timestamps, and completion time. The new plan can use that structure for the required feature surface, with additional indexes or migration adjustments only if needed for filtering and sorting.

**Alternatives considered**:

- Replace the table with a new schema: rejected because the existing fields match the planned model closely.
- Store tags in a separate relation immediately: rejected for v1 because the current JSON tag field is enough for a single-user local dashboard with 100-item validation scale.

## Decision: Normalize planned todo vocabulary to existing app conventions unless the spec requires otherwise

**Rationale**: The existing app uses `normal` and `urgent` priorities plus `dueDate`, while the feature spec names `none`, `low`, `medium`, and `high` plus target timing. Implementation planning should either align the schema/UI with the spec or explicitly map user-facing labels to internal values. The tasks phase should choose a single public vocabulary and update tests accordingly.

**Alternatives considered**:

- Preserve existing labels without user-facing mapping: rejected because public names must match behavior and the spec should remain testable.
- Add a second priority field: rejected because it would create unnecessary ambiguity.

## Decision: Treat complete/reopen as status transitions through the existing update route

**Rationale**: The current API already supports `PATCH /api/todos/{id}` and the service can derive `completedAt` from status. A dedicated complete endpoint is not required for the private local API unless the implementation later needs more specialized validation.

**Alternatives considered**:

- Add `POST /api/todos/{id}/complete` and `POST /api/todos/{id}/reopen`: rejected for now because status updates are simple and the contract can keep a smaller surface.
- Use archive as completion: rejected because the spec distinguishes completed history from deletion/removal and active work.

## Decision: Put delete confirmation in the UI, while the API keeps standard hard-delete semantics

**Rationale**: The spec requires the user to confirm deletion. That is a user interaction concern. The private API already exposes `DELETE /api/{module}/{id}`, and server tests should verify the operation, while Playwright should verify the confirmation flow.

**Alternatives considered**:

- Require a confirmation token in the API: rejected for this local single-user feature because it adds ceremony without meaningful safety beyond the UI confirmation.
- Replace deletion with archive only: rejected because the spec explicitly includes permanent removal after confirmation.

## Decision: Implement filtering and sorting as local API query parameters backed by server-side filtering

**Rationale**: The local API already accepts `q` and `status`; extending it to `priority`, `tag`, timing, and sort keeps browser behavior simple and testable. Server-side filtering also supports future dashboard summaries without reimplementing query logic in every view.

**Alternatives considered**:

- Filter entirely in the browser after loading all items: rejected because it weakens the API contract and does not scale cleanly to larger local lists.
- Build a generic query language: rejected because the todo module only needs a small fixed filter set.
