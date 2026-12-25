---
id: doc-3
title: "Actions"
type: specification
---

User-facing wording: the README.

## On a commit

| Action | Behaviour |
| --- | --- |
| Edit Commit... | Subject, description, author, author date of any commit on the current branch |
| Add Staged Changes to This Commit | Folds the staged changes into it; unstaged ones set aside and put back |
| Squash Commits from Here to HEAD... | One commit, messages joined, author and date of the oldest; local changes untouched |
| Drop Commit... | Removes it after confirmation; not the root commit |
| Revert Commit... | New commit undoing it; for a merge, choose the parent |
| Merge into Current Branch... | Merge commit (`--no-ff`, default), fast-forward (only when possible), squash (staged, not committed); merges the branch pointing at it when there is one |
| Rebase Current Branch on This Commit... | Confirmation with the count of replayed commits, warns when pushed ones are rewritten; on an older commit of the current branch, interactive: the todo list (and reword/squash messages) opens in an editor, closing the tab goes on, Cancel or an empty list aborts |
| Reset Current Branch to This Commit... | Soft, mixed (default) or hard; hard asks first when there are uncommitted changes |

- Merge, rebase and squash are hidden on the current commit.
- Edit Commit is also in the Timeline, the Command Palette (Git: Edit a Commit..., then pick a commit) and the Source Control `...` menu.

## On a commit's branches and tags

VS Code puts ref actions in the commit's menu; each opens the list of that commit's branches or tags.

| Action | Behaviour |
| --- | --- |
| Rename Branch... | Local; name checked as typed (valid, free); upstream kept, remote name unchanged |
| Push Branch... | Local; to its upstream, or a chosen remote set as upstream; Force Push uses `--force-with-lease` |
| Fetch into Local Branch... | Remote; creates or fast-forwards a local branch without checkout; refused for the current branch |
| Push Tag... | To a chosen remote |
| Copy Branch Name, Copy Tag Name | Clipboard |

## The edit list

- A quick pick of fields; Enter edits one in an input box, then returns to the list on Apply.
- Description: one-line box, `⏎` stands for a line break (a button adds one).
- Author `Name <email>`, with a button for the Git identity; date `YYYY-MM-DD HH:MM:SS +HHMM`, with a "now" button.
- Force push after editing: a checkbox, active only when the commit is already pushed; greyed out with the reason otherwise. The choice is remembered. Unticked: a warning to force push by hand.

## Refusals and conflicts

- Edit refuses: uncommitted changes, a rebase or merge in progress, a merge commit between the commit and HEAD, a commit not on the current branch.
- Rebase refuses with uncommitted changes.
- On conflicts (add staged changes, drop, merge, rebase, revert): resolve in Source Control, or the Abort button puts everything back (for add staged changes, the changes staged again).
