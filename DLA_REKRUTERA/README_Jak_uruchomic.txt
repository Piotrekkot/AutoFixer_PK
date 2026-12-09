JAK URUCHOMIĆ PROJEKT W EMULATORZE

Aplikacja: React Native + Expo SDK 58 + TypeScript. Działa w Expo Go, bez development
builda, bez backendu i bez logowania (dane są w plikach JSON w repo).

Repozytorium: https://github.com/Piotrekkot/AutoFixer_PK


WYMAGANIA

- Node.js LTS (sprawdzone na Node 24) i Git.
- Android Studio z emulatorem Androida (Device Manager → Create Virtual Device, np. Pixel
  z Androidem 15 lub 16). Sprawdzone na emulatorze Pixel 10.


KROKI

1. Uruchom emulator w Android Studio (Device Manager → ▶ przy urządzeniu).

2. W terminalu:

     git clone https://github.com/Piotrekkot/AutoFixer_PK.git
     cd AutoFixer_PK
     npm install
     npx expo start

3. Gdy Expo wypisze menu, wciśnij klawisz „a”. Expo CLI samo zainstaluje w emulatorze
   Expo Go w wersji pasującej do SDK 58 i otworzy aplikację. Pierwsze budowanie trwa
   ok. 30 s.

Wersja płynniejsza (bez narzędzi deweloperskich, tak jak na nagraniu):

     npx expo start --no-dev --minify


TESTY (bez emulatora, ok. 3 s)

     npm test

143 testy: ewaluacje diagnozy AI (17 „złotych przypadków” + reguły bezpieczeństwa),
logika ekranu i spójność danych JSON.


GDY COŚ NIE DZIAŁA

- Expo zgłasza zajęty port 8081: uruchom na innym porcie, np. npx expo start --port 8082.
- Aplikacja wisi na ekranie ładowania: w terminalu Expo wciśnij „r” (przeładowanie) albo
  zamknij Expo Go w emulatorze i wciśnij „a” jeszcze raz.
- Klawiatura ekranowa się nie pokazuje: emulator traktuje klawiaturę komputera jak
  fizyczną. Można pisać z klawiatury komputera.


NA TELEFONIE (opcjonalnie)

Zainstaluj Expo Go ze sklepu Play (wersja dla SDK 58), połącz telefon z tą samą siecią
Wi-Fi co komputer i zeskanuj kod QR z terminala. Tak sprawdzałem haptykę i czytnik ekranu
TalkBack (OnePlus 8 Pro). iOS nie był testowany.


DEMO W 60 SEKUND

1. Ekran główny, tryb „Coś się dzieje”: stuknij chip „Nie zapala się READY”.
2. W drawerze odpowiedz „Nie, nie świeci”: słupki przyczyn się przeliczą.
3. Stuknij „Jeśli trzeba wymienić”: akumulator AGM ze zdjęciem i „Pasuje do Twojego auta”.
4. „Dodaj do koszyka”, potem zamknij drawer rzutem palca w dół.
5. Na górze pojawia się karta „Ostatnia diagnoza”.
6. W „Warto sprawdzić” przy przebiegu stuknij „Popraw”: lista przeliczy się po zapisie.
7. Przełącz na „Szukam części”: wyszukiwarka i „Kup ponownie”.

Więcej (decyzje, haptyka, dostępność, struktura kodu): README.md w repozytorium.
