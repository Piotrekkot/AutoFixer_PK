# Research: po co ta aplikacja i czego potrzebuje kierowca

> Sesja 01, 2026-12-09. Źródła na dole. Dane z USA/UK oznaczone, bo to nie jest rynek PL.

## 1. Autofixer: kim są i czego szukają

**Dziś:** sklep i marketplace części ([pl.autofixer.com](https://pl.autofixer.com/)). Ścieżka zakupu: *„Zacznij od wyboru auta! Pokażemy Ci pasujące części”*, potem kategorie albo wyszukiwarka. Obietnice:
- **darmowa weryfikacja dopasowania po VIN**,
- 2 lata gwarancji i 14 dni na zwrot,
- marki premium (Bosch, TRW, Brembo, SKF, Mann),
- ocena 4,8/5 i ponad 2 mln zamówień.

Mają już czat AI „Adam” (*„Nie masz pewności, jaką część wybrać?”*) i katalog VIN ze schematami (premium, dla warsztatów). **Nie mają aplikacji mobilnej, „garażu”, przypomnień ani poradników DIY.**

**Model:** asset-light. *„Autofixer nie magazynuje części, zamiast tego agreguje oferty dystrybutorów”*. Sprzedają przez Allegro, Amazon i własny sklep, w 9–10 krajach UE, a do końca 2027 chcą być we wszystkich głównych.

**Kluczowy problem wg założycieli: dopasowanie części.** Dobór części do konkretnego auta *„nadal wymaga wiedzy”*. Dane są rozproszone u producentów i dystrybutorów, a AI łączy VIN, katalogi, oferty i historię dopasowań. Klient chce *„dobrej ceny, szybkiej wysyłki i pewności”*.

**Nowy produkt (to, co budujemy w zadaniu):** aplikacja, *„której funkcjonalności będą wykraczać poza e-commerce”*. Ma wspierać kierowców w użytkowaniu auta i **budować relację między zakupami**. Misja z oferty: **„dać kierowcy niezależność”**.

> **Wniosek:** firma ma dziś relację z klientem tylko w momencie zakupu. Aplikacja ma być powodem, by otwierać ją *między* zakupami, i naturalnie prowadzić do zakupu właściwej części, z pewnością, że pasuje.

## 2. Kierowca w Polsce: kontekst

- **Średni wiek auta osobowego w PL: 16,24 roku** (IBRM Samar, koniec 2025, rekord). carVertical podaje 15,2.
- **Średni roczny przebieg: ~18 tys. km** (Mubi, 2026).

Wniosek: przeważają stare auta po gwarancji, serwisowane poza ASO, z częstymi naprawami. Kierowca jest wrażliwy na koszty. To dokładnie target rynku części zamiennych.

## 3. Potrzeby i bolączki kierowcy

| # | Potrzeba | Dowód | Co to znaczy dla aplikacji |
|---|---|---|---|
| 1 | **Pewność, że część pasuje** | Główny problem wg założycieli; VIN-search w Allegro (02.2026); darmowa weryfikacja VIN w Autofixer | Odznaka „Pasuje do Twojego auta”, auto zdefiniowane raz |
| 2 | **Przejrzystość kosztów / brak zaufania do warsztatów** | 65% frustracji brakiem przejrzystości cen (Jerry, USA); 2/3 nie ufa warsztatom, a 76% obawia się zbędnych napraw (AAA 2016, USA); 48% czuło się oszukanych (UK) | Pokazuj **realny koszt: część vs robocizna** i „czy to w ogóle pilne” |
| 3 | **Zrozumieć, co się dzieje z autem** | Wysyp aplikacji „AI mechanic” (diagnoza z opisu, zdjęcia, dźwięku) | Objaw → zrozumiała diagnoza po ludzku |
| 4 | **Pamiętać o terminach** (olej, rozrząd, przegląd, OC, opony) | AUTODOC CLUB ma przypomnienia po km/dacie; polscy gracze (Allegro, Inter Cars, Motointegrator) nie mają ich w ofercie | Proaktywna lista „co mnie czeka” |
| 5 | **Zdecydować: sam czy warsztat** | MechanicIQ i RepairValueAI dają ocenę trudności DIY i wycenę DIY vs warsztat | **Ocena trudności naprawy** = realna niezależność |

## 4. Konkurencja: luka na rynku

| Gracz | Mocne | Brakuje |
|---|---|---|
| **AUTODOC CLUB** (najbliższy) | Garaż, przypomnienia, 2500+ poradników DIY, przejście do sklepu | Nie jest AI-first, brak diagnozy z objawów, treści generyczne |
| **Aplikacje „AI mechanic”** (MechanicIQ, Motorii, Auto AI…) | Diagnoza z objawów, koszt, trudność DIY | **Nie sprzedają części**, nie gwarantują dopasowania, wyceny „z powietrza” |
| **Allegro** | Skala, VIN-search, zapisany pojazd | Czysty e-commerce, zero relacji między zakupami |
| **Motointegrator / Inter Cars** | Sieć warsztatów, rezerwacje | Skupione na warsztacie, nie na niezależności kierowcy |

> **Luka:** nikt nie łączy **AI-diagnozy + oceny trudności + konkretnej, pasującej części z realną ceną** w jednym przepływie. Autofixer ma do tego unikalne dane (dopasowania, ceny, dostawcy). **To jest pozycjonowanie produktu.**

## 5. Analiza Twojego pomysłu

> Ekran z podstawowym info o aucie. Na podstawie przebiegu, czasu od ostatniego przeglądu albo objawów wpisanych w czat AI polecamy części i pokazujemy, jak skomplikowana jest naprawa.

### ✅ Co jest mocne
1. **Trafia dokładnie w strategię firmy:** relacja między zakupami (przypomnienia), dopasowanie części (auto zdefiniowane raz) i misja niezależności (trudność naprawy). Rekruter zobaczy, że rozumiesz *ich* biznes, a nie tylko zadanie.
2. **Ocena trudności naprawy to Twój wyróżnik.** Marketplace’y jej nie mają, a aplikacje AI mechanic nie mają części. Połączenie jest unikalne.
3. **Dwa wejścia pokrywają dwa momenty otwarcia aplikacji:** proaktywne („co mnie czeka” z przebiegu i dat) oraz reaktywne („coś stuka” → AI).
4. **Naturalnie spełnia wymogi drawera:** losowy tekst = wskazówka/insight AI, obraz = część, wykres = trudność/koszt.

### ⚠️ Ryzyka i korekty
1. **Pełny czat AI to pułapka czasowa.** Obsługa klawiatury na Androidzie, scroll i stany wiadomości łatwo zjedzą 40+ minut z 2 h, a bez backendu i tak byłby udawany. **Zamiast tego:** pole „Opisz objaw” z **szybkimi chipami** („Piszczy przy hamowaniu”, „Stuka na nierównościach”, „Kontrolka silnika”, „Trudno odpala na mrozie”). Tap na chip daje symulowaną odpowiedź AI z JSON-a. Brak klawiatury oznacza szybkość, dostępność i zero bugów. Pełny czat trafia do „Co dalej”.
2. **Za dużo na jednym ekranie.** Trzy wejścia naraz rozmywają hierarchię. Potrzebna jest jedna odpowiedź na górze („Czy auto jest OK?”), a pod nią lista i jedna główna akcja.
3. **Bezpieczeństwo i trafność (oferta: „gdzie liczy się trafność”).** Przy hamulcach, zawieszeniu czy układzie kierowniczym sama ocena trudności nie wystarczy. Potrzebne są: flaga **„element bezpieczeństwa: zalecamy warsztat”**, widoczna **pewność diagnozy AI** i informacja, *dlaczego* AI tak sądzi. To pokazuje dojrzałość w projektowaniu AI.
4. **Uczciwość prototypu.** Odpowiedzi AI są z JSON-a. W README i UI (np. drobny badge) trzeba to nazwać wprost, bo rekruter to doceni.

### 🐾 Pomysły na „pazur” (tanie we wdrożeniu, mocne w odbiorze)
| Pomysł | Koszt | Efekt |
|---|---|---|
| **Karta decyzji „Zrób sam vs Warsztat”**: koszt, czas, trudność 1–5, narzędzia | niski | Sedno niezależności, czytelne w 2 s |
| **Odznaka „Pasuje do Twojego auta ✓”** przy każdej części | b. niski | Trafia w główny problem Autofixera |
| **Prognoza kosztów**: „W ciągu 3 mies. czeka Cię ~850 zł” | niski | Kierowca planuje budżet; tego nie ma nikt |
| **Kontekst sezonowy**: „Grudzień, mróz: akumulator ma 6 lat, sprawdź go” | niski | Aplikacja „myśli”, wygląda na AI-proaktywną |
| Sylwetka auta z „hotspotami” problemów (SVG) | **wysoki** | Efekt wow, ale ryzyko dla 2 h. Tylko jeśli zostanie czas |

### Rekomendacja
Idźmy w Twój pomysł z korektami: **„Moje auto”** na górze ekranu (stan i prognoza kosztów), pod nim **„Co Cię czeka”** (z przebiegu i dat) plus **„Opisz objaw”** (chipy). Każda pozycja otwiera **drawer z diagnozą/rekomendacją**: insight AI (losowy), zdjęcie części z odznaką dopasowania, wskaźnik trudności i słupki *zrób sam vs warsztat*. Interakcja zmieniająca stan: „Zrobione” albo aktualizacja przebiegu, po której przelicza się stan i lista.

## 6. Review 1: kierowca + właściciel warsztatu (sesja 01)
Agent z dwiema rolami ocenił plan koncepcji pod kątem realizmu, zaufania i bezpieczeństwa. Przyjęte uwagi (⟵R1 w `CONCEPT.md`):
- przypuszczenie AI i pewność katalogowa muszą różnić się **formą**, nie tylko etykietą;
- czerwona kontrolka = „nie jedź”, bez koszyka, decyduje definicja objawu, nie model;
- robocizna jako jawny wzór (norma × stawka), bez „zaoszczędzisz”;
- pułapki naprawy (tryb READY, pomarańczowe przewody wysokiego napięcia, reset szyb) i uwaga o gwarancji warsztatów na części klienta;
- prognoza kosztów jako przedział z podziałem, każda pozycja ze źródłem i „To się nie zgadza”.

## 7. Review 2: Head of Product (wyróżnienie na tle kandydatów)
- **Teza w README**: sprzedawca części, który umie powiedzieć „nic nie kupuj”;
- linia „dlaczego tak sądzę” przy każdej przyczynie, pytanie doprecyzowujące jako moment „aha” (słupki się przeliczają);
- drawer z 2 snapami = stopniowe odsłanianie (najpierw sprawdzenie za 0 zł, potem część);
- dowód inżynierski: ewaluacje, typy jako kontrakt LLM, telemetria jako plan, gotowość na 30 min na żywo;
- lista „czego NIE dodajemy” (health score, maskotka, gamifikacja, Lottie…);
- uczciwie o czasie (mail: „max 2 h”).

## 8. Wybór auta demo
- W imporcie aut używanych prowadzą Opel Astra i VW Golf, ale to wybór oczywisty i bez ciekawego scenariusza.
- **Toyota** jest w czołówce marek w PL, a Corolla/Auris to najpopularniejsze hybrydy. Hybrydy z lat 2013–2016 masowo wchodzą w wiek pogwarancyjny, czyli w wiek części zamiennych.
- Typowy zimowy problem hybryd Toyoty: **„nie zapala się READY”**. Winny zwykle mały akumulator 12 V (AGM, w bagażniku), a nie bateria trakcyjna. Kierowcy często tego nie wiedzą i boją się kosztu baterii hybrydowej, więc to idealny przypadek dla „sprawdź za 0 zł” i „nigdy sam: wysokie napięcie”.
- Źródła: research w sesji 01 (eksport `sessions/01-*`). Dane w prototypie (ceny, numery OE) są przykładowe.

## Źródła
- [Autofixer: strona główna PL](https://pl.autofixer.com/)
- [XYZ.pl: Autofixer ma 3 mln euro na rozwój (28.10.2026)](https://xyz.pl/autofixer-ma-3-mln-euro-na-rozwoj-chcemy-byc-na-wszystkich-najwazniejszych-rynkach-w-europie/)
- [Trustpilot: autofixer.com](https://ca.trustpilot.com/review/autofixer.com) (są negatywne opinie o zwrotach, niezweryfikowane)
- [Chip.pl: Allegro wyszukiwanie części po VIN (02.2026)](https://www.chip.pl/2026/02/allegro-wyszukiwanie-czesci-po-numerze-vin)
- [PAP: debiut AUTODOC Marketplace w Polsce](https://www.pap.pl/mediaroom/debiut-autodoc-marketplace-w-polsce)
- [AUTODOC CLUB: App Store](https://apps.apple.com/US/app/id1462874968)
- [Car Repair AI: MechanicIQ](https://apps.apple.com/us/app/-/id6758075507), [Motorii](https://apps.apple.com/app/id6762484486), [RepairValueAI](https://apps.apple.com/app/id6780002718), [Auto AI](https://apps.apple.com/us/app/id6764476096)
- [AAA: U.S. drivers leery of auto repair shops (2016)](https://newsroom.aaa.com/2016/12/u-s-drivers-leery-auto-repair-shops/)
- [Jerry: Americans united in confusion, distrust over car repair costs](https://getjerry.com/studies/americans-united-in-confusion-distrust-over-car-repair-costs)
- [ConsumerAffairs: 78% of drivers skeptical of mechanics](https://www.consumeraffairs.com/automotive/auto-mechanics-trust-issues.html)
- [Express & Star: half drivers conned by mechanics (UK)](https://www.expressandstar.com/lifestyle/cars/half-drivers-conned-by-mechanics-6482984)
- [Otomoto: auta w Polsce mają średnio ponad 15 lat](https://www.otomoto.pl/news/carvertical-otomoto-raport-dane-wiek), [Autocentrum: struktura wieku floty](https://www.autocentrum.pl/publikacje/badania-raporty-i-analizy/struktura-wieku-floty-samochodowej-w-polsce-ile-lat-maja-nasze-auta-i-jakie-trendy-panuja/)
- [Mubi: średni roczny przebieg w Polsce](https://mubi.pl/poradniki/sredni-roczny-przebieg-w-polsce-w-europie/)
- [Auto Świat: Motointegrator](https://www.auto-swiat.pl/porady/eksploatacja/motointegratorpl-do-warsztatu-przez-internet/8q98swn)
