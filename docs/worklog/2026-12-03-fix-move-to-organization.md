---
title: "fix: follow the repository to the sosmyapp organization"
date: 2026-12-03
branch: fix/move-to-organization
request-source: Claude Code session, 2026-12-03
---

## Request

The repository moved from a personal account to the GitHub organization `sosmyapp`. Find everything that depends on its address and update it.

## Changes

- **In-app updates** (`desktop/src/update.ts`): the repository is now `sosmyapp/sos-my-interview`. This is more than a link: the updater accepts only downloads and release pages that start with the repository's address. GitHub now reports the new address for every release, so the old value made the app refuse the archive.
- **README.md, README.ko.md**: the badges and the download links use the new address.
- **Left as they are**: the copyright holder in `LICENSE`, and the app id `local.sos-my-interview`, which the updater compares before it replaces the app.

Mac apps up to v0.9.0 have the old address built in and cannot install the next version by themselves. GitHub redirects the old address, so they should still report the new version and link to its page; those users download it by hand once. The notes of the next release should say so. The redirect lasts only while no repository with this name exists under the old account.

Accepting both addresses was rejected: it cannot help apps that are already installed, and GitHub no longer reports the old one.

## Verification

- Changed the addresses in `desktop/tests/update.test.ts` first: 3 tests failed against the old address, and pass after the fix.
- `cd desktop && npm test` (51 passed) and `npx tsc --noEmit`.
- `cd backend && uv run pytest` (142 passed, 3 live tests deselected).
- `cd frontend && npm test` (144 passed) and `npm run build`.
- GitHub's latest release reply (v0.9.0) reports download addresses under `sosmyapp/sos-my-interview`, the API answers requests to the old address with a redirect, and the CI badge answers HTTP 200.
- No tracked file outside `docs/worklog` names the old address.
- Not tested: updating an installed app to a new release.
