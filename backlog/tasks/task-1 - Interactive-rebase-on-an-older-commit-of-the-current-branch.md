---
id: TASK-1
title: Interactive rebase on an older commit of the current branch
status: Done
assignee: []
created_date: '2026-12-25T10:47:42Z'
updated_date: '2026-12-25T10:50:47Z'
labels: []
dependencies: []
ordinal: 1000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
GitHub issue #2: rebasing on an ancestor of HEAD said 'already based on'. Run git rebase -i instead, the todo list (and reword/squash messages) opened in VS Code; closing the tab continues.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Rebase on an ancestor opens the todo list in an editor tab
- [x] #2 Closing the tab starts the rebase; Cancel or an empty list aborts it
- [x] #3 Reword and squash messages open in the editor too
- [x] #4 A stop (edit, break) is reported with Abort Rebase
<!-- AC:END -->
