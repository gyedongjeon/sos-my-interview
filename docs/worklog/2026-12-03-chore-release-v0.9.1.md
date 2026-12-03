---
title: "chore: release v0.9.1"
date: 2026-12-03
branch: chore/release-v0.9.1
request-source: Claude Code session, 2026-12-03
---

## Request

Release the new repository address that was merged since `v0.9.0`, and tell users of older Mac apps that they have to install this version once by hand.

## Changes

- **Version 0.9.1** in `backend/pyproject.toml`, `frontend/package.json`, and
  `desktop/package.json`, with their lock files. PATCH is raised because there is only a fix since
  `v0.9.0`: the app looks for updates in the `sosmyapp` organization (#32).
- **Release notes** (`.github/scripts/release-notes.sh`), **README.md**, **README.ko.md**: Mac apps
  up to 0.9.0 accept downloads only from the old address, so they cannot install newer versions by
  themselves. The notes promised automatic updates from 0.3.0 on; they now say 0.9.1, and explain
  the one manual installation. The script was changed rather than this release's text alone, since
  the same users may skip to any later version.

After this is merged, the merge commit is tagged `v0.9.1`. The release workflow then publishes
the dmg and the zip, and the Windows job adds the installer to the same release.

## Verification

- `.github/scripts/check-version.sh v0.9.1` passes, so the tag will match the three packages.
- Ran `.github/scripts/release-notes.sh v0.9.1` on a stand-in file and read the printed notice.
- `uv lock --check` passes. `cd backend && uv run pytest`: 142 passed, 3 live tests deselected;
  `cd frontend && npm test`: 144 passed, and `npm run build` passes; `cd desktop && npm test`:
  51 passed, and `npx tsc --noEmit` passes.
