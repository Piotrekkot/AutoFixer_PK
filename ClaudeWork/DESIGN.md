# Zasady projektowania: WCAG 2.2 AA + współczesny UX/UI

Obowiązują przy każdym komponencie. Przy review sprawdzamy tę listę.

## A. Dostępność (WCAG 2.2, poziom AA, w realiach React Native)

### Percepcja
- **Kontrast tekstu ≥ 4.5:1**, dużego tekstu (≥ 18 pt lub 14 pt bold) ≥ 3:1 (1.4.3).
- **Kontrast elementów UI i grafiki ≥ 3:1** (1.4.11): obramowania pól, ikony, **słupki/linie wykresu**, wskaźniki stanu.
- **Kolor nigdy nie jest jedynym nośnikiem informacji** (1.4.1). Stan „pilne” = kolor **+ ikona + tekst**.
- **Skalowanie tekstu** (1.4.4): nie wyłączamy `allowFontScaling`. Sprawdzamy układ przy dużej czcionce systemowej. Wyjątkowo duże liczby (np. hero) mogą mieć `maxFontSizeMultiplier` ~1.3.
- **Obrazy:** treściowe mają `accessibilityLabel`, dekoracyjne `accessible={false}` / `importantForAccessibility="no"`.
- **Wykres ma alternatywę tekstową**: `accessibilityLabel` z podsumowaniem danych („Zrób sam 180 zł, warsztat 450 zł”).

### Obsługa
- **Cel dotyku ≥ 48×48 dp** (Android; WCAG 2.5.8 wymaga min. 24×24, a my trzymamy się wytycznych platformy). Mniejsze ikony: `hitSlop`.
- **Każdy gest ma alternatywę bez przeciągania** (2.5.1, 2.5.7). Drawer zamykany gestem **musi** mieć też przycisk „Zamknij” i zamykać się tapnięciem w tło oraz systemowym „wstecz” na Androidzie.
- **Fokus czytnika** (TalkBack): po otwarciu drawera fokus wchodzi do drawera, a po zamknięciu wraca do przycisku. Tło jest wtedy niedostępne (`accessibilityViewIsModal` / ukrycie tła).
- **Haptyka nigdy nie jest jedynym feedbackiem.** Zawsze idzie w parze ze zmianą wizualną.

### Zrozumiałość i semantyka
- `accessibilityRole` (`button`, `header`, `image`, `progressbar`…), `accessibilityLabel`, `accessibilityState` (`selected`, `disabled`, `expanded`).
- Karta = jeden element dostępności (`accessible`) z sensownym opisem, a nie 6 osobnych fragmentów.
- **Dynamiczne zmiany** (przeliczony stan auta) ogłaszamy przez `accessibilityLiveRegion="polite"` (Android) / `AccessibilityInfo.announceForAccessibility`.
- **Ruch:** respektujemy „Ogranicz animacje” (`useReducedMotion` z Reanimated), czyli bez sprężyn i staggera, tylko fade. Żadnego migania > 3×/s (2.3.1).
- **Orientacja:** prototyp jest zablokowany w pionie (`app.json`). Świadome odstępstwo od 1.3.4, opisane w README.

## B. Współczesny UX/UI (mobile, 2026)

### Struktura i hierarchia
- **Jedno pytanie na ekran, odpowiedź w 3 sekundy.** Najważniejsza informacja na górze, szczegóły niżej (*progressive disclosure*).
- **Jedna główna akcja** na ekranie, wizualnie dominująca. Pozostałe są drugorzędne.
- **Strefa kciuka:** główne akcje w dolnej połowie ekranu. Na górze informacja, nie akcja.
- **Bottom sheet** dla kontekstu i szczegółów zamiast przechodzenia na nowy ekran (użytkownik nie traci miejsca).

### System wizualny (tokeny w `src/constants/theme.ts`)
- **Spacing 4/8 pt:** 4, 8, 12, 16, 24, 32, 48. Nic spoza skali.
- **Skala typografii:** 4–5 stopni (np. 34 / 22 / 17 / 15 / 13), hierarchia przez rozmiar **i** grubość **i** kolor tekstu (primary / secondary / tertiary).
- **Liczby:** `fontVariant: ['tabular-nums']`, formatowanie `Intl` pl-PL („184 230 km”, „450 zł”), zawsze z jednostką.
- **Kolor semantyczny:** neutralna baza + 1 akcent marki + 3 kolory stanów (OK / uwaga / pilne). Kolor oznacza znaczenie, nie dekorację.
- **Promienie i cienie** spójne (np. 12/16/24). Na ciemnym motywie zamiast cieni rozjaśnienie powierzchni (elevation przez jasność).

### Ruch i haptyka
- **Ruch ma cel:** wyjaśnia, skąd coś przyszło i co się zmieniło. Żadnej animacji „dla ozdoby”.
- **Sprężyny** dla elementów fizycznych (sheet, karty, press), **timing** dla koloru i opacity. Czasy 150–350 ms, a stagger 40–60 ms.
- **Feedback dotyku:** każdy `Pressable` reaguje (scale ~0.97 / zmiana tła) od razu na press-in.
- **Haptyka semantyczna:** `selection` przy wyborze/snapie, `impact light` przy otwarciu, `success`/`warning` przy wyniku. Oszczędnie, nie na każdy tap.
- **Bez przesunięć layoutu:** zawartość nie „skacze” przy ładowaniu ani zmianie liczb.

### Treść i AI-UX
- **Język kierowcy, nie mechanika.** Termin techniczny tylko z wyjaśnieniem („klocki hamulcowe: to, co trze o tarczę”).
- **AI jest jawnie AI:** oznaczenie, **poziom pewności**, krótkie „dlaczego tak sądzę”, możliwość korekty lub dopytania.
- **Bezpieczeństwo ponad konwersję:** elementy bezpieczeństwa (hamulce, układ kierowniczy, zawieszenie) z rekomendacją warsztatu, nawet jeśli to oznacza mniejszą sprzedaż.
- **Stany puste, ładowanie i błąd też są designem.** Pusty = pozytywny komunikat („Wszystko zrobione”), ładowanie = skeleton, nie spinner.
- **Edge-to-edge (Android 15+):** treść pod paskami systemowymi, z paddingiem z `useSafeAreaInsets()`.

## C. Ustalenia z koncepcji v2 (sesja 03)
- **Ruch stonowany:** sprężyny mocno tłumione (200–300 ms), krótki stagger, płynne przeliczanie słupków, layout animation przy zmianie kolejności. **Zero pętli, odbić, konfetti i Lottie.**
- **Dwa języki wizualne pewności:** przypuszczenie AI = forma „szkicowa” (np. przerywana linia, lżejsza waga), pewność katalogowa („Pasuje do Twojego auta ✓”) = forma pełna. Różnica w formie, nie tylko w kolorze (1.4.1).
- **Styl nietypowy dla AI-generowanych aplikacji.** Kierunki do sesji stylów: „karta warsztatowa / dokumentacja techniczna” albo „szwajcarska informacja” (siatka, typografia, mało ozdobników).
- **Haptyka:** otwarcie light; chip / odpowiedź / snap / wybór przyczyny selection; koszyk success; „nie jedź” warning.
