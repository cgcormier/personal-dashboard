# Quickstart: Personal Dashboard Hub

## Prerequisites

- Node.js 20+
- Git
- Codex CLI installed and authenticated for local use
- Windows PowerShell for the first validated development path

## Expected Setup Commands

These commands will become concrete after implementation tasks scaffold the app:

```powershell
npm install
npm run dev
```

The development server should start the local API and web UI. The final URL will be documented after the scaffold exists.

## Validation Scenarios

### 1. Core list capture

1. Open the dashboard.
2. Create one todo, one epiphany, and one watch item.
3. Edit each item.
4. Search for each item.
5. Archive or complete each item.
6. Restart the dashboard.
7. Confirm the items and final states persisted.

Expected result: Each list module supports create, read, update, search/filter, and archive/complete behavior with durable local data.

### 2. Guitar and music tracking

1. Create a guitar learning goal.
2. Log a practice session linked to that goal.
3. Add a music listening item with notes and revisit state.
4. Open the dashboard home.

Expected result: Guitar and music modules show recent activity and meaningful next actions.

### 3. Module extension pattern

1. Follow `docs/module-pattern.md` to add a small example module.
2. Register it in the module registry.
3. Start the dashboard.

Expected result: The example module appears in navigation, has an empty state, and can store module-owned data without modifying existing module logic.

### 4. Codex inspect-only session

1. Start a new agent session in inspect mode.
2. Ask for a project structure summary.
3. Confirm no files are changed.
4. Confirm secret paths are excluded from the summary.

Expected result: The agent workflow returns a bounded project summary and records the session without mutating the worktree.

### 5. Codex proposed-change session

1. Ask the agent workflow to propose a small documentation change.
2. Review the proposed file scope and patch preview.
3. Reject the change.
4. Repeat and approve a harmless scoped change.

Expected result: Rejected changes do not touch the filesystem. Approved changes apply only within the approved scope and show verification status.

### 6. Optional integration decisions

1. Open the feasibility records for agent UI and Obsidian memory.
2. Mark each as include, defer, or reject with rationale and next step.

Expected result: Optional integration implementation tasks are blocked until the corresponding decision record exists.
