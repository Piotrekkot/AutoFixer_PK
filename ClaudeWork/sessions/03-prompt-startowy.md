# Prompt startowy: sesja 03

> **Uruchom Claude Code z `C:\Autofixer\AutoFixer_PK`** (root repo), nie z `C:\Autofixer`. Tylko wtedy działają `.claude/settings.json` (plugin expo, allowlista, hook typecheck, `plansDirectory`) i `.mcp.json` (mobile-mcp).

---

Kontynuujemy zadanie rekrutacyjne Autofixer (aplikacja Expo dla kierowców). To sesja 03. Poprzednia (02: audyt setupu) skończyła się eksportem i /clear.

**Najpierw kontekst:**
- przeczytaj `CLAUDE.md`, `ClaudeWork/PLAN.md`, `ClaudeWork/DECISIONS.md` (szczególnie D-006, D-007, D-013…D-016), `ClaudeWork/plans/01-koncepcja-v2.md` i `ClaudeWork/AI_WORKFLOW.md`;
- sprawdź, czy widzisz swoją pamięć (wpis „Autofixer dev setup”). Jeśli nie, bo folder pamięci zmienił się po zmianie katalogu startowego, przywróć ją ze snapshotu `ClaudeWork/claude-memory/`.

Potwierdź w 2–3 zdaniach stan projektu.

**Sprawdzenie narzędzi (krótko):**
1. Czy skille pluginu expo są widoczne (np. `expo-animation`)?
2. Czy `mobile-mcp` jest zatwierdzony (`/mcp`)? Zrób jeden zrzut emulatora przez MCP.
3. Czy hook Stop jest zarejestrowany (`/hooks`)?

**Cel sesji: wykonać plan 01 (koncepcja v2).** Bez stylów i bez kodu aplikacji.
1. Zrób to, co plan wypisuje w „Pliki do zmiany po akceptacji”: `CONCEPT.md`, `DECISIONS.md` (decyzje dostają kolejne wolne numery od D-017), `RESEARCH.md`, `DESIGN.md`, `CLAUDE.md` + `PLAN.md`, pamięć.
2. Plan mode: sprawdź, czy plan zapisuje się od razu w `ClaudeWork/plans/` (`plansDirectory`). Jeśli nie, skopiuj ręcznie i zanotuj w D-016.
3. Na koniec procedura z `CLAUDE.md` („Koniec sesji”). Commit tylko po mojej akceptacji.

Mam też swój plik `ClaudeWork/design/designprompt.md` (jeszcze niezacommitowany) do sesji stylów. Na razie go nie wykonuj.

Koryguj mnie, jeśli coś proponuję nieoptymalnie.
