# Contract: Todo Local API

The todo API is private to the local dashboard UI. Responses use the repository's existing `{ "data": ... }` or `{ "error": ... }` shape.

## Todo Object

```json
{
  "id": "todo-id",
  "title": "Validate personal dashboard",
  "notes": "Created by Playwright",
  "status": "active",
  "priority": "normal",
  "tags": ["dashboard"],
  "dueDate": "2026-06-23",
  "createdAt": "2026-06-23T12:00:00.000Z",
  "updatedAt": "2026-06-23T12:00:00.000Z",
  "completedAt": null
}
```

The implementation may rename user-facing `targetDate` to the existing API field `dueDate`, but documentation and UI labels must be consistent.

## List Todos

### `GET /api/todos`

Returns todos matching query parameters.

**Supported query parameters**:

- `q`: optional text search across title and notes
- `status`: optional status filter
- `priority`: optional priority filter
- `tag`: optional tag filter
- `timing`: optional timing filter such as overdue, today, upcoming, or none
- `sort`: optional sort mode such as priority, due date, or updated date
- `limit`: optional maximum result count
- `offset`: optional pagination offset

**Rules**:

- Empty filters are ignored.
- Unsupported filter or sort values return `VALIDATION_ERROR`.
- Default ordering should keep active or recently updated work easy to find.

## Create Todo

### `POST /api/todos`

Creates a todo item.

**Request body**:

```json
{
  "title": "Plan todo list",
  "notes": "Keep it scoped",
  "priority": "normal",
  "tags": ["dashboard"],
  "dueDate": "2026-06-23"
}
```

**Rules**:

- `title` is required and must not be blank after trimming.
- Omitted optional fields use defaults.
- Creating a todo with `status: "completed"` sets `completedAt`.

## Get Todo

### `GET /api/todos/{id}`

Returns a single todo item or `NOT_FOUND`.

## Update Todo

### `PATCH /api/todos/{id}`

Updates editable fields on a todo item.

**Editable fields**:

- `title`
- `notes`
- `status`
- `priority`
- `tags`
- `dueDate`

**Rules**:

- Changing status from active to completed sets `completedAt`.
- Changing status from completed to active clears `completedAt`.
- Blank titles return `VALIDATION_ERROR`.
- Missing todo IDs return `NOT_FOUND`.

## Archive Todo

### `POST /api/todos/{id}/archive`

Moves a todo item into archived status.

**Rules**:

- Archived todos do not appear in the default active view.
- Archived todos remain available when explicitly filtered.

## Delete Todo

### `DELETE /api/todos/{id}`

Permanently removes a todo item.

**Rules**:

- The browser UI must require confirmation before calling this endpoint.
- Successful deletion returns no content.
- Missing todo IDs return `NOT_FOUND`.

## Error Shape

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "A user-readable explanation",
    "details": {}
  }
}
```
