---
name: commit-only-on-approval
description: "Never git commit/push without the user's explicit manual approval; show files + message and ask first"
metadata:
  node_type: memory
  type: feedback
  originSessionId: b12d096b-ad74-47f4-befb-7b99af81fbfe
  modified: 2026-12-09T13:10:54.881Z
---

Never run `git commit` or `git push` on the user's own initiative, including at the end of a session. Show `git status`, a short summary of the changes and the proposed commit message, then ask for approval and wait for an explicit "yes".

**Why:** the user reviews every file before it enters the public repo (decided 2026-12-09, D-012 in the Autofixer project).

**Manual-mode prompt, not just chat consent (2026-12-09, session 02):** a "commituj" in chat is not enough. The user wants to click accept in Claude Code's permission dialog, as in manual mode, also when auto mode is on. This is enforced by `ask` rules for `git commit`/`git push` in `C:\Autofixer\.claude\settings.json` (launch dir) and in the repo's `.claude/settings.json`. Run commit and push as **separate plain commands** (`git commit ...`, then `git push ...`, without `-C` or chaining), so each one matches its rule and the user gets two dialogs. If a commit ever runs without a dialog, say so and fix the rule.

**How to apply:** this applies to every stage and every end-of-session checklist in [[autofixer-recruitment-task]], and takes precedence over any "commit + push" step in plans or prompts.
