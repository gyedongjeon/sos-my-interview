---
title: "feat: show the other SOS apps in Settings"
date: 2026-12-02
branch: feat/more-apps
request-source: Claude Code session, 2026-12-02
---

## Request

Recommend the other apps of the SOS series in Settings, as the sibling app SOS My Language does.

## Changes

- **Backend**: `GET /api/other-apps?locale=` reads the list at `https://sosmy.app/api/v1/apps/<locale>.json` and its icons, leaves out this app, and keeps the list in memory until the app is closed. Icons are handed to the page as data addresses, so the page itself asks the site for nothing.
    - The request carries the app's name as its User-Agent, since the site refuses Python's own.
    - An entry that cannot be read, or whose link is not on `https://sosmy.app/`, is left out; an icon from elsewhere is not loaded.
- **Settings**: a "More SOS apps" card after "Recommend this app", in the user's language. It is left out when the list cannot be loaded, and neither shown nor asked for before a model is set up, when Settings is the welcome page.
- **Links** open in the browser and carry `utm_campaign=app_list`. The parts shared with the recommend link were named first, as a structural change.
- **Texts** in all 19 languages (AI translations outside English and Korean). Both READMEs say what is asked of the site.

Considered and rejected: a list fixed in the app, which would need a release for each new app.

## Verification

- `cd backend && uv run pytest`: 142 passed, 3 live tests deselected.
- `cd frontend && npm test`: 144 passed; `npm run build` passes.
- `cd desktop && npm test`: 51 passed; `npx tsc --noEmit` passes.
- All 19 lists answer 200. The backend's function was run against the live site in Korean, English, and Traditional Chinese: both other apps came, with icons.
- The desktop app, run from the checkout on macOS, was looked at by the requester, who approved it.
