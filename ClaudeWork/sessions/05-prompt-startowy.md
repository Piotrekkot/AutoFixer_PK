# Prompt startowy: sesja 05

Kontynuujemy zadanie rekrutacyjne Autofixer (aplikacja Expo dla kierowców). Sesja 04 ustaliła styl i tokeny; teraz **budujemy konkretne ekrany i scenariusze**.

**Najpierw kontekst (krótko, 2–3 zdania potwierdzenia):**
- `CLAUDE.md`, `ClaudeWork/PLAN.md`, `ClaudeWork/CONCEPT.md` (§4 z dopiskiem D-031, §6 drawer, §7 bezpieczeństwo, §11 haptyka, §12 scenariusz demo), `ClaudeWork/DESIGN.md`, `ClaudeWork/DECISIONS.md` D-006, D-007, D-015, D-019, D-023, D-027, D-029…D-031, `ClaudeWork/plans/02-kierunek-wizualny.md`.
- **Wzór wizualny:** canvas z mockami https://claude.ai/artifact/JLG7errgFXu4HebGrtPPQh (artboardy: Ekran główny „Coś się dzieje”, „Szukam części”, Drawer snap 1 i 2, Drawer serwisowy, Ostatnia diagnoza, Lista wyników). Przeczytaj pliki `.dc.html` przez narzędzia artefaktów i trzymaj się ich odstępów i hierarchii.
- **Kod, który już jest:** `src/constants/theme.ts` (tokeny: `colors`, `type`, `space`, `layout`, `radius`, `shadow`, `certainty`, `motion`, `haptics`), font Host Grotesk w `src/app/_layout.tsx`, tymczasowy podgląd tokenów w `src/app/index.tsx` (do zastąpienia).
- **Zasoby:** `assets/svgs/autofixer/*.svg` (ikony ilustracyjne w palecie; reguła: ilustracja = stan, linia = akcja), `assets/images/agm.png` (zdjęcie AGM, do zmniejszenia), logo AF `dark.svg` i portret Adama (pobrać ze sklepu AF do `assets/images/`, jak na canvasie).

**Cel sesji: działające ekrany i scenariusze z `CONCEPT.md` §12.** Najpierw plan w plan mode (zapisze się w `ClaudeWork/plans/`, nazwij `03-...`), potem kod etapami, każdy etap: `tsc` + `expo lint` + zrzut z emulatora (mobile-mcp).
1. **Dane i logika (bez JSX):** typy w `src/types` (kontrakt jak structured output LLM, D-027), JSON w `src/data` (auto, objawy z pilnością, przyczyny z „dlaczego” i `followUp`, naprawy z `pitfalls`/`workshopRecommended`, części z wariantami, historia zamówień, wskazówki Adama), logika w `src/lib` (dopasowanie tekstu do objawu, `applyFollowUp`, pilność, lista „Warto sprawdzić” zależna od przebiegu, losowa wskazówka bez powtórzeń).
2. **Ekran główny:** przełącznik trybów (domyślnie „Coś się dzieje”, pamięta ostatni), karta auta, pole + chipy sezonowe, „Warto sprawdzić”, korekta przebiegu (zmienia stan), karta „Ostatnia diagnoza”; tryb „Szukam części” z „Kup ponownie”, kategoriami i listą wyników.
3. **Drawer (własny, D-006):** Reanimated 4 + Gesture Handler 3, 2 snapy, zamykanie gestem / ✕ / tłem / „wstecz”, fokus TalkBack, reduced motion. Snap 1: wykres przyczyn (forma szkicowa) z płynnym przeliczeniem po pytaniu o czerwony trójkąt; „Nie jedź” bez koszyka. Snap 2: wariant AGM z „Pasuje ✓” + zdjęcie, Zrób sam / Warsztat (wzór robocizny), pułapki, losowa „Wskazówka Adama”, „Pokaż mechanikowi” (`Share`), „Dodaj do koszyka”. Tryb serwisowy: blok „Skąd to wiemy / Wymieniałeś go już?”.
4. **Haptyka** wg `theme.haptics` (`src/lib/haptics.ts`), test na OnePlus 8 Pro przez QR.
5. Jeśli starczy czasu: `evals/` (D-027) i odinstalowanie nieużywanych zależności szablonu (D-015).

Przed każdym API Expo/Reanimated/GH sprawdź docs SDK 58 (AGENTS.md) i skill `expo:expo-animation`. Limit debugowania z `CLAUDE.md` obowiązuje. Commit po każdym działającym etapie, zawsze po mojej akceptacji.

Koryguj mnie, jeśli coś proponuję nieoptymalnie. Musimy działać sprawnie.
