---
title: "feat: add a link to recommend the app"
date: 2026-12-02
branch: feat/share-app
request-source: Claude Code session, 2026-12-02
---

## Request

Add a way to recommend the app to a friend, as the sibling app SOS My Language does.

## Changes

- **Frontend**: Settings has a "Recommend this app" card with a button that copies a link to the app's page on sosmy.app in the user's language. The plain address is shown next to it, to copy by hand if copying fails.
- The link carries `utm_source=sos-my-interview`, `utm_medium=referral`, and `utm_campaign=app_share`. Nothing in it identifies the user, and copying it sends nothing.
- **Desktop**: the permission handler denied `clipboard-sanitized-write`, which copying needs, so it is now allowed. The allowed permissions moved to `desktop/src/permissions.ts` to be tested.
- **Texts** in all 19 languages; all but English and Korean are AI translations.
- **Docs**: a section in `README.md`. `README.ko.md` is unchanged: what the app does, installing, and first setup stay the same.

## Verification

- `cd frontend && npm test`: 140 passed; `npm run build` passes.
- `cd desktop && npm test`: 51 passed; `npx tsc --noEmit` passes.
- `cd backend && uv run pytest`: 121 passed, 3 live tests deselected.
- All 19 addresses answer 200 on the live site.
- Not done: copying the link in the running app.
