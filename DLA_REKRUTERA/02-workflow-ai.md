# Mój workflow z AI

## W kilku zdaniach

Całą aplikację zbudowałem w **Claude Code** (CLI, model Opus) w 10 sesjach. Agent miał do dyspozycji **mobile-mcp**, więc sam klikał i robił zrzuty w emulatorze, a także plugin Expo z dokumentacją i skillami SDK 58, plan mode i subagentów do niezależnych review. Zanim powstała pierwsza linia kodu, ustaliłem zasady pracy: `CLAUDE.md` z wymaganiami WCAG 2.2 AA, twardy limit debugowania (10 min albo 3 próby, potem agent musi zapytać mnie), hook, który nie pozwala zakończyć odpowiedzi z błędami typów, oraz commit i push **wyłącznie po mojej ręcznej akceptacji**. Pracowałem w rytmie research → plan z niezależnym review → mocki → kod etapami → weryfikacja na emulatorze i na telefonie, a każdą sesję zaczynałem od promptu startowego przygotowanego w poprzedniej sesji. Propozycji AI nie przyjmowałem bez sprawdzenia: odrzuciłem m.in. ręczne odhaczanie zadań i „ile zaoszczędzisz”, dodałem tryb „Szukam części”, którego koncepcja AI w ogóle nie miała, a haptykę, TalkBacka, dużą czcionkę i wyłączone animacje sprawdziłem sam na telefonie. Przed nagraniem zakwestionowałem stan testów: zwiększyliśmy ich liczbę z 37 do 140, przeszliśmy 18 scenariuszy na emulatorze i code review, z którego sam wybrałem poprawki.

---

## Rozwinięcie: co robiłem świadomie

Każdy punkt ma odnośnik do sesji, w której to widać. Pełne eksporty rozmów są w [`sesje/`](sesje/), a cytaty to moje prompty z tych eksportów.

### 1. Setup projektu, zanim powstał kod

- **Kontekst w plikach, nie w pamięci rozmowy.** Na start poprosiłem o strukturę pracy: [`CLAUDE.md`](../CLAUDE.md) z zasadami, plan, dziennik decyzji, koncepcję, zasady designu i tipy. Agent w każdej sesji zaczyna od tych plików, więc `/clear` nie gubi ustaleń. *(sesja 01)*
- **Audyt środowiska, a nie „od razu buduj”.** Osobna sesja na `expo-doctor`, `tsc`, lint i start w Expo Go. Wyszły 3 ciche problemy (zła wersja patcha `react-native`, `tsc` zależny od pliku generowanego, plugin „włączony”, ale niezainstalowany). *(sesja 02)*
- **Narzędzia dobrane pod zadanie:** zleciłem przegląd skilli, serwerów MCP i ustawień Claude Code z kosztem i ryzykiem każdej propozycji. Instalacja dopiero po mojej akceptacji. Efekt:
  - **mobile-mcp:** agent ma „oczy” w emulatorze, więc „gotowe” znaczy „sprawdzone na ekranie”, a nie „kompiluje się”;
  - **plugin Expo:** dokumentacja SDK 58 i skille (np. animacje);
  - **plany z plan mode zapisywane od razu w repo** (`plansDirectory`);
  - MCP przypięty do konkretnej wersji, a nie `@latest` (bezpieczeństwo zależności). *(sesja 02)*
- **Sprawdzenie, a nie założenie:** po zmianie sposobu uruchamiania sesji kazałem zweryfikować, czy ładują się ustawienia repo (plugin, MCP, hook, reguły zgody). Przy okazji okazało się, że pamięć agenta jest pusta, więc odtworzyliśmy ją ze snapshotu w repo. *(sesja 03)*

### 2. Ograniczenia dla agenta (guardrails)

- **Twardy limit debugowania:** „nie chciałbym, żeby pracować nad jedną rzeczą np. 15–20 min, rozwiązując jeden mały problem. W takim wypadku powinieneś przerwać i zapytać”. Zasada trafiła do `CLAUDE.md`: 10 min albo 3 próby, potem agent pokazuje, co wie, 2–3 opcje i rekomendację. *(sesja 01)* Na starcie sesji z kodem upewniłem się, że agent ją zna („jaki jest limit debugowania”). *(sesja 05)* W praktyce: zawieszone Expo Go zdiagnozowane w ~6 min, a TalkBacka na emulatorze agent po 2 próbach oddał mnie do testu na telefonie, zamiast obchodzić blokadę. *(sesje 06, 08)*
- **Zasady w konfiguracji, nie w obietnicach:**
  - hook `Stop` uruchamia `tsc` i nie pozwala agentowi zakończyć odpowiedzi z czerwonym typecheckiem ([`.claude/hooks/typecheck-on-stop.js`](../.claude/hooks/typecheck-on-stop.js));
  - automatyczna zgoda tylko dla komend sprawdzających (`tsc`, lint, testy, `git status/diff/log`), a commit i push zawsze pytają ([`.claude/settings.json`](../.claude/settings.json)).
- **Zasady jakości od początku:** WCAG 2.2 AA i współczesny UX w [`ClaudeWork/DESIGN.md`](../ClaudeWork/DESIGN.md), obowiązkowe przy każdym komponencie. Do tego zakaz „dopaminowych” animacji: „nie robimy skaczących piłek na ekranie, bo nasi klienci nie wchodzą tam dla rozrywki i dopaminy, tylko po konkretną poradę / kupno części”. *(sesja 01)*

### 3. Ręczna akceptacja: ja decyduję, co trafia do repo

- „Zapisz zasadę, aby commit był wyłącznie na mój manualny approve, bo chcę sprawdzać pliki przed commitem”. *(sesja 01)*
- Gdy zauważyłem, że po moim „commituj” w czacie commit przeszedł bez okna zgody, zaostrzyłem zasadę: „chciałbym, aby commit i push był na mój accept jak w manual mode, a nie auto”. Agent sprawdził w logach przyczynę: sesja startowała z katalogu nadrzędnego, więc reguły zgody z repo się nie wczytywały. Od tej pory commit i push przechodzą przez okno zgody Claude Code (reguły `ask`), a nie przez samo „tak” w czacie. *(sesje 02, 03)*
- Każdy etap kończył się listą zmienionych plików, skrótem i proponowanym komunikatem commita. Repo ma małe, opisowe commity po każdym działającym etapie.

### 4. Planowanie: research → koncepcja → plan → kod

- **Research przed koncepcją.** Agent od razu zaczął pisać koncepcję, a ja go zatrzymałem: najpierw analiza Autofixera, konkurencji i potrzeb kierowcy ([`ClaudeWork/RESEARCH.md`](../ClaudeWork/RESEARCH.md)). Koncepcja wynika z danych, nie z intuicji modelu. *(sesja 01)*
- **Plan mode i plany w repo:** każdy większy krok miał plan zaakceptowany przed wykonaniem ([`ClaudeWork/plans/`](../ClaudeWork/plans/)), a nietrywialne decyzje trafiały do dziennika z uzasadnieniem (47 decyzji, [`ClaudeWork/DECISIONS.md`](../ClaudeWork/DECISIONS.md)).
- **Design przed kodem:** 9 mocków na canvasie, iteracje po moich uwagach i dopiero potem tokeny w `theme.ts` ([`ClaudeWork/design/mocki-sesja-04.pdf`](../ClaudeWork/design/mocki-sesja-04.pdf)). *(sesja 04)*
- **Higiena kontekstu:** zamiast ciągnąć jedną długą rozmowę, na koniec każdej sesji: eksport, prompt startowy dla następnej ([`sesje/prompty-startowe/`](sesje/prompty-startowe/)) i `/clear`. Prompt startowy działał jak kontrakt sesji: zakres, kolejność etapów, gotowy kod („nie przepisuj, używaj”) i ustalenia, których nie trzeba sprawdzać drugi raz.
- **Świadome tempo:** niższy effort modelu przy zadaniach dokumentacyjnych, wyższy przy designie i szlifie.

### 5. Porządny plan z niezależnym review

- Plan koncepcji przeszedł **2 niezależne review** osobnych agentów z rolami: kierowca + właściciel warsztatu oraz Head of Product oceniający wyróżnienie na tle innych kandydatów. Uwagi przyjąłem wybiórczo, bez przebudowy całości ([`ClaudeWork/plans/01-koncepcja-v2.md`](../ClaudeWork/plans/01-koncepcja-v2.md)). *(sesja 01)*
- Po zbudowaniu ekranów kazałem porównać aplikację z mockami na emulatorze: agent przeklikał 7 artboardów i dał listę rozbieżności z oceną (błąd / niespójność / świadome odstępstwo). Wybrałem, co poprawiamy („poprawiamy wszystkie rekomendacje poza 4”). *(sesja 09)*

### 6. Nie zgadzam się ze wszystkim: decyzje AI, które zmieniłem

| AI proponowało | Moja decyzja | Dlaczego |
|---|---|---|
| Ręczne „oznacz jako zrobione” po wymianie części | Zero obowiązków, a stan auta wynika z danych sklepu | „Musisz myśleć jak użytkownik aplikacji, a nie jak idealny świat tworzącego app” *(sesja 01)* |
| „Ile zaoszczędzisz” na naprawie samodzielnej | Tylko fakty, a robocizna jako jawny wzór (norma × stawka) | Liczba bez twardych danych podważa zaufanie *(sesja 01)* |
| Skoda Octavia jako auto demo | Kryterium: popularne, ale nie oczywiste, z mocnym scenariuszem. Wynik: Toyota Auris Hybrid | „Skodę Octavię będzie miał każdy w tej rekrutacji, a my się wyróżniamy” *(sesja 01)* |
| Przypomnienia serwisowe na górze ekranu | Najpierw intencja klienta, serwis na drugim planie | Klient wchodzi po poradę albo część, a nie po listę obowiązków *(sesja 01)* |
| Ekran tylko z diagnozą objawu | Dodany tryb „Szukam części” | „Czy użytkownik, który wchodzi, nie chce też od razu kupić szybko części? Kompletnie porzuciliśmy ten kierunek” *(sesja 04)* |
| Gęsty ekran, niejasne „To się nie zgadza?” | Krótsze wiersze, szczegóły po stuknięciu, jeden drawer zamiast dwóch paneli | Za dużo informacji na pierwszym ekranie *(sesja 04)* |
| Słaba ikona auta, pierwsze zdjęcie akumulatora | Własne ikony SVG i właściwe zdjęcie AGM | Jakość wizualna i zgodność z koncepcją *(sesja 04)* |
| 3 opcje fokusu czytnika ekranu po zamknięciu drawera | Fokus na wynik („Ostatnia diagnoza”), a nie na przycisk, który mógł zniknąć | Decyzja UX, a nie „poprawka z listy” *(sesja 08)* |
| ✓ przy „Sprawdź najpierw” | Żarówka z mocka | Przy okazji usunęło to niespójność: ✓ oznacza tylko pewne dopasowanie części *(sesja 09)* |

Zaproponowałem też własny kierunek stylu (brief z promptem designu) z warunkiem, że bazą jest marka Autofixer i że styl „ma nie wyglądać typowo dla Claude”. *(sesje 01, 04)*

### 7. Weryfikacja zamiast zaufania

- **API sprawdzane w dokumentacji SDK 58 i w `node_modules`, a nie z pamięci modelu.** Wyszło m.in., że `Gesture.Pan()` jest już przestarzały, a `expo-image` renderuje SVG, więc zbędna jest dodatkowa biblioteka. Weryfikacja zmieniła wcześniejszą rekomendację: zamiast `@gorhom/bottom-sheet` (otwarte błędy z Reanimated 4) powstał własny drawer, a `victory-native` odpadło przez niezgodną wersję Skia. *(sesje 02, 05)*
- **Zgodność z Expo Go sprawdzona w samej binarce**, tam gdzie dokumentacja milczała (haptyka). *(sesja 02)*
- **Prawdziwy telefon tam, gdzie emulator nie wystarcza:** haptykę, TalkBacka, czcionkę 130% i 200% oraz „Usuń animacje” sprawdziłem sam na OnePlus 8 Pro. Test z wyłączonymi animacjami wyłapał poważny błąd niewidoczny dla `tsc` i testów: treść drawera była pusta. *(sesja 08)*
- **Licencje przed publikacją:** zgłosiłem, że ikony z SVG Repo są na GPL. W README opisaliśmy skutki, a agent wyłapał, że `LICENSE` z szablonu ma copyright Expo. *(sesja 09)*

### 8. Testy wraz z review

- **Zakwestionowałem „wystarczające testy”:** „Jakie testy rozwiązania zostały wykonane i czy są według ciebie wystarczające. Powinniśmy dobrze przetestować rozwiązanie”. Agent pokazał luki (pokrycie logiki 51%, brak testu spójności danych, nigdy nie sprawdzona ścieżka „świeży klon z GitHuba”). Zaakceptowałem plan i zastrzegłem code review na końcu. *(sesja 10)*
- **Efekt:** 37 → 140 testów, pokrycie `src/lib` ~90%, świeży klon uruchomiony dokładnie wg README, 18 scenariuszy E2E na emulatorze ([`ClaudeWork/TESTS.md`](../ClaudeWork/TESTS.md)). Scenariusze na emulatorze znalazły błąd produktu, którego nie wyłapały testy jednostkowe: przy pomarańczowej kontrolce drawer nie miał żadnej akcji.
- **Code review jako osobny krok, a decyzje moje:** `/code-review` dał 9 zgłoszeń. Zdecydowałem punkt po punkcie („z1 zgodnie z rekomendacją, z2 nie poprawiamy, z3 i z4 poprawmy”). Poprawki mają testy regresyjne, a to, czego świadomie nie poprawiałem, jest opisane w README → „Co dalej”. *(sesja 10)*
- **Ewaluacje AI od początku:** logika diagnozy dostała testy (17 „złotych przypadków” + reguły bezpieczeństwa), zanim powstał pierwszy ekran. *(sesja 05)*

### 9. Uczciwie: gdzie AI się myliło, a gdzie mnie poprawiło

**AI się myliło, a proces to wyłapał:**
- Zaczęło od koncepcji bez researchu (zatrzymałem).
- Reguła „pytaj przed commitem” po cichu nie działała, bo sesja startowała z innego katalogu. Wyszło to, gdy zażądałem okna zgody.
- 2 testy padły przez złe założenia agenta, a nie przez błąd w kodzie.
- Formatter przestawił styl plików, a agent sam to zauważył i cofnął.
- W opisie decyzji agent napisał, że kolor SVG jest „wpisany w plik”, sprawdził to w kodzie i poprawił.

**AI poprawiło mnie i przyjąłem to:**
- Pomarańcz marki z białym tekstem nie spełnia WCAG AA (3,56:1), więc przyciski mają ciemniejszy odcień (5,18:1). Kontrasty policzył skrypt, a nie ocena „na oko”.
- Pierwsze zdjęcie nie przedstawiało akumulatora AGM, więc dostarczyłem właściwe.

Dlatego twierdzę, że AI przyspiesza pracę, ale jakość zależy od tego, kto stawia granice i sprawdza wynik.

---

Szczegółowy log per sesja, pisany na bieżąco: [`ClaudeWork/AI_WORKFLOW.md`](../ClaudeWork/AI_WORKFLOW.md).
