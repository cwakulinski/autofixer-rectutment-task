---
description: Run the reviewer subagent on a diff
agent: reviewer
subagent: true
---

Review the changes using this scope and task context: $ARGUMENTS

Read the applicable task brief as described in `AGENTS.md` before reviewing. If no diff range is specified, review local changes, including staged, unstaged, and relevant untracked files. If there are no local changes, report that and ask for a diff range.
