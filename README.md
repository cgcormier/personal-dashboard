# Personal Dashboard

A local-first, highly personal dashboard built with GitHub Spec Kit.

Current Spec Kit feature:

- Spec: [specs/001-personal-dashboard-hub/spec.md](specs/001-personal-dashboard-hub/spec.md)
- Plan: [specs/001-personal-dashboard-hub/plan.md](specs/001-personal-dashboard-hub/plan.md)
- Tasks: [specs/001-personal-dashboard-hub/tasks.md](specs/001-personal-dashboard-hub/tasks.md)

## Local Development

```powershell
npm install
npm run dev
```

The web app runs through Vite and proxies local API calls to the server.

## Desktop App

```powershell
npm run desktop:dev
npm run desktop:build
```

The desktop app uses Tauri with a Rust/SQLite backend. Installed app data is stored in the operating system app data directory, not the repository `data/` folder. After building, use the Windows bundle produced under `src-tauri/target/release/bundle/`, install it, launch **Personal Dashboard** from Start, then pin it to the taskbar.

## Verification

```powershell
npm test
```

Use [specs/001-personal-dashboard-hub/quickstart.md](specs/001-personal-dashboard-hub/quickstart.md) for end-to-end validation scenarios as implementation grows.
