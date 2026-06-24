# Contract: Agent Workflow

The agent workflow wraps local Codex CLI usage behind a dashboard-owned safety boundary.

## Supported Modes

### Inspect

Reads approved project context and returns a summary.

**Must not**:

- Modify files.
- Read or summarize secret files.
- Use network access unless the user explicitly enables it later.

### Propose Change

Creates a proposed change summary and patch preview.

**Must**:

- Show requested scope.
- Show proposed file paths.
- Show verification plan.
- Move the session to `awaiting-approval`.

### Apply Approved Change

Applies an approved patch or scoped change.

**Must**:

- Require explicit approval tied to the session.
- Re-check the approved scope before applying.
- Report changed files and verification result.

### Review

Runs a local review against current worktree changes or selected files.

**Must**:

- Avoid mutating files.
- Return findings with file references when available.

## CLI Boundary

The first implementation should prefer:

```powershell
codex exec --json --sandbox read-only --ask-for-approval never "<prompt>"
```

for inspect and review-like flows.

Mutation flows must not run as unrestricted autonomous commands. They should either:

- produce a patch for dashboard preview, or
- run in a constrained workspace scope after explicit approval.

## Secret Handling

The adapter must block obvious secret paths before invoking Codex and before rendering output. Blocked examples include:

- `.env`
- `.env.*`
- private keys
- credential files
- `auth.json`
- token files
- files under configured secret directories

## Session Record

Each agent session records:

- user request
- mode
- approved scope
- CLI command category
- started and completed timestamps
- status
- final summary
- proposed files
- changed files
- verification result

The session record must not store secret content.

## Approval Contract

File changes require a user action that records:

- session id
- approved file scope
- approval timestamp
- patch or action id

Approval expires when:

- the proposed patch changes,
- the approved file scope changes,
- the working tree changes in files touched by the patch, or
- the session is cancelled.
