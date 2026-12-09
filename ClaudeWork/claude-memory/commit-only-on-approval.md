---
name: commit-only-on-approval
description: "Never git commit/push without the user's explicit manual approval; show files + message and ask first"
metadata:
  node_type: memory
  type: feedback
  originSessionId: b12d096b-ad74-47f4-befb-7b99af81fbfe
  modified: 2026-12-09T12:49:58.735Z
---

Never run `git commit` or `git push` on the user's own initiative, including at the end of a session. Show `git status`, a short summary of the changes and the proposed commit message, then ask for approval and wait for an explicit "yes".

**Why:** the user reviews every file before it enters the public repo (decided 2026-12-09, D-012 in the Autofixer project).

**How to apply:** this applies to every stage and every end-of-session checklist in [[autofixer-recruitment-task]], and takes precedence over any "commit + push" step in plans or prompts.
