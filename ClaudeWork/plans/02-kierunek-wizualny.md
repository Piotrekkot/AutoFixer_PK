# Plan 02: Kierunek wizualny (brand kit + mocki na canvasie) → `theme.ts`

> Status: **WYKONANY** (canvas, `theme.ts`, D-029…D-031; zmiany w trakcie: tryb „Szukam części”, jeden drawer) (sesja 04, 2026-12-09). Plik powstał w plan mode jako `starry-roaming-tarjan-….md` i dostał nazwę wg konwencji.

## Context
Koncepcja v2 jest gotowa (`CONCEPT.md`, D-017…D-028), ale brakuje stylu. Autor podał prompt `ClaudeWork/design/designprompt.md` (landing page: ciemna zieleń `#04211f`, mięta `#3fe0c5`, Host Grotesk) i chce, żeby **bazą był Autofixer**, a prompt był dopasowany i skorygowany. Wynik: mocki ekranów aplikacji na canvasie, a po akceptacji tokeny w `src/constants/theme.ts`.

**Odpowiedzi autora (sesja 04):** jasne tło jak sklep AF; krój Host Grotesk.

## 0. Wynik testu `plansDirectory` (→ D-016)
Działa: plan mode od razu utworzył plik w `ClaudeWork/plans/`. Nazwa jest losowa (`starry-roaming-tarjan-…md`), więc po akceptacji zmieniam ją ręcznie na `NN-nazwa.md` (konwencja z `CLAUDE.md`).

## 1. Styl Autofixera (pobrany z pl.autofixer.com: HTML, 2 pliki CSS, logo SVG)
- Kolory wg częstości: pomarańcz `#ea580c` (logo `#f16813`), granat `#1b2431` (`theme-color`), biel, brzoskwinia `#fff4eb`/`#fff8f1`, chłodne tła `#f0f4f8`/`#f1f5f9`, tekst drugorzędny `#5d5e75`, linie `#e5e7eb`/`#c9c9d1`, zieleń `#10b981`, róż/czerwień `#e11d48`.
- Font: **Montserrat**. Promienie: głównie **8 px** (także 12/16, pigułki 40). Cienie: miękkie, granatowe (`0 8px 24px rgba(24,48,67,.16)`), pomarańczowa obwódka fokusu (`0 0 0 2px #ffa666`).
- Logo: ikona w pomarańczu + wordmark (biały lub czarny). Asystent AI to **Adam**, ze zdjęciem portretowym na stronie.

## 2. Korekty promptu (co zmieniam i dlaczego)
| Prompt | Decyzja | Dlaczego |
|---|---|---|
| Landing page (announcement, hero, FAQ, footer) | Ekrany aplikacji: główny + drawer | Zadanie to ekran mobilny. Z promptu biorę **look**, nie strukturę sekcji |
| Tło `#04211f` | Jasne tło AF `#f0f4f8` + białe karty | Decyzja autora; spójność ze sklepem |
| Akcent `#3fe0c5` na przyciskach | **Pomarańcz AF** na głównej akcji | Marka. Zasada z promptu zostaje: akcent rzadki, tylko główna akcja |
| `#ea580c` + biała etykieta | Wypełnienie przycisku **`#c2410c`** (5.18:1) | `#ea580c` z białym tekstem ma 3.56:1, więc **nie spełnia AA**. Brand `#ea580c` zostaje w logo i grafice (≥ 3:1) |
| Mięta | Zieleń „pewności” **`#047857`** (5.48:1 na bieli) | Mięta na jasnym tle jest nieczytelna; zieleń jest w palecie AF |
| Nagłówek 5.6 × body, 90 px | Display 34 / 28 px na telefonie | 90 px to skala strony WWW, nie ekranu 390 px |
| Zdjęcia full-bleed | Brak fotografii dekoracyjnej; jedyne zdjęcie to część (AGM) | Nie mamy własnych zdjęć. Nie wymyślamy ich (zasada z promptu) |
| Karty raised, rogi soft 8 px | **Zostaje** (to zgadza się z AF) | Jedno źródło światła z góry, cień granatowy jak w AF |
| Host Grotesk heavy display + body | **Zostaje** (decyzja autora) | Węższy niż Montserrat, mocne cyfry (km, zł, %) |

**Portret Adama i plik logo AF nie trafiają na canvas** (to cudze zasoby). W mockach Adam ma „głos i podpis” (D-020), a logo to tekstowy wordmark z dopiskiem „koncept rekrutacyjny”.

## 3. Brand kit (do pokazania na canvasie)
- **Paleta:**
  - tło `#f0f4f8`, powierzchnia `#ffffff`, tekst `#1b2431` (15.6:1), drugorzędny `#5d5e75` (6.3:1), linia `#e5e7eb`, obrys pola `#8a8b9e` (3.35:1, UI ≥ 3:1);
  - akcja `#c2410c` / etykieta `#fff`, marka `#ea580c` (tylko grafika), brzoskwinia `#fff4eb` (tło wyróżnień);
  - pewność `#047857` na `#ecfdf5`, pilne `#be123c` na `#fff1f2`, uwaga `#92400e` na `#fffbeb`.
- **Typografia (Host Grotesk):** 34 / 22 / 17 / 15 / 13, wagi 800 (display), 600, 400; `tabular-nums` w liczbach.
- **Kształt:** karty 8, przyciski 8, chipy pigułkowe, siatka 4/8.
- **Dwie pewności (D-023), forma, nie kolor:**
  - **Przypuszczenie AI:** obrys przerywany, słupki „kreskowane” (półprzezroczyste wypełnienie + przerywana krawędź), waga 400, etykieta „przypuszczenie”.
  - **Pewność katalogowa:** pełne wypełnienie, linia ciągła, ikona ✓, waga 600, „Pasuje do Twojego auta”.
- **Stany:** pilność = kolor + ikona + tekst; fokus = obwódka 2 px w pomarańczu (jak AF).
- **Ruch (DESIGN C):** sprężyny tłumione 200–300 ms, stagger 40 ms, bez odbić. Tokeny trafią do `theme.ts`.

## 4. Canvas (artefakt typu Design, prywatny)
Tytuł: „Autofixer: kierunek wizualny (mocki)”. Artboardy telefonu 390×844, statyczne mocki z prawdziwymi danymi z `CONCEPT.md`.
1. **Brand kit:** paleta z kontrastami, typografia, przyciski i chipy, dwie pewności, stany pilności.
2. **Ekran główny:** pasek auta, „Co się dzieje z autem?”, pole + 4 chipy, „Warto sprawdzić” (3 pozycje), „Przebieg ~168 400 km. Zgadza się?”.

**⏸ Checkpoint (zgodnie z promptem):** pokazuję brand kit + ekran główny i czekam na akceptację. Dopiero potem dalsze ekrany:

3. Drawer snap 1: „Adam analizuje…” → przyczyny (przypuszczenie) + pytanie o czerwony trójkąt.
4. Drawer po „Nie”: akumulator ~85% + „Sprawdź najpierw (0 zł)”.
5. Drawer snap 2: warianty AGM z „Pasuje ✓” (pewność obok szkicu), Zrób sam / Warsztat ze wzorem robocizny, pułapki, „Wskazówka Adama”, „Pokaż mechanikowi”.
6. Ekran główny z kartą „Ostatnia diagnoza” + „Okazało się, że…”.
7. „Nie jedź” (czerwona kontrolka): bez koszyka, „Znajdź warsztat / pomoc drogowa”.

Uwaga: skilla „frontend-design” nie ma w tej sesji, więc używam typu **Design** (canvas) z serwera artefaktów, czyli tego samego narzędzia.

**Eksport mocków:** `ClaudeWork/design/mocki-sesja-04.pdf` (canvas pozostaje prywatny).

## 5. Po akceptacji mocków
- `npx expo install @expo-google-fonts/host-grotesk` (0.4.1 jest na npm; przed instalacją sprawdzę, czy `useFonts` w SDK 58 działa w Expo Go).
- `src/constants/theme.ts`: `colors` (semantyczne nazwy), `type` (skala + wagi + `tabular`), `space` (4/8), `radius`, `shadow` (jedno źródło światła), `motion` (sprężyny, czasy, stagger), `certainty` (style „szkic” / „pewne”). Bez JSX, bez magicznych wartości w komponentach.
- `DECISIONS.md`: D-029 (styl: baza AF + korekty promptu), D-030 (forma dwóch pewności), aktualizacja D-016 (wynik `plansDirectory`) i D-015 (font).
- `PLAN.md`: odhaczenie „Sesja stylów” i „Design tokens”.

## Weryfikacja
- Canvas: przegląd każdego artboardu po wysłaniu (przepełnienia, kolizje). Kontrasty policzone skryptem (WCAG 2) dla każdej pary z palety.
- `theme.ts`: `npx tsc --noEmit`, `npx expo lint`; szybki ekran testowy z fontem na emulatorze Pixel_10 (zrzut przez mobile-mcp), żeby sprawdzić, czy Host Grotesk się ładuje.
- Commit wyłącznie po akceptacji autora (okno `ask`).
