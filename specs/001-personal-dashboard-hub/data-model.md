# Data Model: Personal Dashboard Hub

## Shared Concepts

### Module

Represents one dashboard capability area.

**Fields**:

- `id`: stable identifier such as `todos`, `epiphanies`, `watch`, `guitar`, or `music`
- `name`: display name
- `description`: short user-facing purpose
- `status`: `enabled`, `experimental`, `disabled`, or `roadmap`
- `navigationOrder`: number
- `dataScope`: owned entity names

**Relationships**:

- Owns zero or more module-specific entities.
- May expose summary metrics for the dashboard home.

**Validation rules**:

- `id` must be unique and stable.
- Disabled or roadmap modules must not expose active data-entry workflows.

## List Modules

### Todo Item

**Fields**:

- `id`
- `title`
- `notes`
- `status`: `active`, `blocked`, `completed`, or `archived`
- `priority`: `low`, `normal`, `high`, or `urgent`
- `tags`
- `dueDate`
- `createdAt`
- `updatedAt`
- `completedAt`

**State transitions**:

- `active` -> `blocked`
- `active` -> `completed`
- `active` -> `archived`
- `blocked` -> `active`
- `blocked` -> `completed`
- `completed` -> `active`
- any non-archived state -> `archived`

### Epiphany Entry

**Fields**:

- `id`
- `title`
- `body`
- `sourceContext`
- `importance`: `low`, `normal`, `high`
- `tags`
- `reviewState`: `new`, `reviewed`, `linked`, or `archived`
- `createdAt`
- `updatedAt`

**Validation rules**:

- Body is required.
- Title may be generated from body preview if omitted.

### Watch Item

**Fields**:

- `id`
- `title`
- `kind`: `movie`, `show`, `documentary`, `video`, or `other`
- `status`: `candidate`, `queued`, `watching`, `watched`, or `archived`
- `priority`: `low`, `normal`, `high`
- `source`
- `notes`
- `tags`
- `createdAt`
- `updatedAt`
- `watchedAt`

**State transitions**:

- `candidate` -> `queued`
- `queued` -> `watching`
- `queued` -> `watched`
- `watching` -> `watched`
- any non-archived state -> `archived`

## Guitar Module

### Guitar Practice Session

**Fields**:

- `id`
- `practiceDate`
- `durationMinutes`
- `focusArea`
- `notes`
- `progressSignal`: `stuck`, `steady`, `breakthrough`, or `maintenance`
- `nextAction`
- `linkedGoalIds`
- `createdAt`
- `updatedAt`

**Validation rules**:

- Duration must be positive.
- Focus area is required.

### Guitar Learning Goal

**Fields**:

- `id`
- `title`
- `kind`: `song`, `technique`, `theory`, `exercise`, or `habit`
- `status`: `active`, `paused`, `completed`, or `archived`
- `targetDate`
- `notes`
- `createdAt`
- `updatedAt`
- `completedAt`

**Relationships**:

- May be linked to many practice sessions.

## Music Module

### Music Listening Item

**Fields**:

- `id`
- `title`
- `kind`: `track`, `album`, `artist`, `playlist`, or `note`
- `creator`
- `listenedAt`
- `mood`
- `rating`
- `source`
- `notes`
- `revisitState`: `new`, `revisit`, `done`, or `archived`
- `tags`
- `createdAt`
- `updatedAt`

**Validation rules**:

- Title is required.
- Rating is optional but must stay within the accepted rating scale when present.

## Agent Module

### Agent Session

**Fields**:

- `id`
- `request`
- `mode`: `inspect`, `propose-change`, `apply-approved-change`, or `review`
- `approvedScope`
- `status`: `draft`, `running`, `awaiting-approval`, `applied`, `rejected`, `failed`, or `cancelled`
- `summary`
- `proposedFiles`
- `verificationStatus`: `not-run`, `passed`, `failed`, or `skipped`
- `createdAt`
- `updatedAt`

**Validation rules**:

- `apply-approved-change` requires an approval timestamp and approved scope.
- Secret or credential paths cannot appear in `approvedScope`.

### Integration Decision

**Fields**:

- `id`
- `capability`: `codex-agent-interface`, `obsidian-memory`, or future capability key
- `decision`: `include`, `defer`, or `reject`
- `rationale`
- `risks`
- `nextStep`
- `createdAt`
- `updatedAt`

**Validation rules**:

- Decision, rationale, and next step are required before capability tasks can be generated.
