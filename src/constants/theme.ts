/**
 * Design tokens: Autofixer × Adam (plan 02, D-029, D-030).
 *
 * Baza: sklep pl.autofixer.com (granat, pomarańcz, jasne tło, rogi 8, granatowe cienie).
 * Z promptu: Host Grotesk, jedno tło, uniesione karty, akcent tylko na głównej akcji.
 * Kontrasty (WCAG 2) policzone dla par użytych w UI; komentarz przy kolorze podaje wynik.
 *
 * Zasada: komponenty biorą wartości wyłącznie stąd. Żadnych „magicznych” kolorów i liczb.
 */
import type { TextStyle, ViewStyle } from 'react-native';

/* ───────────────────────── Kolory ───────────────────────── */

const palette = {
  navy: '#1b2431', // granat AF (theme-color sklepu)
  slate: '#5d5e75',
  steel: '#8a8b9e',
  mist: '#c9c9d1',
  line: '#e5e7eb',
  ground: '#f0f4f8',
  white: '#ffffff',
  brandOrange: '#ea580c', // marka AF: tylko logo i grafika (biały na nim 3,56:1, nie dla tekstu)
  actionOrange: '#c2410c', // główna akcja: biały 5,18:1
  actionOrangePressed: '#9a3412', // biały 7,31:1
  peach: '#fff4eb',
  green: '#047857',
  greenTint: '#ecfdf5',
  amber: '#92400e',
  amberTint: '#fffbeb',
  rose: '#be123c',
  roseTint: '#fff1f2',
} as const;

export const colors = {
  /** Jedno tło całej aplikacji. Tekst główny 14,1:1, drugorzędny 5,7:1. */
  ground: palette.ground,
  /** Karty, drawer, pola. Tekst główny 15,6:1, drugorzędny 6,3:1. */
  surface: palette.white,
  text: palette.navy,
  textSecondary: palette.slate,
  textInverse: palette.white,

  /** Obrys pól tekstowych: 3,0:1 na tle (WCAG 1.4.11). */
  borderField: palette.steel,
  /** Obrys chipów i segmentów (etykieta niesie znaczenie, obrys jest pomocniczy). */
  borderControl: palette.mist,
  /** Podziały w listach i tor wykresu. Dekoracja, bez wymogu kontrastu. */
  hairline: palette.line,

  action: palette.actionOrange,
  actionPressed: palette.actionOrangePressed,
  actionLabel: palette.white,
  brand: palette.brandOrange,

  /** Wyróżnienie sezonowe i karta Adama. Tekst na nim: `accentText` 6,8:1. */
  highlight: palette.peach,
  accentText: palette.actionOrangePressed,

  /** Kontrolka wybrana (segment, odpowiedź): granat z białym tekstem. */
  selected: palette.navy,
  selectedLabel: palette.white,

  disabled: palette.line,
  disabledLabel: palette.slate,

  backdrop: 'rgba(27, 36, 49, 0.5)',
  /** Podkładka pod napis na zdjęciu („zdjęcie poglądowe”): tekst granatowy ≥ 12:1. */
  imageTag: 'rgba(255, 255, 255, 0.92)',
  /** Uchwyt drawera: dekoracja (gest ma alternatywy: ✕, tło, „wstecz”). */
  handle: palette.mist,
  focusRing: palette.navy,

  /** Pilność: zawsze kolor + ikona + tekst (WCAG 1.4.1). Tekst na tincie ≥ 5,7:1. */
  status: {
    ok: { fg: palette.green, bg: palette.greenTint },
    soon: { fg: palette.amber, bg: palette.amberTint },
    stop: { fg: palette.rose, bg: palette.roseTint },
  },
} as const;

export type StatusKind = keyof typeof colors.status;

/* ───────────────────────── Typografia ───────────────────────── */

/**
 * Host Grotesk: jedna rodzina na wagę. Na Androidzie unikamy w ten sposób syntetycznego
 * pogrubienia, a waga nie zależy od mapowania `fontWeight`. Nazwy = klucze w `useFonts`.
 */
export const fontFamily = {
  regular: 'HostGrotesk_400Regular',
  semibold: 'HostGrotesk_600SemiBold',
  extrabold: 'HostGrotesk_800ExtraBold',
} as const;

const tabular: TextStyle['fontVariant'] = ['tabular-nums'];

/** Skala 34 / 28 / 22 / 17 / 15 / 13. Jeden rozmiar prowadzi każdy ekran. */
export const type = {
  display: { fontFamily: fontFamily.extrabold, fontSize: 34, lineHeight: 36, letterSpacing: -0.68 },
  sheetTitle: { fontFamily: fontFamily.extrabold, fontSize: 28, lineHeight: 31, letterSpacing: -0.28 },
  title: { fontFamily: fontFamily.extrabold, fontSize: 22, lineHeight: 28 },
  heading: { fontFamily: fontFamily.semibold, fontSize: 17, lineHeight: 24 },
  body: { fontFamily: fontFamily.regular, fontSize: 17, lineHeight: 25 },
  label: { fontFamily: fontFamily.semibold, fontSize: 15, lineHeight: 20 },
  bodySmall: { fontFamily: fontFamily.regular, fontSize: 15, lineHeight: 22 },
  caption: { fontFamily: fontFamily.regular, fontSize: 13, lineHeight: 18 },
  captionStrong: { fontFamily: fontFamily.semibold, fontSize: 13, lineHeight: 18 },
  /** Liczby zawsze z jednostką i cyframi tabelarycznymi („~168 400 km”, „689 zł”, „85%”). */
  number: { fontFamily: fontFamily.semibold, fontSize: 15, lineHeight: 20, fontVariant: tabular },
  numberLarge: { fontFamily: fontFamily.extrabold, fontSize: 22, lineHeight: 28, fontVariant: tabular },
} as const satisfies Record<string, TextStyle>;

/** Wielkie liczby i nagłówki rosną z ustawieniami systemu, ale z limitem (DESIGN A). */
export const maxFontScale = { display: 1.3, body: 2 } as const;

/* ───────────────────────── Odstępy, kształt, cień ───────────────────────── */

/** Siatka 4/8: nic spoza skali. */
export const space = { 1: 4, 2: 8, 3: 12, 4: 16, 6: 24, 8: 32, 12: 48 } as const;

export const layout = {
  screenPadding: space[4],
  /** Android: cel dotyku ≥ 48 dp. */
  minTouch: 48,
  fieldHeight: 52,
  buttonHeight: 48,
  buttonHeightLarge: 52,
  /** Od tej skali czcionki systemowej wiersze przycisków przechodzą w kolumnę (`useLargeText`). */
  largeTextScale: 1.2,
} as const;

/**
 * Drawer (D-006, D-032): snap 1 = 82% ekranu (diagnoza), snap 2 = pełna wysokość pod safe area.
 * `overdrag`: biały zapas pod arkuszem, żeby przy gumowym oporze nie było widać dziury.
 */
export const sheetLayout = {
  peek: 0.82,
  handle: { width: 36, height: 4 },
  overdrag: 160,
  /** Mniej niż tyle punktów ruchu to tap (np. ✕ w nagłówku), nie przeciąganie. */
  activeOffset: 8,
} as const;

export const radius = { bar: 4, segment: 6, control: 8, card: 8, sheet: 16, pill: 999 } as const;

/** Jedno światło z góry; granatowy cień jak w sklepie AF. `boxShadow` (RN ≥ 0.76, nowa architektura). */
export const shadow = {
  card: { boxShadow: '0 1px 2px rgba(27, 36, 49, 0.06), 0 8px 24px rgba(24, 48, 67, 0.08)' },
  sheet: { boxShadow: '0 -8px 30px rgba(23, 43, 67, 0.15)' },
} as const satisfies Record<string, ViewStyle>;

/* ───────────────────────── Dwie pewności (D-023, D-030) ───────────────────────── */

/**
 * Różnica w formie, nie tylko w kolorze (WCAG 1.4.1):
 * - `guess`: przypuszczenie AI i każde założenie z danych: linia przerywana, półprzezroczyste
 *   wypełnienie, zawsze z linią „dlaczego”.
 * - `certain`: pewność katalogowa (dopasowanie po VIN): linia ciągła, pełny znacznik, ikona ✓.
 */
export const certainty = {
  guess: {
    stroke: palette.navy,
    fill: 'rgba(27, 36, 49, 0.18)',
    track: palette.line,
    outline: palette.slate,
    container: {
      borderWidth: 1.5,
      borderStyle: 'dashed',
      borderColor: palette.slate,
      borderRadius: radius.control,
    },
    bar: {
      borderWidth: 1.5,
      borderStyle: 'dashed',
      borderColor: palette.navy,
      backgroundColor: 'rgba(27, 36, 49, 0.18)',
      borderRadius: radius.bar,
    },
  },
  certain: {
    fg: palette.green,
    bg: palette.greenTint,
    label: palette.white,
    container: {
      borderWidth: 1.5,
      borderStyle: 'solid',
      borderColor: palette.green,
      borderRadius: radius.control,
    },
    badge: { backgroundColor: palette.green, borderRadius: radius.pill },
  },
} as const satisfies Record<string, Record<string, unknown>>;

/* ───────────────────────── Ruch i haptyka (DESIGN C) ───────────────────────── */

/**
 * Sprężyny krytycznie tłumione (bez odbicia), 200–300 ms. Format zgodny z `withSpring`
 * z Reanimated 4 (`duration` + `dampingRatio`). Ograniczone animacje: tylko `fade`.
 */
export const motion = {
  spring: { sheet: { duration: 300, dampingRatio: 1 }, press: { duration: 200, dampingRatio: 1 } },
  duration: { fade: 180, bars: 280, color: 150 },
  /** cubic-bezier dla `Easing.bezier(...)`: szybki start, miękkie lądowanie. */
  easing: [0.2, 0.8, 0.2, 1] as const,
  stagger: 40,
  /** „Adam analizuje…”: krótki stan, żeby przeliczenie było widać jako pracę, nie skok. */
  analyze: 600,
  pressScale: 0.97,
} as const;

/** Haptyka semantyczna (CONCEPT §11). Mapowanie na `expo-haptics` w `src/lib/haptics.ts`. */
export const haptics = {
  sheetOpen: 'light',
  select: 'selection',
  snap: 'selection',
  addToCart: 'success',
  doNotDrive: 'warning',
} as const;
export type HapticKind = (typeof haptics)[keyof typeof haptics];
