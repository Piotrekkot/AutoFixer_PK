/**
 * Model domenowy Autofixer × Adam.
 *
 * Dane wejściowe (auto, objawy, naprawy, części, zamówienia) w prototypie pochodzą z JSON
 * w `src/data`. W produkcji te same kształty zwraca katalog i narzędzia Adama
 * (`src/lib/adam-tools.ts`), a LLM tylko dobiera, dopytuje i tłumaczy (CONCEPT §7, D-019).
 * „JSON → LLM to zmiana źródła danych, nie UI.”
 */

/** Pilność z kuratorowanej definicji objawu, nie z modelu. `stop` = nie jedź, brak koszyka. */
export type Urgency = 'ok' | 'soon' | 'stop';

export type Vehicle = {
  make: string;
  model: string;
  /** Nazwa wyświetlana w pasku auta, np. „Toyota Auris Hybrid”. */
  displayName: string;
  engine: string;
  year: number;
  vin: string;
  mileage: {
    km: number;
    /** Szacunek (przegląd + średni przebieg), dlatego w UI z „~”. */
    estimated: boolean;
    source: string;
  };
  /** Data pierwszej rejestracji (ISO), od niej liczymy wiek części „oryginalnych”. */
  firstRegistration: string;
  lastInspection: { date: string; km: number };
  /** Średni roczny przebieg użyty do prognozy. */
  kmPerYear: number;
};

/** Kontekst czasu i pogody. W prototypie stały, żeby demo i ewaluacje były powtarzalne. */
export type DriveContext = {
  today: string;
  monthLabel: string;
  temperatureC: number;
};

export type Order = {
  id: string;
  partId: string;
  name: string;
  date: string;
  pricePln: number;
};

/* ───────────── Objawy i diagnoza ───────────── */

export type Cause = {
  id: string;
  label: string;
  /** Wyjściowe prawdopodobieństwo w %. Suma przyczyn objawu = 100. */
  probability: number;
  /** Linia „Dlaczego tak sądzę” z danych użytkownika (CONCEPT §2.5). */
  why: string;
};

export type FollowUpAnswer = {
  id: string;
  label: string;
  /** Nowe prawdopodobieństwa po odpowiedzi (id przyczyny → %). Normalizowane do 100. */
  probabilities: Record<string, number>;
  /** Odpowiedź może podnieść pilność (np. czerwona kontrolka → `stop`). Nigdy jej nie obniża. */
  urgency?: Urgency;
};

export type FollowUp = {
  question: string;
  answers: FollowUpAnswer[];
};

export type CheckFirst = {
  title: string;
  body: string;
  costPln: number;
};

export type Symptom = {
  id: string;
  label: string;
  /** Słowa i frazy do lokalnego dopasowania tekstu (bez polskich znaków, małe litery). */
  keywords: string[];
  /** Miesiące (1–12), w których objaw jest „częsty” i trafia do chipów. */
  months: number[];
  urgency: Urgency;
  causes: Cause[];
  followUp?: FollowUp;
  checkFirst?: CheckFirst;
  /** Krótki „Następny krok” do karty „Ostatnia diagnoza”, np. „naładuj i zmierz napięcie rano (0 zł).” */
  nextStep?: string;
  /** Naprawa dla najbardziej prawdopodobnej przyczyny (snap 2 drawera). */
  repairId?: string;
  /** Komunikat dla `stop`. */
  stopMessage?: { title: string; body: string };
};

/* ───────────── Naprawy i części ───────────── */

export type Repair = {
  id: string;
  title: string;
  partCategory: string;
  /** Krótka nota nad wariantami, np. „Tylko AGM: akumulator stoi w bagażniku…”. */
  partNote?: string;
  diy: { minutes: number; tools: string[]; difficulty: 1 | 2 | 3 | 4 | 5 };
  /** Norma robocizny w godzinach. Wzór liczy UI: norma × stawka (D-026). */
  labourHours: number;
  /** Wszystko z wysokim napięciem: warsztat jest jedyną główną opcją. */
  workshopRecommended: boolean;
  pitfalls: string[];
  safetyNote?: string;
  warrantyNote?: string;
  /** Pula „Wskazówek Adama”. Losowość celowo tylko tutaj (D-021). */
  tips: string[];
};

export type PartTier = 'economy' | 'recommended' | 'premium';

export type PartVariant = {
  id: string;
  tier: PartTier;
  name: string;
  pricePln: number;
  oe: string;
  delivery: string;
  /** Np. „płaskie”, „z węglem aktywnym”. */
  feature?: string;
  /** Pozycja zestawu (pióra: komplet / przód / tył). */
  position?: 'set' | 'front' | 'rear';
};

export type Part = {
  id: string;
  category: string;
  name: string;
  /** Słowa do wyszukiwarki części (bez polskich znaków). */
  keywords: string[];
  /**
   * Słowa ogólne (nazwa kategorii, np. „filtr”): pasują tylko jako całe zapytanie. „Filtr oleju”
   * to inna część, więc nie może zwrócić filtra kabinowego z banerem „pasuje po VIN”.
   */
  genericKeywords?: string[];
  /** Pewność katalogowa: dopasowanie po VIN (D-023). W prototypie zawsze `true`. */
  fitsVehicle: boolean;
  image?: 'agm' | 'wiper' | 'filter' | 'disc';
  variants: PartVariant[];
  adamNote?: string;
};

export type PartCategory = {
  id: string;
  label: string;
  icon: string;
};

/* ───────────── Serwis planowy („Warto sprawdzić”) ───────────── */

export type ServiceRule = {
  id: string;
  title: string;
  /** Wiek (lata) albo przebieg (km) decyduje o stanie. */
  basis: 'age' | 'km';
  /** Ostatnia wymiana: data albo przebieg. Brak = założenie „oryginał”. */
  lastDoneDate?: string;
  lastDoneKm?: number;
  intervalYears?: number;
  intervalKm?: number;
  /** Typowa żywotność [min, max] w latach (wykres zużycia). */
  lifeYears?: [number, number];
  costPln: [number, number];
  /** Krótki opis, gdy pozycja jest „Wkrótce” / „OK” (zamiast wyliczonego „za ~X km”). */
  soonNote?: string;
  okNote?: string;
  /** „Skąd to wiemy” (założenie z danych, styl „szkicowy”). */
  assumption: string;
  checkFirst?: CheckFirst;
  repairId?: string;
  /** Mróz skraca żywotność (akumulator). */
  coldSensitive?: boolean;
};

/** Odpowiedź na „Wymieniałeś go już?” w trybie serwisowym. */
export type ReplacedAnswer = 'recent' | 'older' | 'unknown';
