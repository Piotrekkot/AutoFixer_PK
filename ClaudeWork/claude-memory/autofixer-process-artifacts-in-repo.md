---
name: autofixer-process-artifacts-in-repo
description: "In the Autofixer project all plans, reviews and AI-workflow notes go into the public repo; log AI strengths each session"
metadata:
  node_type: memory
  type: feedback
  originSessionId: b12d096b-ad74-47f4-befb-7b99af81fbfe
  modified: 2026-12-09T12:47:44.407Z
---

For the Autofixer recruitment project, plans (incl. plan-mode plans from ~/.claude/plans), analyses and reviews are copied into `ClaudeWork/plans/` etc. and committed publicly. This is a deliberate exception: the recruiter evaluates the AI workflow. After each session add a short entry to `ClaudeWork/AI_WORKFLOW.md` (the user's strengths working with AI), prepare an export filename and a next-session start prompt in `DLA_REKRUTERA/sesje/prompty-startowe/` (exports go to `DLA_REKRUTERA/sesje/`; recruiter-facing files live in `DLA_REKRUTERA/` since session 11).

**Why:** the user explicitly asked for this; it is graded evidence of how they work with AI.

**How to apply:** follow the end-of-session checklist in the project's CLAUDE.md. See [[autofixer-recruitment-task]].
