---
id: doc-5
title: "Testing and release"
type: guide
---

Commands: the root README, Development section.

## Test

- `npm test` runs `test/reword.test.js`: `reword.js` on throwaway repositories in the temp folder (HEAD, middle and root commits, dirty tree, merges, pushed detection, author edits, force push, listing, and the other operations).
- Needs a Git identity (CI sets one).
- The VS Code side has no automated test: try it from a `.vsix` installed in VS Code.

## Package

- `npx @vscode/vsce package` builds the `.vsix`; `.vscodeignore` leaves out `.github/`, `test/`, `tools/`, `images/`, `backlog/`.
- Icon: `tools/draw-icon.py` (Pillow, VS Code's codicon font) draws `icon.png`.

## CI and release

- `ci.yml`: on push to `main` and pull requests, tests then package.
- `release.yml`: on a `v*` tag.
  1. Checks the tag matches `package.json`'s version.
  2. Tests and packages.
  3. Publishes to the VS Code Marketplace (Trusted Publishing, OIDC, no token) and Open VSX (Trusted Publishing).
  4. Creates a GitHub release with the `.vsix`.
- To release: bump `version` in `package.json`, add a `CHANGELOG.md` entry, push a matching tag.
