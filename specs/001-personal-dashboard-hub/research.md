# Research: Personal Dashboard Hub

## Decision: Local web app instead of Electron or static-only app

**Rationale**: The dashboard needs a rich UI, local persistence, and controlled integration with the project filesystem and Codex CLI. A browser UI plus local Node server keeps the code simple while allowing SQLite, file inspection, and subprocess execution behind an explicit backend boundary.

**Alternatives considered**:

- Static-only app with browser storage: simpler to start, but cannot safely run Codex CLI or inspect project files.
- Electron desktop app: convenient packaging, but adds desktop shell complexity before the core workflows are proven.
- Terminal-only dashboard: strong local ergonomics, but poor fit for music, guitar, filtering, and module dashboards.

## Decision: SQLite as the local source of truth

**Rationale**: SQLite gives durable local persistence, transactions, simple backup behavior, and queryable lists without requiring a separate database service. It fits a single-user local dashboard and supports future import/export.

**Alternatives considered**:

- JSON files: easier to inspect manually, but harder to query, migrate, and update safely.
- Browser local storage: too fragile for core personal data and not available to server-side workflows.
- External database: unnecessary operational overhead for a personal local app.

## Decision: Explicit module registry with per-module ownership

**Rationale**: Future personalization depends on adding modules without modifying unrelated areas. A module registry can declare navigation, schemas, routes, UI entrypoints, seed/empty states, and tests while each module owns its data and behavior.

**Alternatives considered**:

- Hard-coded dashboard sections: fastest for v1, but makes growth expensive.
- Plugin marketplace-style dynamic loading: too much complexity for a local personal app.

## Decision: Shared schemas for validation and contracts

**Rationale**: The UI, server routes, database mapping, and tests should agree on item shapes. Shared schemas reduce drift while keeping validation explicit and testable.

**Alternatives considered**:

- Duplicate frontend/backend types: simple at first, likely to drift.
- Database-only validation: misses UI and API contract errors.

## Decision: Codex CLI adapter as a guarded subprocess boundary

**Rationale**: The installed CLI exposes non-interactive `codex exec`, sandbox and approval settings, `review`, `mcp-server`, and `apply`. The dashboard should call the CLI through a server adapter that defaults to read-only inspection, captures JSON or final-message output where practical, and stores a session record. File mutations must be represented as proposed patches or scoped operations and require explicit approval before application.

**Alternatives considered**:

- Direct OpenAI API calls: conflicts with the user's constraint to use the existing local CLI plan rather than separate API credits.
- Fully autonomous background agent: unsafe for a personal worktree and inconsistent with the approval requirement.
- Manual copy/paste only: safe, but does not meet the dashboard integration goal.

## Decision: Treat fuller agent UI and Obsidian memory as feasibility records

**Rationale**: Both optional capabilities may be valuable, but they can expand scope quickly. Capturing include/defer/reject decisions before task generation keeps v1 focused and prevents unclear roadmap items from entering the implementation backlog as accidental commitments.

**Alternatives considered**:

- Include both in v1: too much surface area before core modules exist.
- Reject both now: premature; the project is intentionally personal and agentic.

## Decision: Windows-first local validation

**Rationale**: The current workspace is on Windows with PowerShell. The first implementation should verify commands and path handling there before generalizing.

**Alternatives considered**:

- Cross-platform packaging from day one: useful later, but unnecessary for the first local personal dashboard.
