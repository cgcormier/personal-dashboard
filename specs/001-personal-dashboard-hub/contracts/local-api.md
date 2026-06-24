# Contract: Local Dashboard API

The local API is private to the dashboard UI. It must remain stable enough for tests and future modules, but it is not a public internet API.

## Common Rules

- All write requests validate input against shared schemas.
- All responses include either `data` or `error`.
- Deleted personal records are hard-deleted only when the module explicitly supports deletion; archive is the default reversible user flow.
- Secret-file paths, environment files, private keys, and credential files are never returned by any endpoint.

## Module Discovery

### `GET /api/modules`

Returns enabled, experimental, disabled, and roadmap modules with navigation metadata.

**Response shape**:

```json
{
  "data": [
    {
      "id": "todos",
      "name": "Todos",
      "status": "enabled",
      "navigationOrder": 10
    }
  ]
}
```

## Standard List Operations

Each core module exposes the same basic collection pattern:

- `GET /api/{module}`
- `POST /api/{module}`
- `GET /api/{module}/{id}`
- `PATCH /api/{module}/{id}`
- `POST /api/{module}/{id}/archive`
- `DELETE /api/{module}/{id}`

Core modules:

- `todos`
- `epiphanies`
- `watch`
- `guitar/goals`
- `guitar/sessions`
- `music`

## Search and Filters

### `GET /api/{module}?q=&status=&tag=&limit=&offset=`

Returns module-owned records matching supported query parameters.

**Rules**:

- Empty query returns recent or active records first.
- Unsupported filters return validation errors.
- Pagination defaults must prevent accidental large responses.

## Dashboard Summary

### `GET /api/dashboard/summary`

Returns compact cross-module summary data for the home view.

**Response includes**:

- Recent active todos
- Recent epiphanies
- Watch queue highlights
- Latest guitar practice signal and next action
- Latest music items marked for revisit
- Agent workflow status summary

## Feasibility Decisions

### `GET /api/integration-decisions`

Returns all optional integration decisions.

### `PUT /api/integration-decisions/{capability}`

Creates or updates a decision for an optional capability.

**Required fields**:

- `decision`
- `rationale`
- `nextStep`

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
