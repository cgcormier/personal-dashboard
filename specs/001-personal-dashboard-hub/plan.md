# Implementation Plan: Personal Dashboard Hub

**Branch**: `main` | **Date**: 2026-06-23 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-personal-dashboard-hub/spec.md`

## Summary

Build a local-first personal dashboard with five core modules: todos, epiphanies, watch list, guitar learning, and music listening. Use a simple full-stack TypeScript app: a Vite React UI, a local Node server, SQLite persistence, shared schemas, and a guarded Codex CLI adapter. The module system should be explicit and boring: each module owns its data model, routes, UI registration, validation, and tests through a repeatable folder pattern.

The agent workflow is planned as a constrained local assistant surface. It can inspect approved project files, summarize structure, propose changes, and generate patches, but the dashboard must require explicit user approval before applying any file mutation. Optional fuller agent UI and Obsidian memory integration remain feasibility records until a later task includes or defers them.

## Technical Context

**Language/Version**: TypeScript on Node.js 20+

**Primary Dependencies**: Vite, React, Express, SQLite driver, Zod, Vitest, Playwright

**Storage**: Local SQLite database for dashboard data; project files remain in the Git worktree; optional future import/export may use Markdown or JSON

**Testing**: Vitest for unit and integration tests; Playwright for browser workflow validation

**Target Platform**: Local desktop development environment on Windows first, with no production hosting requirement for v1

**Project Type**: Local web application with frontend, backend, and CLI-adapter boundary

**Performance Goals**: Dashboard home and module views usable within 2 seconds on the user's local machine with 1,000 saved entries across modules

**Constraints**: Local-first by default; single user; no autonomous file edits without approval; no secret-file reads; no chargeable API path outside the user's existing local Codex CLI setup

**Scale/Scope**: One personal dashboard, five committed personal modules, one module registry, one guarded Codex workflow, and feasibility records for two optional integrations

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

The repository constitution is still the default placeholder and does not impose project-specific gates. Global repository instructions apply:

- Read relevant code before editing.
- Keep changes scoped and reviewable.
- Add tests for behavior changes.
- Do not read, print, or summarize secrets.
- Keep documentation honest about implemented behavior versus roadmap.
- Perform a skill update audit after substantial file changes.

Initial gate status: PASS. No constitution violations.

Post-design gate status: PASS. The plan keeps optional integrations separate from committed scope, includes tests, and documents the secret-handling boundary for the agent workflow.

## Project Structure

### Documentation (this feature)

```text
specs/001-personal-dashboard-hub/
|-- spec.md
|-- plan.md
|-- research.md
|-- data-model.md
|-- quickstart.md
|-- contracts/
|   |-- local-api.md
|   `-- agent-workflow.md
|-- checklists/
|   `-- requirements.md
`-- tasks.md
```

### Source Code (repository root)

```text
apps/
|-- web/
|   |-- src/
|   |   |-- app/
|   |   |-- modules/
|   |   |   |-- todos/
|   |   |   |-- epiphanies/
|   |   |   |-- watch/
|   |   |   |-- guitar/
|   |   |   `-- music/
|   |   |-- shared/
|   |   `-- styles/
|   `-- tests/
`-- server/
    |-- src/
    |   |-- agent/
    |   |-- db/
    |   |-- modules/
    |   |-- routes/
    |   `-- shared/
    `-- tests/

packages/
`-- schemas/
    |-- src/
    `-- tests/

docs/
|-- module-pattern.md
`-- agent-safety.md
```

**Structure Decision**: Use a small monorepo-style layout because the project has a browser UI, a local backend with filesystem and subprocess responsibilities, and shared schemas. Keep the split limited to `apps/web`, `apps/server`, and `packages/schemas` so module code stays easy to find and future modules have a predictable pattern.

## Complexity Tracking

No constitution violations or complexity exceptions are needed.
