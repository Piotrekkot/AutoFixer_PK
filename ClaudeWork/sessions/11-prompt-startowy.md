# Prompt startowy: sesja 11

Kontynuujemy zadanie rekrutacyjne Autofixer (aplikacja Expo dla kierowców). Kod jest gotowy, przetestowany i po code review (sesja 10, commit `75ec828`). Zostało **oddanie**: nagranie, README, mail.

**Najpierw kontekst (krótko, 2–3 zdania potwierdzenia):**
- `CLAUDE.md`, `ClaudeWork/PLAN.md` (etap 4), `ClaudeWork/SUBMISSION.md`, `ClaudeWork/TESTS.md` (raport testów i znaleziska), `README.md`.
- **Nie przepisuj kodu.** Sesja 10: testy 140/140 (`evals/logic.test.ts`, `evals/data-integrity.test.ts`), poprawki D-046 (stopka „Znajdź warsztat” + „Pokaż mechanikowi” dla napraw bez części), D-047 (`genericKeywords`), R1/R2/R9, Z3/Z4. Reszta znalezisk jest w README → „Co dalej”.
- **Sprawdzone, nie powtarzaj:** świeży klon z GitHuba działa wg README, 18 scenariuszy E2E na emulatorze (`TESTS.md`), haptyka, TalkBack (sesja 08), duża czcionka, „Usuń animacje”.
- **Pułapki emulatora:** `TIPS.md` → „Testowanie na emulatorze” (gest tylko przez `input motionevent`, klikanie po ref, nie po x,y).
- **Emulator:** Metro na 8082, `adb reverse tcp:8082 tcp:8082`, `adb shell am start -a android.intent.action.VIEW -d "exp://127.0.0.1:8082?__expo_disable_fab=1"`. Urządzenie w mobile-mcp: `Pixel_10`. Telefon: `exp://192.168.0.100:8082`.

**Kolejność:**
1. **Ja na telefonie:** TalkBack po poprawce R2: odpowiedź w drawerze nie przenosi fokusu na tytuł, a zmiana snapu nadal przenosi. Odhaczam w `PLAN.md`.
2. **Nagranie 30–60 s** z emulatora (`TIPS.md` → „Nagranie ekranu”). Scenariusz: chip → odpowiedź → snap → wymiana → koszyk → zamknięcie gestem → karta „Ostatnia diagnoza” → tryb serwisowy z korektą przebiegu. Potem GIF do README.
3. **README:** GIF, **realny czas** (dziennik w `PLAN.md`, uzupełniam czasy sesji), liczba sesji (10+).
4. **`SUBMISSION.md`:** odhaczenie checklisty, opis decyzji (3–5 zdań), workflow z AI, szkic maila. Mail wysyłam sam.

Każdy etap: `npx tsc --noEmit` + `npx expo lint` + `npm test`. Limit debugowania z `CLAUDE.md` obowiązuje. Commit tylko po mojej akceptacji.

Koryguj mnie, jeśli coś proponuję nieoptymalnie. Działamy sprawnie.
