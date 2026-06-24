# Quickstart: Todo List Validation

## Prerequisites

- Node.js 20+
- Dependencies installed with `npm install`
- Working directory at the repository root

## Run Automated Checks

```powershell
npm run test
npm run playwright
```

Expected outcome:

- Shared schema tests validate todo input and invalid blank titles.
- Server tests validate create, update, complete, reopen, filter, sort, archive, and delete behavior.
- Browser workflow tests validate capture, completion/reopen, filtering, due-state visibility, and delete confirmation.

## Run The App Manually

```powershell
npm run dev
```

Open the local web URL printed by the dev server and navigate to Todos.

## Manual Validation Scenarios

### Capture a basic todo

1. Open the Todos module.
2. Add a task with only a title.
3. Confirm the task appears in the active list in under 15 seconds.

Expected outcome: the task is active, visible, and retained after refresh.

### Block blank titles

1. Try to add a task with a blank or whitespace-only title.

Expected outcome: the task is not saved and the UI explains that a title is required.

### Manage progress

1. Create an active task.
2. Mark it complete.
3. Switch to completed tasks.
4. Reopen it.
5. Confirm it returns to active tasks.

Expected outcome: completion state and completion time behave consistently with the API contract.

### Preserve context

1. Add notes, priority, tags, and target timing to a task.
2. Refresh the page or restart the app.
3. Reopen the task.

Expected outcome: all optional details remain present.

### Filter and sort

1. Create tasks with different statuses, priorities, tags, and target dates.
2. Filter by status, priority, tag, and timing.
3. Sort by priority, target timing, and most recently updated.

Expected outcome: the list shows only matching tasks and ordering is predictable.

### Delete with confirmation

1. Choose a task to delete.
2. Confirm deletion.
3. Verify the task no longer appears in active, completed, or all views.

Expected outcome: no task is deleted without confirmation.
