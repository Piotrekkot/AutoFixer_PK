/**
 * Testy jednostkowe logiki bez JSX (`src/lib`): stan, przebieg, wyszukiwarka części,
 * formatowanie pl-PL, „Pokaż mechanikowi” i wykres „Zużycie”. Uzupełniają ewaluacje diagnozy.
 */
import { driveContext, findSymptom, orders, parts, serviceRules, vehicle } from '@/data';
import { appReducer, initialState } from '@/lib/app-state';
import { diagnose } from '@/lib/diagnosis';
import {
  formatKm,
  formatPercent,
  formatPln,
  formatPlnRange,
  formatTemperature,
  formatWhen,
  labourFormula,
  lowerFirst,
  pluralPl,
} from '@/lib/format';
import { parseMileage } from '@/lib/mileage';
import { partByCategory, reorderItems, searchParts, sortVariants, variantsByPrice } from '@/lib/parts';
import { serviceItems, serviceStatus, serviceSummary, wearChart } from '@/lib/service';
import { mechanicMessage } from '@/lib/share';
import { nextTipIndex } from '@/lib/tips';

/** Hermes i Node dają twardą spację w liczbach pl-PL; porównujemy po zamianie na zwykłą. */
const plain = (s: string) => s.replace(/[  ]/g, ' ');

/* ───────── Stan aplikacji ───────── */

describe('appReducer', () => {
  const s0 = initialState(168400);

  test('stan początkowy: tryb objawów, przebieg niepotwierdzony, pusty koszyk', () => {
    expect(s0).toEqual({
      mode: 'symptom',
      mileage: { km: 168400, status: 'unconfirmed' },
      answers: {},
      replaced: {},
      cartCount: 0,
      partsQuery: '',
    });
  });

  test('przebieg: potwierdzenie zostawia km, korekta je zmienia', () => {
    expect(appReducer(s0, { type: 'confirmMileage' }).mileage).toEqual({ km: 168400, status: 'confirmed' });
    expect(appReducer(s0, { type: 'correctMileage', km: 176000 }).mileage).toEqual({ km: 176000, status: 'corrected' });
  });

  test('finishDiagnosis zapamiętuje odpowiedź na pytanie tego objawu', () => {
    const s1 = appReducer(s0, { type: 'answer', symptomId: 'fog', answerId: 'no' });
    const s2 = appReducer(s1, { type: 'finishDiagnosis', symptomId: 'fog', at: '2026-12-09T07:50:00' });
    expect(s2.lastDiagnosis).toEqual({ symptomId: 'fog', answerId: 'no', at: '2026-12-09T07:50:00' });
  });

  test('wynik diagnozy bez wcześniejszej diagnozy nic nie zmienia', () => {
    expect(appReducer(s0, { type: 'diagnosisOutcome', outcome: 'confirmed' })).toBe(s0);
  });

  test('wynik diagnozy trafia do ostatniej diagnozy', () => {
    const s1 = appReducer(s0, { type: 'finishDiagnosis', symptomId: 'ready', at: '2026-12-09T07:50:00' });
    expect(appReducer(s1, { type: 'diagnosisOutcome', outcome: 'other' }).lastDiagnosis?.outcome).toBe('other');
  });

  test('„Wróć do diagnozy” bez zmian nie kasuje odpowiedzi „Okazało się, że…” (regresja R1)', () => {
    const at = '2026-12-09T07:42:00';
    let s = appReducer(s0, { type: 'answer', symptomId: 'ready', answerId: 'no' });
    s = appReducer(s, { type: 'finishDiagnosis', symptomId: 'ready', at });
    s = appReducer(s, { type: 'diagnosisOutcome', outcome: 'confirmed' });
    s = appReducer(s, { type: 'finishDiagnosis', symptomId: 'ready', at });
    expect(s.lastDiagnosis?.outcome).toBe('confirmed');
    // Inna odpowiedź albo inny objaw to nowa diagnoza: pytamy od nowa.
    const changed = appReducer(appReducer(s, { type: 'answer', symptomId: 'ready', answerId: 'yes' }), {
      type: 'finishDiagnosis',
      symptomId: 'ready',
      at,
    });
    expect(changed.lastDiagnosis?.outcome).toBeUndefined();
    expect(appReducer(s, { type: 'finishDiagnosis', symptomId: 'fog', at }).lastDiagnosis?.outcome).toBeUndefined();
  });

  test('koszyk, tryb i „wymieniony” są niemutowalne', () => {
    const s1 = appReducer(appReducer(s0, { type: 'addToCart' }), { type: 'addToCart' });
    const s2 = appReducer(s1, { type: 'setMode', mode: 'parts' });
    const s3 = appReducer(s2, { type: 'setReplaced', itemId: 'battery', answer: 'recent' });
    const s4 = appReducer(s3, { type: 'setPartsQuery', query: '28800 00245' });
    expect(s4).toMatchObject({ cartCount: 2, mode: 'parts', replaced: { battery: 'recent' }, partsQuery: '28800 00245' });
    expect(s0).toEqual(initialState(168400));
  });
});

/* ───────── Korekta przebiegu ───────── */

describe('parseMileage', () => {
  const min = 158100;

  test.each([
    ['172 000', 172000],
    ['172000', 172000],
    ['172.000', 172000],
    ['172 000 km', 172000],
    ['172000KM', 172000],
    ['  158100 ', 158100],
  ])('„%s” → %i', (input, km) => {
    expect(parseMileage(input, min)).toEqual({ ok: true, km });
  });

  test.each(['', 'abc', '17x000', '-5000'])('„%s” to nie liczba', (input) => {
    expect(parseMileage(input, min)).toMatchObject({ ok: false, message: expect.stringContaining('cyframi') });
  });

  test('niżej niż przy przeglądzie: komunikat z przebiegiem z przeglądu', () => {
    const r = parseMileage('150000', min);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(plain(r.message)).toContain('158 100 km');
  });

  test('ponad 1,5 mln km: odrzucone', () => {
    expect(parseMileage('1 500 001', min).ok).toBe(false);
    expect(parseMileage('1 500 000', min)).toEqual({ ok: true, km: 1_500_000 });
  });
});

/* ───────── Wyszukiwarka części ───────── */

describe('searchParts', () => {
  test.each([
    ['akumulator', 'agm-45'],
    ['AKUMULATOR AGM', 'agm-45'],
    ['wycieraczki', 'wipers'],
    ['pióra', 'wipers'],
    ['filtr kabinowy', 'cabin-filter'],
    ['tarcze', 'rear-discs'],
  ])('po nazwie: „%s” → %s', (query, id) => {
    expect(searchParts(query)?.id).toBe(id);
  });

  test('po numerze OE, ze spacjami i bez myślnika', () => {
    expect(searchParts('28800-00245')?.id).toBe('agm-45');
    expect(searchParts(' 87139 00152 ')?.id).toBe('cabin-filter');
  });

  test('objaw w trybie części pokazuje część z naprawy', () => {
    expect(searchParts('piszczą hamulce')?.id).toBe('rear-discs');
  });

  test.each(['filtr', 'filtry', 'Filtr kabinowy'])('ogólne „%s” jako całe zapytanie → filtr kabinowy', (query) => {
    expect(searchParts(query)?.id).toBe('cabin-filter');
  });

  test.each(['filtr oleju', 'filtr powietrza', 'filtry paliwa'])(
    '„%s” nie zwraca filtra kabinowego z banerem „pasuje po VIN” (regresja R8)',
    (query) => {
      expect(searchParts(query)).toBeUndefined();
    },
  );

  test('słowo kluczowe nie trafia w środek innego słowa', () => {
    expect(searchParts('agmowy')).toBeUndefined();
  });

  test.each(['', '   ', 'xyz', 'opony zimowe'])('„%s” → brak wyniku', (query) => {
    expect(searchParts(query)).toBeUndefined();
  });

  test('kategoria bez części (oleje) → brak wyniku, nie wyjątek', () => {
    expect(partByCategory('oils')).toBeUndefined();
    expect(partByCategory('batteries')?.id).toBe('agm-45');
  });
});

describe('warianty i „Kup ponownie”', () => {
  const agm = parts.find((p) => p.id === 'agm-45')!;

  test('polecany pierwszy, potem ekonomiczny i premium; bez mutacji danych', () => {
    const before = agm.variants.map((v) => v.id);
    expect(sortVariants(agm.variants).map((v) => v.tier)).toEqual(['recommended', 'economy', 'premium']);
    expect(agm.variants.map((v) => v.id)).toEqual(before);
  });

  test('warianty po cenie rosnąco', () => {
    const prices = variantsByPrice(agm.variants).map((v) => v.pricePln);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('najnowsze zamówienie pierwsze, limit działa', () => {
    expect(reorderItems(orders).map((o) => o.id)).toEqual(['o-2025-10', 'o-2024-11']);
    expect(reorderItems(orders, 1)).toHaveLength(1);
    expect(reorderItems([])).toEqual([]);
  });
});

/* ───────── Formatowanie pl-PL ───────── */

describe('format', () => {
  test.each([
    [1, 'wynik'],
    [2, 'wyniki'],
    [4, 'wyniki'],
    [5, 'wyników'],
    [0, 'wyników'],
    [12, 'wyników'],
    [14, 'wyników'],
    [22, 'wyniki'],
    [112, 'wyników'],
    [124, 'wyniki'],
  ])('pluralPl(%i) → %s', (n, word) => {
    expect(pluralPl(n, 'wynik', 'wyniki', 'wyników')).toBe(word);
  });

  test('kilometry i złotówki z jednostką', () => {
    expect(plain(formatKm(168400))).toBe('168 400 km');
    expect(plain(formatKm(168400, true))).toBe('~168 400 km');
    expect(formatPln(689)).toBe('689 zł');
    expect(plain(formatPln(12500))).toBe('12 500 zł');
    expect(formatPercent(64)).toBe('64%');
  });

  test('zakres kwot: 0 zł, jedna kwota, zakres', () => {
    expect(formatPlnRange([0, 0])).toBe('0 zł');
    expect(formatPlnRange([300, 300])).toBe('~300 zł');
    expect(formatPlnRange([450, 700])).toBe('~450–700 zł');
  });

  test('temperatura z typograficznym minusem', () => {
    expect(formatTemperature(-8)).toBe('−8°C');
    expect(formatTemperature(0)).toBe('0°C');
    expect(formatTemperature(5)).toBe('5°C');
  });

  test('„dziś” tylko dla tej samej daty', () => {
    expect(formatWhen('2026-12-09T07:05:00', '2026-12-09T20:00:00')).toBe('dziś, 7:05');
    expect(formatWhen('2026-12-08T17:30:00', '2026-12-09T07:42:00')).toBe('8.12, 17:30');
  });

  test('wzór robocizny (D-026)', () => {
    const l = labourFormula(0.5, [150, 250]);
    expect(l.formula).toBe('0,5 h × 150–250 zł/h');
    expect(l.result).toBe('≈ 75–125 zł');
    expect(l.range).toEqual([75, 125]);
  });

  test('lowerFirst', () => {
    expect(lowerFirst('Akumulator 12 V')).toBe('akumulator 12 V');
    expect(lowerFirst('')).toBe('');
  });
});

/* ───────── „Pokaż mechanikowi” ───────── */

describe('mechanicMessage', () => {
  const symptom = findSymptom('ready')!;
  const variant = parts.find((p) => p.id === 'agm-45')!.variants[0];

  test('zawiera auto, VIN, objaw, odpowiedź, przyczyny z %, część z OE i dopisek o AI', () => {
    const d = diagnose(symptom, 'no');
    const msg = plain(mechanicMessage({ vehicle, mileageKm: 168400, title: symptom.label, diagnosis: d, variant }));
    expect(msg).toContain(vehicle.vin);
    expect(msg).toContain('~168 400 km');
    expect(msg).toContain(`Objaw: ${symptom.label}`);
    expect(msg).toContain(symptom.followUp!.answers.find((a) => a.id === 'no')!.label);
    expect(msg).toContain('AI, niewiążące');
    d.causes.forEach((c) => expect(msg).toContain(`${c.label} ${c.probability}%`));
    expect(msg).toContain(`nr OE ${variant.oe}`);
    expect(msg.split('\n').at(-1)).toContain('asystent AI');
  });

  test('bez diagnozy i części: tylko auto, objaw i stopka', () => {
    const msg = mechanicMessage({ vehicle, mileageKm: 168400, title: 'Akumulator' });
    expect(msg.split('\n')).toHaveLength(3);
    expect(msg).not.toContain('Przypuszczenie');
  });
});

/* ───────── Serwis: nagłówek i wykres „Zużycie” ───────── */

describe('serwis', () => {
  const input = { vehicle, mileageKm: vehicle.mileage.km, today: driveContext.today };

  test('nagłówek w dniu demo: przegląd (marzec) wypada w horyzoncie 3 mies., bez „~0 zł”', () => {
    const summary = plain(serviceSummary(serviceItems(serviceRules, input), vehicle, driveContext.today));
    expect(summary).toBe('Najbliższe 3 mies.: przegląd (obowiązkowy) · ~450–700 zł');
    expect(summary).not.toContain('~0 zł');
  });

  test('nagłówek: przegląd obowiązkowy, gdy termin za < 3 mies.', () => {
    const summary = serviceSummary([], vehicle, '2027-01-15T08:00:00');
    expect(summary).toBe('Najbliższe 3 mies.: przegląd (obowiązkowy)');
  });

  test('nagłówek: nic pilnego, gdy nic nie wypada', () => {
    expect(serviceSummary([], vehicle, '2026-05-01T08:00:00')).toBe('Najbliższe 3 mies.: nic pilnego');
  });

  test('nagłówek sumuje kwoty pozycji „wkrótce”', () => {
    const items = serviceItems(serviceRules, input).filter((i) => i.dueSoon && i.costPln[1] > 0);
    const summary = plain(serviceSummary(items, vehicle, '2026-05-01T08:00:00'));
    const min = items.reduce((s, i) => s + i.costPln[0], 0);
    expect(items.length).toBeGreaterThan(0);
    expect(summary).toContain(`~${min}`);
  });

  test('przebieg po terminie: „po terminie o …”', () => {
    const oil = serviceRules.find((r) => r.id === 'oil')!;
    const s = serviceStatus(oil, { ...input, mileageKm: (oil.lastDoneKm ?? 0) + (oil.intervalKm ?? 15000) + 2000 });
    expect(s.dueSoon).toBe(true);
    expect(s.wear).toBeGreaterThan(1);
    expect(s.detail).toMatch(/po terminie o ~2\s?000 km/);
  });

  // Regresja (sesja 11): tylne tarcze przy 175 000 km pokazywały „po terminie o ~-0 km”.
  test.each([
    ['dokładnie w terminie', 0],
    ['30 km przed terminem', -30],
    ['30 km po terminie', 30],
  ])('termin co do 100 km (%s): „termin wymiany teraz”, bez „~0 km” i „-0”', (_, offset) => {
    const discs = serviceRules.find((r) => r.id === 'rear-discs')!;
    const due = (discs.lastDoneKm ?? 0) + (discs.intervalKm ?? 15000);
    const s = serviceStatus(discs, { ...input, mileageKm: due + offset });
    expect(s.detail).toContain('termin wymiany teraz');
    expect(s.detail).not.toMatch(/-0|~0 km/);
  });

  test.each(serviceRules.map((r) => [r.id, r]))('wykres „Zużycie” dla %s: spójna skala i opis dla czytnika', (_, rule) => {
    const status = serviceStatus(rule, input);
    const chart = wearChart(rule, status);
    expect(chart.max).toBeGreaterThan(0);
    expect(chart.value).toBeLessThanOrEqual(chart.max);
    chart.ticks.forEach((t) => expect(t).toBeLessThanOrEqual(chart.max));
    expect(chart.accessibilityLabel.length).toBeGreaterThan(10);
    expect(chart.valueText).not.toMatch(/NaN|undefined/);
    expect(chart.caption).not.toMatch(/NaN|undefined/);
  });
});

/* ───────── Wskazówka Adama między otwarciami ───────── */

describe('nextTipIndex', () => {
  test('ten sam klucz: nigdy dwa razy ta sama, nawet przy „pechowym” losowaniu', () => {
    const key = `test-${Date.now()}`;
    let last = nextTipIndex(key, 3, () => 0);
    for (let i = 0; i < 20; i++) {
      const next = nextTipIndex(key, 3, () => 0);
      expect(next).not.toBe(last);
      last = next;
    }
  });

  test('pula z jednym elementem: zawsze 0', () => {
    expect(nextTipIndex(`one-${Date.now()}`, 1)).toBe(0);
    expect(nextTipIndex(`one-${Date.now()}`, 1)).toBe(0);
  });
});
