# Tipy: mobile / Expo / UX

Notatki dla mnie: rzeczy, które zmieniły się od czasu, gdy ostatnio robiłem mobile, oraz detale, na które patrzą oceniający.

## Uruchamianie i środowisko

- **Expo Go zamiast builda natywnego.** `npx expo start`, a potem w terminalu `a` (otwiera na uruchomionym emulatorze). Najpierw włącz emulator z Android Studio (Device Manager → Pixel_10 ▶).
- **Zawsze `npx expo install <pakiet>`**, nigdy `npm install`. Expo dobiera wersję zgodną z SDK 58; zła wersja = crash w Expo Go.
- **Java 1.8 na PATH** nie przeszkadza w Expo Go. Gdyby kiedyś był potrzebny `npx expo run:android`, ustaw `JAVA_HOME` na JDK z Android Studio: `C:\Program Files\Android\Android Studio\jbr`.
- Szybkie akcje w terminalu Metro: `r` przeładowanie, `m` menu deweloperskie, `j` debugger. Po instalacji paczki czasem potrzebny `npx expo start -c` (czyści cache).
- Fast Refresh zachowuje stan komponentu. Jeśli coś „dziwnie” działa po edycji, zrób pełny reload (`r`).
- **Wersja Expo Go musi pasować do SDK.** Sprawdzisz ją przez `adb shell dumpsys package host.exp.exponent | grep versionName` (dla nas 58.x). Expo Go obsługuje tylko jedno SDK naraz.
- **`expo-env.d.ts` generuje `npx expo start`** (jest w `.gitignore`). Na świeżym klonie `tsc` może krzyczeć o typach (np. importy CSS), dopóki raz nie odpalisz `expo start`.
- „Docs mówią, że jest w Expo Go” to jedno. Pewniak: `node_modules/expo/bundledNativeModules.json` + sprawdzenie na emulatorze.
- **Android haptyka:** `impactAsync`/`notificationAsync` są na Androidzie symulowane przez Vibrator. Docs SDK 58 zalecają `performAndroidHapticsAsync` (natywne wzorce systemowe). Warto mieć jeden helper `src/lib/haptics.ts` z rozgałęzieniem per platforma.
- **Udostępnianie tekstu:** `Share.share({ message })` z `react-native`. `expo-sharing` służy do plików, nie do tekstu.
- **Windows + `npx expo install ... -- --dev`:** separator `--` potrafi zginąć (Git Bash / PowerShell) i pakiet ląduje w `dependencies`. W PowerShellu pisz `"--"` w cudzysłowie i zawsze sprawdź `package.json` po instalacji.
- **Haptyka na OnePlus 8 Pro:** Expo Go z Play Store, ta sama sieć Wi-Fi co PC, skan QR z terminala `npx expo start`. Jeśli sieć blokuje, użyj `npx expo start --tunnel`.

## Haptyka: ważne!

- **Emulator Androida NIE wibruje.** Haptyki nie poczujesz ani nie zobaczysz na nagraniu. Testuj na prawdziwym telefonie: zainstaluj Expo Go i zeskanuj QR z terminala (ta sama sieć Wi-Fi).
- Na nagraniu/w README warto wspomnieć, gdzie jest haptyka (np. napisy na nagraniu albo lista w README), bo oceniający jej nie poczuje z wideo.
- Haptyka ma *wspierać* akcję, nie spamować: lekka przy otwarciu, „selection” przy snapie/przełączeniu, „success” przy ukończeniu czegoś.

## Animacje (Reanimated 4)

- Animacje działają na wątku UI (`useSharedValue`, `useAnimatedStyle`, `withSpring`/`withTiming`). Nie animuj przez `useState`, bo przycina.
- Sprężyna > timing dla rzeczy „fizycznych” (drawer, karty). Timing dla kolorów/opacity.
- Stagger: kolejne elementy z opóźnieniem 40–80 ms. Więcej wygląda ślamazarnie.
- Gesty wymagają `GestureHandlerRootView` w root layoucie.
- Szanuj „Reduce motion” (`useReducedMotion` z Reanimated): ładny detal dostępności.

## Layout na Androidzie (Pixel 10)

- Android 15+ wymusza **edge-to-edge**: treść wchodzi pod status bar i pasek nawigacji. Używaj `useSafeAreaInsets()` / `SafeAreaView` z `react-native-safe-area-context` (nie tej z `react-native`!).
- Drawer/przycisk na dole: dodaj `insets.bottom`, inaczej wejdzie pod gesture bar.
- Minimalny obszar dotyku: **48×48 dp** (Android) / 44 pt (iOS). Mały przycisk = `hitSlop`.

## Smak i detale (oceniane!)

- Siatka odstępów 4/8 pt (4, 8, 12, 16, 24, 32). Jedna skala w `theme.ts`.
- 3–4 rozmiary fontu na ekranie, hierarchia przez rozmiar **i** grubość **i** kolor (przygaszony tekst drugorzędny).
- Liczby (km, zł, %) z `fontVariant: ['tabular-nums']`, żeby nie „skakały” przy animacji.
- Kolor niesie znaczenie (stany), a nie dekorację. Kontrast tekstu min. 4.5:1.
- Stany: ładowanie / puste / błąd też są designem (np. „Wszystko zrobione 🎉”).
- Feedback na dotyk: `Pressable` + lekkie zmniejszenie (scale 0.97) na press-in.

## Expo Go i emulator (sesja 06)

- **Expo Go wisi na kółku ładowania?** Najczęściej nie widzi Metro pod adresem z sieci LAN. Przekieruj port i otwórz przez localhost: `adb reverse tcp:8082 tcp:8082`, potem `adb shell am start -a android.intent.action.VIEW -d "exp://127.0.0.1:8082"`.
- **„Port 8081 is being used”** = stary Metro z poprzedniej sesji wciąż działa. Zamknij go albo pracuj na 8082, ale wtedy pilnuj, z którym serwerem łączy się telefon.
- **Litery wpisane bez fokusu w polu** trafiają w skróty menu deweloperskiego (np. Performance Monitor, Inspector). Najpierw stuknij pole.
- **Edge-to-edge (Android 15+) i klawiatura:** okno nie zmniejsza się przy klawiaturze, więc pole na dole ekranu znika pod nią. Pomaga `KeyboardAvoidingView behavior="padding"` wokół `ScrollView` (u nas: `src/components/ui/Screen.tsx`).
- **Treść pod paskiem statusu:** przy edge-to-edge przewijany tekst wjeżdża pod zegar. Daj pod pasek tło ekranu o wysokości `insets.top`.
- **Edge-to-edge a `useWindowDimensions`:** na Androidzie z edge-to-edge wysokość okna bywa zaniżona o paski systemowe. Do pełnoekranowych paneli (drawer) mierz kontener przez `onLayout`, nie licz z wymiarów okna.
- **Duża czcionka:** testuj przy 130% i 200% (`adb shell settings put system font_scale 2.0`). Wiersz 2–3 przycisków obok siebie łamie się pierwszy. Przełącz go w kolumnę według `useWindowDimensions().fontScale`, zamiast zmniejszać tekst.
- **„Usuń animacje” w Androidzie** (`animator_duration_scale = 0`) to dla Reanimated reduced motion. Animacje wejścia i układu (`entering`, `layout`) potrafią wtedy zostawić element z `opacity: 0`, więc przy `useReducedMotion()` ich nie podawaj. Testuj: `adb shell settings put global animator_duration_scale 0`.
- **TalkBack na emulatorze nie włączy się z `adb`** (Android wymaga potwierdzenia na ekranie): testuj na telefonie albo włącz ręcznie w Ustawieniach → Ułatwienia dostępu.
- **Pole otwierane przyciskiem („Popraw”) dostaje `autoFocus`**: jedno stuknięcie mniej i od razu właściwa klawiatura (`number-pad`).

## Licencje assetów (sesja 09)

- **Sprawdzaj licencję ikon i zdjęć przed użyciem, nie po.** SVG Repo ma różne licencje w różnych kolekcjach: CC0 i MIT są bezpieczne, CC BY wymaga podania autora, a **GPL** jest „zaraźliwa”. Zmodyfikowany plik zostaje na GPL, a w aplikacji komercyjnej (sklep, App Store) to realne ryzyko prawne. W demo wystarczy uczciwy opis w README. W produkcie wybierz CC0/MIT albo własny zestaw.
- **`LICENSE` z szablonu `create-expo-app`** ma copyright Expo (650 Industries). W swoim repo podmień go na własny albo usuń.

## Testowanie na emulatorze (sesja 10)

- **Klikaj po elementach z drzewa ekranu, nie po stałych współrzędnych.** Układ się zmienia (u nas chipy przesuwały się po każdej diagnozie), a stałe x,y trafiają w coś innego.
- `adb shell input swipe` wysyła za mało zdarzeń, żeby aktywować gest z Gesture Handlera. Do przeciągania używaj `input motionevent DOWN / MOVE… / UP`.
- Klawisze z `adb` (ENTER, DEL) działają jak fizyczna klawiatura: włączają fokus klawiaturowy (szara ramka), a ENTER „klika” element z fokusem. Dotyk tego nie robi.
- Zanim uznasz coś za crash, sprawdź `topResumedActivity` i `pidof`. „Wstecz” na ekranie głównym po prostu zamyka aplikację na Androidzie.
- Gdy znika pole tekstowe z fokusem, Android przenosi fokus na następne pole. Przed ukryciem pola wywołaj `Keyboard.dismiss()`.

## Nagranie ekranu

- **`adb shell screenrecord`, nie rekorder emulatora** (sesja 11): rekorder z Extended controls nakłada zaokrągloną ramkę Pixela i ucina zegar, a `screenrecord` zapisuje czysty obraz w MP4. Sprawdzona komenda (PowerShell, nie Git Bash, bo ten psuje ścieżkę `/sdcard`): `adb shell screenrecord --size 720x1616 --bit-rate 6000000 --time-limit 60 /sdcard/demo.mp4; adb pull /sdcard/demo.mp4 <ścieżka>`.
- **Płynność:** nagrywaj w trybie produkcyjnym (`npx expo start --no-dev --minify`) i w mniejszej rozdzielczości (`--size`), bo kodowanie wideo w pełnej rozdzielczości zabiera emulatorowi procesor i gubi klatki.
- **Klawiatura ekranowa w emulatorze:** przy `hw.keyboard=yes` w `config.ini` AVD Android traktuje klawiaturę komputera jako fizyczną: zamiast klawiatury ekranowej pokazuje pasek Gboarda, który zasłania pole. Do nagrania: `hw.keyboard=no` + Cold Boot.
- **Tryb demo paska statusu:** `adb shell settings put global sysui_demo_allowed 1`, potem `am broadcast -a com.android.systemui.demo -e command clock -e hhmm 0742` (i `battery`, `network`, `notifications`). Pokazywanie dotknięć: `adb shell settings put system show_touches 1`.
- **GIF z MP4:** `ffmpeg -i demo.mp4 -vf "fps=10,scale=300:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle" demo.gif` (60 s → ok. 6 MB).

## Praca z Claude Code (to też jest oceniane)

- Prompt = kontekst + cel + kryterium „gotowe”. Lepiej „Zrób X, sprawdź tsc i lint, pokaż mi plan przed edycją” niż „zrób X”.
- Mów, co sprawdziłeś sam („na emulatorze drawer przycina przy zamykaniu, popraw”). To pokazuje, że weryfikujesz AI.
- **`/export` na koniec każdej sesji** i przed `/clear` lub `/compact`. Zapisuj do `DLA_REKRUTERA/sesje/`.
