# Data Model: Todo List

## Todo Item

Represents a personal task owned by the dashboard user.

**Fields**:

- `id`: stable unique identifier
- `title`: required task summary
- `notes`: optional supporting context
- `status`: `active`, `completed`, or `archived`; implementation may retain `blocked` only if it is intentionally exposed or migrated from existing data
- `priority`: user-facing priority value selected from the final planned vocabulary
- `tags`: zero or more user-defined labels
- `targetDate`: optional date or date-like timing value used for due-state grouping
- `createdAt`: creation timestamp
- `updatedAt`: last update timestamp
- `completedAt`: timestamp set when status becomes `completed`, cleared when reopened

**Validation rules**:

- `title` is required after trimming whitespace.
- `notes` may be empty.
- `tags` must ignore empty labels after trimming.
- `targetDate` may be absent; when present it must be parseable enough to classify as overdue, due today, or upcoming.
- `completedAt` must be present only when the task is completed.

**State transitions**:

- `active` -> `completed`
- `completed` -> `active`
- `active` -> `archived`
- `completed` -> `archived`
- Any existing `blocked` task must remain recoverable and editable if legacy data already contains that status.
- `DELETE` permanently removes the todo item after UI confirmation.

## Todo Filter

Represents the user's current view constraints for the todo list.

**Fields**:

- `query`: optional free-text search term matched against title and notes
- `status`: optional status selector such as active, completed, archived, or all
- `priority`: optional priority selector
- `tag`: optional tag selector
- `timing`: optional selector such as overdue, today, upcoming, or no target timing
- `sort`: selected ordering such as priority, target timing, or most recently updated

**Validation rules**:

- Unsupported status, priority, timing, or sort values return a validation error.
- Empty filters are ignored.
- The default view should prioritize active tasks.

## Todo Tag

Represents a lightweight label applied to one or more todo items.

**Fields**:

- `name`: required label text
- `usageCount`: optional derived count for UI display

**Validation rules**:

- Tag names are trimmed.
- Empty tag names are discarded.
- Duplicate tag names on the same item collapse to one value.

## Derived Todo Timing State

Represents display-only timing state for tasks with target timing.

**Values**:

- `overdue`: target timing is before today and the task is not completed
- `today`: target timing is today and the task is not completed
- `upcoming`: target timing is after today and the task is not completed
- `none`: no target timing is set
- `completed`: task is completed, regardless of target timing

**Validation rules**:

- Timing state is derived from todo item data and current local date; it is not stored as independent source-of-truth data.
