---
title: "chore: release v0.9.0"
date: 2026-12-02
branch: chore/release-v0.9.0
request-source: Claude Code session, 2026-12-02
---

## Request

Run CI on `main`, which GitHub had not started during an outage, and release what was merged since `v0.8.0`.

## Changes

- **Version 0.9.0** in `backend/pyproject.toml`, `frontend/package.json`, and
  `desktop/package.json`, with their lock files. MINOR is raised because there are new features
  since `v0.8.0`, and nothing breaks saved data or the way the app is installed:
  - Settings has a link to recommend the app, in the user's language (#29).
  - Settings shows the other SOS apps, from the list on sosmy.app (#30).

After this is merged, the merge commit is tagged `v0.9.0`. The release workflow then publishes
the dmg and the zip, and the Windows job adds the installer to the same release.

## Verification

- CI started by hand on `main` with #29 and #30 merged: every job passed, including the live LLM
  tests and the Windows job.
- `.github/scripts/check-version.sh v0.9.0` passes, so the tag will match the three packages.
- `uv lock --check` passes. `cd backend && uv run pytest`: 142 passed, 3 live tests deselected;
  `cd frontend && npm test`: 144 passed, and `npm run build` passes; `cd desktop && npm test`:
  51 passed, and `npx tsc --noEmit` passes.
