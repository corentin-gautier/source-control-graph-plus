---
id: doc-4
title: "Architecture"
type: specification
---

Plain JavaScript, no build step, no dependency.

## Modules

| File | Role |
| --- | --- |
| `extension.js` | VS Code side: command registration, quick picks and input boxes, confirmations, messages, l10n of errors |
| `editor.js` | The editor git runs during an interactive rebase: hands the file to the extension, waits for its answer |
| `reword.js` | Git side: every operation as an async function over `git` (via `execFile`), no VS Code import, so it is testable alone |

- Errors the user should see are `RewordError` codes (`dirty`, `merges`, `conflicts`, `notInHead`, `root`…), turned into text in `extension.js`; otherwise git's stderr.
- Graph commands receive `(sourceControl, historyItem[, ref])`: the repository root and the commit or ref id. Timeline passes `(item, uri)`; the repository is found from the file.
- The force push choice lives in `globalState`.

## How the Git operations work

| Operation | Done with |
| --- | --- |
| Edit | `commit-tree` with the old tree and parents, new message and author; HEAD by `update-ref`, older commit by `rebase --onto` (same tree, so no conflict) |
| Add staged changes | `commit --fixup`, then `rebase -i --autosquash --autostash` (no editor); HEAD by `commit --amend` |
| Squash | `commit-tree` with HEAD's tree on the commit's parents, then `update-ref` |
| Drop | `rebase --onto <parent> <commit>` |
| Revert | `revert --no-edit [-m parent]` |
| Reset | `reset --soft|--mixed|--hard` |
| Force push | `push --force-with-lease=<ref>:<sha seen at inspect>` |
| Fetch into | `fetch <remote> refs/heads/<b>:refs/heads/<local>` (fast-forward only) |
| Interactive rebase | `rebase -i`; `GIT_SEQUENCE_EDITOR` and `GIT_EDITOR` run `editor.js` (Electron as Node), which sends the file path over a socket and waits for the extension to answer once the tab is closed |
| Abort | `rebase --abort` (then soft reset for add staged changes), `revert --abort`, `merge --abort` |

## Safety rules

- `inspect` checks before any rewrite: commit is an ancestor of HEAD, no operation in progress, clean tree (untracked files allowed), linear history from the commit to HEAD (a plain rebase would flatten merges).
- It also tells whether the commit is already on the upstream (pushed → force push needed).
- Rebases other than the interactive one run with `GIT_SEQUENCE_EDITOR=:` and `GIT_EDITOR=:`; a stop leaves the rebase in progress, reported as `conflicts`.
- The commit picker lists the first-parent history back to the first merge, since anything past it is refused.
