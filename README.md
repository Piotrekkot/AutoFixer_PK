# AutoFixer_PK: ekran główny asystenta AI dla kierowcy

<!-- Szkielet (sesja 09). Sekcje oznaczone „do uzupełnienia” wypełniamy w kroku README. -->

## Teza produktu

_do uzupełnienia_

## Nagranie

_do uzupełnienia_

## Uruchomienie

_do uzupełnienia_

## Co jest na ekranie i w drawerze

_do uzupełnienia_

## Kluczowe decyzje

_do uzupełnienia_ (pełny dziennik: [`ClaudeWork/DECISIONS.md`](ClaudeWork/DECISIONS.md))

## Haptyka

_do uzupełnienia_

## Dostępność

_do uzupełnienia_

## Dane symulowane i kontrakt LLM

- **Czas „teraz” jest symulowany.** Aplikacja nie czyta zegara urządzenia, tylko `today` z [`src/data/vehicle.json`](src/data/vehicle.json) (`2026-12-09T07:42`). Dlatego karta mówi „Ostatnia diagnoza · dziś, 7:42”, nawet gdy zegar emulatora pokazuje inną godzinę. Tak samo stałe są pora roku i temperatura („Częste w grudniu · −8°C”). Dzięki temu każde uruchomienie i każdy test (`evals/`) daje ten sam ekran.
- _reszta do uzupełnienia_

## Źródła grafik

- **Ilustracje stanów** (`assets/svgs/autofixer/`: auto, ✓, flaga, zakaz, uwaga, zegar, żarówka): [SVG Repo](https://www.svgrepo.com), styl „flat circle”, przekolorowane do palety aplikacji skryptem [`scripts/recolor-icons.js`](scripts/recolor-icons.js). Oryginały: `assets/svgs/*-svgrepo-com.svg`. **Licencja: GPL** (wg strony SVG Repo). Zmodyfikowane wersje (zmiana kolorów) pozostają na GPL i nie są objęte licencją reszty repozytorium. W produkcie komercyjnym zastąpiłbym je własnym zestawem (patrz „Co dalej”).
- **Zdjęcie akumulatora** (`assets/images/agm.jpg`) jest poglądowe, co aplikacja pokazuje etykietą „zdjęcie poglądowe” na zdjęciu.

## Realny czas pracy

_do uzupełnienia_ (dziennik: [`ClaudeWork/PLAN.md`](ClaudeWork/PLAN.md))

## Co dalej

- Własny zestaw ilustracji (albo CC0/MIT) zamiast ikon na GPL.
- _reszta do uzupełnienia_

## Workflow z AI

_do uzupełnienia_ ([`ClaudeWork/`](ClaudeWork/), eksporty sesji w [`ClaudeWork/sessions/`](ClaudeWork/sessions/))
