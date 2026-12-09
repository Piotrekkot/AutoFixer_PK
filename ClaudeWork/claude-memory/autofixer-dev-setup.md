---
name: autofixer-dev-setup
description: "Autofixer dev setup decided in session 02 - sessions start in repo root, haptics on OnePlus 8 Pro, mobile-mcp, Stop typecheck hook, own drawer"
metadata:
  node_type: memory
  type: project
  originSessionId: 6b9a5b0f-6432-4110-95c7-64fc6acd9738
  modified: 2026-12-09T14:37:02.444Z
---

Decided 2026-12-09 (session 02, see DECISIONS D-013…D-016):
- Since session 03 sessions start in the repo root `C:\Autofixer\AutoFixer_PK`; repo `.claude/settings.json` loads (expo plugin skills, mobile-mcp). Memory dir is `C--Autofixer-AutoFixer-PK` (restored from `ClaudeWork/claude-memory/`). Topic closed: don't bring up launch location again.
- Haptics are tested by the author on a physical **OnePlus 8 Pro** via Expo Go (emulator does not vibrate). Android: prefer `performAndroidHapticsAsync`.
- `mobile-mcp` (pinned 1.0.21, `.mcp.json`) lets Claude screenshot/tap the Pixel_10 emulator itself; use it to verify UI before saying "done".
- mobile-mcp device id is `Pixel_10` (not `emulator-5554`). If Expo Go hangs loading, use `adb reverse tcp:<port>` + `exp://127.0.0.1:<port>?__expo_disable_fab=1` (session 06; an old Metro may hold 8081).
- Stop hook runs `tsc --noEmit` when uncommitted .ts/.tsx exist; `git commit`/`push` are "ask" rules.
- Drawer is custom (Reanimated 4 + GH 3), not @gorhom (Reanimated ≥4.6 bugs); chart = animated Views; Share from react-native.

**Why:** verified against SDK 58 docs and the Expo Go 58.0.6 APK; author accepted all proposals.
**How to apply:** don't reopen these choices without new evidence. See [[autofixer-recruitment-task]].
