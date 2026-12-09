---
name: autofixer-dev-setup
description: "Autofixer dev setup decided in session 02 - launch dir, haptics on OnePlus 8 Pro, mobile-mcp, Stop typecheck hook, own drawer"
metadata:
  node_type: memory
  type: project
  originSessionId: 6b9a5b0f-6432-4110-95c7-64fc6acd9738
  modified: 2026-12-09T13:05:55.000Z
---

Decided 2026-12-09 (session 02, see DECISIONS D-013…D-016):
- Launch Claude Code from `C:\Autofixer\AutoFixer_PK` (repo root), not `C:\Autofixer`; otherwise the repo's `.claude/settings.json` and `.mcp.json` are not loaded. This memory folder may then differ: restore from `ClaudeWork/claude-memory/` if missing.
- Haptics are tested by the author on a physical **OnePlus 8 Pro** via Expo Go (emulator does not vibrate). Android: prefer `performAndroidHapticsAsync`.
- `mobile-mcp` (pinned 1.0.21, `.mcp.json`) lets Claude screenshot/tap the Pixel_10 emulator itself; use it to verify UI before saying "done".
- Stop hook runs `tsc --noEmit` when uncommitted .ts/.tsx exist; `git commit`/`push` are "ask" rules.
- Drawer is custom (Reanimated 4 + GH 3), not @gorhom (Reanimated ≥4.6 bugs); chart = animated Views; Share from react-native.

**Why:** verified against SDK 58 docs and the Expo Go 58.0.6 APK; author accepted all proposals.
**How to apply:** don't reopen these choices without new evidence. See [[autofixer-recruitment-task]].
