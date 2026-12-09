# Prompt startowy: sesja 09

Kontynuujemy zadanie rekrutacyjne Autofixer (aplikacja Expo dla kierowców). Etapy A–E planu 03 są zrobione: typy, dane i logika (05), ekran główny (06), drawer z diagnozą (07), szlif, dostępność i sprzątanie (08). Teraz **ostatni punkt etapu D (porównanie z mockami)** i **etap 4 w `PLAN.md`: README, nagranie, oddanie**.

**Najpierw kontekst (krótko, 2–3 zdania potwierdzenia):**
- `CLAUDE.md`, `ClaudeWork/PLAN.md` (etap 4), `ClaudeWork/SUBMISSION.md`, `ClaudeWork/DECISIONS.md` (D-001…D-044, do sekcji „Decyzje” w README), `ClaudeWork/CONCEPT.md` (teza), `ClaudeWork/AI_WORKFLOW.md` (do sekcji „Workflow z AI”), `ClaudeWork/TIPS.md` (nagranie ekranu).
- **Kod gotowy, nie przepisuj.** Sesja 08 dodała:
  - `src/hooks/use-accessibility-focus.ts`: fokus czytnika po zamknięciu drawera idzie na wynik (D-042), sprawdzony na telefonie;
  - `src/hooks/use-large-text.ts`: od `fontScale` 1,2 wiersze przycisków przechodzą w kolumnę (D-043);
  - przy reduced motion nie ma `entering` / `layout` (D-044, wcześniej treść była niewidoczna);
  - `serviceAssumption` w `src/lib/service.ts`, kwoty „0 zł”.
- **Sprawdzone, nie powtarzaj:** haptyka na OnePlus 8 Pro OK; TalkBack (fokus) OK na telefonie; duża czcionka 130% i 200% OK; „Usuń animacje” OK; `expo-doctor` 20/20; testy 37/37. TalkBacka na emulatorze nie włączysz z `adb`.
- **Ustalenia:** repo **nie ma konfiguracji Prettiera**: nie uruchamiaj go (styl: pojedyncze cudzysłowy, ~120 znaków, `bracketSameLine`). Zdjęcie `agm.jpg` jest poglądowe (decyzja autora).
- **Emulator:** Metro na 8082, `adb reverse tcp:8082 tcp:8082`, `adb shell am start -a android.intent.action.VIEW -d "exp://127.0.0.1:8082?__expo_disable_fab=1"`. Po `force-stop` start bywa zawodny: odczekaj ~12 s i sprawdź `topResumedActivity`. Urządzenie w mobile-mcp: `Pixel_10`. Telefon: `exp://192.168.0.100:8082`.
- **Mocki:** canvas z sesji 04 (link w pamięci `autofixer-design-canvas`), artboardy: Home, HomeParts, Korekta, Drawer, Drawer2, HomeAfter, PartsResults.

**Kolejność:**
1. **Przegląd z mockami:** zrzuty z emulatora obok artboardów (odstępy, hierarchia, safe area, status bar, stany puste). Lista rozbieżności → poprawiam tylko te, które akceptuję.
2. **README** (po polsku, zwięźle):
   - teza produktu;
   - GIF / nagranie;
   - uruchomienie (`npm install`, `npx expo start`, Expo Go);
   - co jest na ekranie i w drawerze (mapowanie na wymagania z maila);
   - kluczowe decyzje z linkami do `DECISIONS.md`;
   - haptyka (tabela zdarzeń);
   - dostępność;
   - dane symulowane i kontrakt LLM (`evals/`);
   - **realny czas** (dziennik w `PLAN.md`);
   - „Co dalej”;
   - workflow z AI (`ClaudeWork/`, eksporty sesji).
3. **Nagranie 30–60 s** z emulatora (scenariusz: chip → odpowiedź → snap → wymiana → koszyk → zamknięcie → karta „Ostatnia diagnoza” → tryb serwisowy z korektą) → GIF do README.
4. **Opcjonalnie, z etapu 3b (tylko jeśli starczy czasu):** `src/lib/adam-tools.ts` (sygnatury), `src/lib/analytics.ts` (no-op). Inaczej → README „Co dalej”.
5. `SUBMISSION.md`: checklista i szkic maila.

Każdy etap: `npx tsc --noEmit` + `npx expo lint` + `npm test` + zrzut z emulatora. Limit debugowania z `CLAUDE.md` obowiązuje. Commit po każdym działającym etapie, zawsze po mojej akceptacji.

Koryguj mnie, jeśli coś proponuję nieoptymalnie. Działamy sprawnie.
