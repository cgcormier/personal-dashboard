---
name: local-development
description: Use when setting up, running, or verifying the personal-dashboard local TypeScript app, especially Spec Kit hooks, dev servers, or browser workflow tests.
---

# Local Development

## Verified Commands

- Run unit and integration tests with `npm test`.
- Run Rust desktop backend tests with `cargo test` from `src-tauri/`.
- Run the production build with `npm run build`.
- Start the local app with `npm run dev`; the API listens on `http://127.0.0.1:8787` and the web UI listens on `http://127.0.0.1:5173`.
- Build the Windows desktop app with `npm run desktop:build`; installers are written under `src-tauri/target/release/bundle/`.

## Local Hazards

- The Spec Kit agent-context PowerShell hook should be run with `$env:SPECKIT_PYTHON='python'` because `python` has PyYAML available while `python3` does not in this workspace.
- Playwright should use the installed Chrome channel from `playwright.config.ts`; downloading bundled Chromium timed out in this workspace.
- Do not run `npm audit fix --force` casually. The current dependency tree may require breaking upgrades, so inspect audit output before changing versions.
- Tauri Windows bundling requires an ICO path in `src-tauri/tauri.conf.json`; keep `src-tauri/icons/icon.ico` present even before custom branding.
- Keep `rusqlite` on the stable-compatible pinned line in `src-tauri/Cargo.toml`; the latest line pulled a `libsqlite3-sys` build script that failed on this toolchain.
