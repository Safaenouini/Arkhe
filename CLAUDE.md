# CLAUDE.md

## About Arkhe
Arkhe is a local-first PWA for gathering and organizing resources.
All data stays on the user's device. There is no server and no accounts.

## Tech stack
- Vite + React (JavaScript, not TypeScript)
- Tailwind CSS for styling and themes
- Dexie.js (IndexedDB) for storage
- vite-plugin-pwa for install and offline support
- React Router with HashRouter, hosted on GitHub Pages

## Rules
- All saving and loading goes through src/storage.js only.
- One component per file in src/components/.
- Never put API keys, passwords or personal data in the code.
- Work on one feature branch per task and merge through a pull request.
- Write commit messages that say what changed and why.

## How I work with Claude
I'm learning, so explain every line of code you suggest.
I review all code before it's committed.