# Prompt startowy: sesja 02

Uruchom Claude Code w `C:\Autofixer\AutoFixer_PK` (tam leży `CLAUDE.md`) i wklej:

---

Kontynuujemy zadanie rekrutacyjne Autofixer (aplikacja Expo dla kierowców). To sesja 02, poprzednia (01) skończyła się eksportem i /clear.

**Najpierw przeczytaj kontekst:** `CLAUDE.md`, `ClaudeWork/PLAN.md`, `ClaudeWork/plans/01-koncepcja-v2.md` (zatwierdzony, **jeszcze niewykonany**: na razie go nie wykonuj), `ClaudeWork/DECISIONS.md`, `ClaudeWork/AI_WORKFLOW.md`. Treść zadania jest w `ClaudeWork/start/email.md`. Potwierdź w 3–4 zdaniach, że rozumiesz stan projektu.

**Porządki z sesji 01:** przygotuj do commita eksport `ClaudeWork/sessions/01-setup-research-koncepcja.txt` i uzupełnij spis w `ClaudeWork/sessions/README.md`. Pamiętaj: commit i push tylko po mojej akceptacji (pokaż pliki i komunikat).

**Cel tej sesji: audyt setupu, zanim zaczniemy budować.**
1. **Środowisko i projekt:** sprawdź `npx expo-doctor`, `npx tsc --noEmit` i `npx expo lint`. Sprawdź, czy szablon startuje na emulatorze Pixel_10 przez Expo Go (`npx expo start` → `a`) i czy wersja Expo Go pasuje do SDK 58. Napraw tylko oczywiste problemy, pamiętając o limicie debugowania.
2. **Zależności pod koncepcję:** porównaj `package.json` z tym, czego wymaga plan (drawer, wykres, haptyka, obrazy, testy i ewaluacje z jest-expo, Share). Każdą bibliotekę zweryfikuj w dokumentacji SDK 58 pod kątem kompatybilności z Expo Go. **Nie instaluj jeszcze.** Przedstaw listę z rekomendacją.
3. **Narzędzia pracy z AI:** zaproponuj, co realnie ułatwi to zadanie:
   - **skille** (co daje włączony plugin `expo@claude-plugins-official`? czy są inne przydatne?),
   - **serwery MCP** (np. podgląd i sterowanie emulatorem Androida, żebyś sam widział UI i robił zrzuty; aktualna dokumentacja Expo/bibliotek),
   - **ustawienia Claude Code:** czy da się zapisywać plany z plan mode od razu do `ClaudeWork/plans/`; allowlista uprawnień, żeby było mniej pytań; ewentualne hooki (np. typecheck po edycji).

   Dla każdej propozycji: co daje, koszt/ryzyko i rekomendacja tak/nie. Instaluj dopiero po mojej akceptacji.
4. Zapisz decyzje w `DECISIONS.md`, zaktualizuj `PLAN.md` i na koniec sesji dopisz krótki wpis do `AI_WORKFLOW.md`.

Koryguj mnie, jeśli coś proponuję nieoptymalnie. Dawno nie robiłem mobile.
