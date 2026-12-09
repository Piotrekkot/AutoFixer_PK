# Koncepcja

> ⚠️ Status: **NIEAKTUALNE, do przepisania** na podstawie `RESEARCH.md` (sekcja 5: analiza pomysłu autora i rekomendacja). Poniżej pierwszy szkic, zostawiony dla historii.

## 1. Kontekst produktu (z oferty)

- Misja: **„dać kierowcy niezależność”**. Nowy produkt AI dla kierowców, budowany przy marketplace części Autofixer (~1 mln zamówień/rok, rynki europejskie).
- Niezależność = kierowca **rozumie**, co się dzieje z autem, **wie**, ile to kosztuje, i **decyduje**: zrobić sam, jechać do warsztatu czy poczekać. Nie musi ślepo ufać mechanikowi.
- Atut firmy: dane o częściach, cenach i dostawach, więc AI może od razu podpowiedzieć konkretną część i realny koszt.

## 2. Użytkownik i moment otwarcia

Kierowca, nie entuzjasta motoryzacji. Otwiera aplikację, bo:
1. coś się dzieje („stuka”, „zapaliła się kontrolka”),
2. chce wiedzieć, czy coś go czeka (serwis, przegląd, OC, opony),
3. dostał przypomnienie.

**Pierwszy ekran ma w 3 sekundy odpowiedzieć: „Czy z moim autem wszystko OK i czy coś mnie czeka?”**

## 3. Propozycja ekranu głównego: „Moje auto”

Od góry (hierarchia = ważność):

1. **Nagłówek auta**: model, silnik, przebieg (np. *Skoda Octavia III 2.0 TDI · 184 230 km*).
2. **Hero „Stan auta”**: wskaźnik (pierścień 0–100) + jedno zdanie po ludzku. **Stan zależny od danych:**
   - ✅ wszystko OK → spokojny kolor, „Nic pilnego. Następny serwis za ~2 400 km”
   - ⚠️ coś wkrótce → bursztyn, „2 rzeczy w ciągu miesiąca”
   - 🔴 pilne → czerwień, „Klocki hamulcowe: zostało ~300 km”
3. **„Na teraz”**: lista kart serwisowych wyliczonych z JSON (olej, klocki, przegląd, OC, opony zimowe, bo jest grudzień). Każda karta: pasek zużycia, ile km/dni zostało, **koszt: zrób sam vs warsztat** (to jest właśnie niezależność i most do marketplace).
4. **Interakcja zmieniająca stan:** „Oznacz jako zrobione” na karcie → karta animuje się, wskaźnik stanu przelicza się i rośnie, haptyka „success”. *(Alternatywa: aktualizacja przebiegu.)*
5. **Główny przycisk (FAB / dolny CTA): „Zapytaj AI mechanika”** otwiera drawer.

## 4. Drawer

Wysuwany od dołu, sprężyście, zamykany gestem w dół. Elementy wchodzą kaskadowo (stagger).

| Wymóg | Propozycja |
|---|---|
| Losowy tekst | „Porada AI” / szybka diagnoza: losowana z puli (np. 10–15 wpisów w JSON), bez powtórki pod rząd. Animacja pisania „jak AI”? |
| Obraz | Zdjęcie/ilustracja części, której dotyczy porada |
| Wykres | Koszty utrzymania z 6 miesięcy (słupki) **lub** zużycie części w czasie (linia) **lub** wskaźnik zdrowia |
| Haptyka | otwarcie (light impact), zamknięcie (soft), snap (selection), „zrobione” (success) |

## 5. Kierunek wizualny (do wyboru)

- **A. Ciemny „kokpit”**: ciemne tło, jeden mocny akcent, duże liczby z cyframi tabelarycznymi. Kojarzy się z deską rozdzielczą.
- **B. Jasny, spokojny**: dużo bieli, miękkie karty, kolor tylko dla stanów (OK / uwaga / pilne).
- Typografia: jeden krój (np. Inter / system), 3–4 rozmiary, wyraźna hierarchia.
- Kolor = znaczenie: zielony/bursztyn/czerwony tylko dla stanów, nie dla dekoracji.

## 6. Poza zakresem (→ README „Co dalej”)

Prawdziwy czat z LLM, odczyt OBD2, skan kontrolek aparatem, wiele aut, zakup części w aplikacji, powiadomienia, onboarding (VIN / tablica rejestracyjna).

## ❓ Otwarte pytania do Ciebie

1. Czy kierunek „Moje auto + stan + co mnie czeka” Ci odpowiada, czy masz inną wizję pierwszego ekranu?
2. Która interakcja: „oznacz jako zrobione” czy aktualizacja przebiegu?
3. Co w drawerze: porada AI czy szybka diagnoza objawu?
4. Wykres: koszty, zużycie czy wskaźnik?
5. Kierunek wizualny A czy B?
