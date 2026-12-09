# Zrzuty sesji Claude Code

Pełne eksporty rozmów (`/export` w Claude Code) z promptami i odpowiedziami. Wszystkie sesje odbyły się 2026-12-09. Każda kończyła się eksportem, promptem startowym dla następnej i `/clear`, żeby agent nie tracił jakości w przepełnionym kontekście.

**Jak czytać eksport:** `❯` to mój prompt, `●` to odpowiedź agenta, a linie typu „Ran 3 shell commands” to zwinięte wywołania narzędzi.

| Nr | Plik | Co się działo | Co warto zobaczyć |
|---|---|---|---|
| 01 | [`01-setup-research-koncepcja.txt`](01-setup-research-koncepcja.txt) | Analiza maila, struktura pracy, repo, research rynku, zasady WCAG/UX, plan koncepcji | Zatrzymanie AI i research przed koncepcją, limit debugowania, 2 review agentów z rolami, odrzucenie „odhaczania” i Octavii, zasada ręcznego commita |
| 02 | [`02-audyt-setupu.txt`](02-audyt-setupu.txt) | Audyt środowiska przed kodem, weryfikacja bibliotek pod SDK 58, dobór narzędzi AI | 3 ciche problemy w szablonie, zmiana rekomendacji drawera po weryfikacji, hook z typecheckiem, wymuszenie okna zgody na commit |
| 03 | [`03-koncepcja-v2.txt`](03-koncepcja-v2.txt) | Wykonanie zatwierdzonego planu koncepcji | Weryfikacja ustawień zamiast zakładania, pamięć agenta odtworzona z kopii w repo |
| 04 | [`04-kierunek-wizualny.txt`](04-kierunek-wizualny.txt) | Styl na bazie marki Autofixer, 9 mocków na canvasie, tokeny w `theme.ts` | Dodanie trybu „Szukam części”, uproszczenie przeładowanego ekranu, kontrast pomarańczu policzony skryptem |
| 05 | [`05-dane-i-logika.txt`](05-dane-i-logika.txt) | Plan ekranów i scenariuszy, typy, dane JSON, logika, ewaluacje | Plan w plan mode, API sprawdzone w `node_modules`, testy logiki AI, zanim powstał pierwszy ekran |
| 06 | [`06-ekran-glowny.txt`](06-ekran-glowny.txt) | Ekran główny w obu trybach, wyszukiwarka części, zestaw komponentów | Porównanie zrzutów z emulatora z mockami, poprawki klawiatury i paska statusu, limit debugowania w praktyce |
| 07 | [`07-drawer-diagnoza.txt`](07-drawer-diagnoza.txt) | Drawer z diagnozą: gest, 2 poziomy, wykres, haptyka, tryb serwisowy | Skill animacji zamiast pamięci modelu, cały scenariusz przeklikany na emulatorze |
| 08 | [`08-szlif-dostepnosc.txt`](08-szlif-dostepnosc.txt) | Haptyka i TalkBack na telefonie, duża czcionka, „Usuń animacje”, sprzątanie szablonu | Moja decyzja o fokusie czytnika, błąd znaleziony przez test z wyłączonymi animacjami |
| 09 | [`09-mocki-readme.txt`](09-mocki-readme.txt) | Przegląd aplikacji z mockami, licencje grafik, README | Wybór poprawek z listy rozbieżności, licencja GPL ikon opisana przed publikacją |
| 10 | [`10-testy-code-review.txt`](10-testy-code-review.txt) | Testy (37 → 140), świeży klon, 18 scenariuszy E2E, code review | Zakwestionowanie „wystarczających testów”, decyzje punkt po punkcie po code review |
| 11 | `11-oddanie.txt` (dodam po eksporcie) | Uporządkowanie plików dla rekrutera, README, nagranie | |

## Prompty startowe

[`prompty-startowe/`](prompty-startowe/): prompt, od którego zaczynała się każda sesja (od 02). Przygotowywał go agent na koniec poprzedniej sesji, a ja go przeglądałem. Zawiera zakres, kolejność etapów, pliki do przeczytania i ustalenia, których nie trzeba sprawdzać drugi raz. Sesja 10 zaczęła się od mojego pytania o testy, bez gotowego promptu.

## Bezpieczeństwo

Eksporty zostały sprawdzone pod kątem sekretów przed publikacją. Repo nie zawiera kluczy ani tokenów.
