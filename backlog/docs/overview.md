---
id: doc-2
title: "Overview"
type: readme
---

## What it is

- For VS Code users who work in the built-in Source Control Graph and miss history editing and branch actions.
- Adds entries to the graph's right-click menu: no new view, no webview, nothing to keep in sync.
- Publisher `corentin-gautier`, ID `corentin-gautier.source-control-graph-plus`, MIT, VS Code ≥ 1.100.
- Depends on the built-in Git extension (`vscode.git`) and on Git.
- English and French (`package.nls*.json`, `l10n/`).

## The proposed API

- The graph's context menus (`scm/historyItem/context`, `scm/historyItemRef/context`) are the proposed API `contribSourceControlHistoryItemMenu`.
- VS Code shows them only for allowed extensions: users add the ID to `enable-proposed-api` in `argv.json` (Preferences: Configure Runtime Arguments), then restart.
- Without it, only Edit Commit is reachable: Timeline, Command Palette, Source Control view `...` menu.
- The Marketplace publish passes `--allow-proposed-apis contribSourceControlHistoryItemMenu`.

## Names

| Version | Name | ID |
| --- | --- | --- |
| 0.5 | Amend Any Commit | `corentin-gautier.amend-any-commit` |
| 0.7 | Graph Commit Tools | same |
| 0.8 | Source Control Graph Plus | `corentin-gautier.source-control-graph-plus` (new: users reinstall and update `argv.json`) |
