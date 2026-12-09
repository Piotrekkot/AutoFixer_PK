/**
 * Spójność danych JSON (`src/data`). Rzutowanie w `src/data/index.ts` nie sprawdza kształtu,
 * więc literówka w id dałaby w aplikacji pusty ekran zamiast błędu. Tu łapie ją test.
 * W produkcji to samo sprawdzałby walidator odpowiedzi katalogu i narzędzi Adama.
 */
import { driveContext, orders, partCategories, parts, repairs, serviceRules, symptoms, vehicle } from '@/data';
import { normalize } from '@/lib/text';

const URGENCY = ['ok', 'soon', 'stop'];
const TIERS = ['economy', 'recommended', 'premium'];
const IMAGES = ['agm', 'wiper', 'filter', 'disc'];
const isIsoDate = (s: string) => !Number.isNaN(new Date(s).getTime());

const unique = (ids: string[]) => expect(new Set(ids).size).toBe(ids.length);

describe('unikalne id', () => {
  test('objawy, naprawy, części, warianty, kategorie, zamówienia, serwis', () => {
    unique(symptoms.map((s) => s.id));
    unique(repairs.map((r) => r.id));
    unique(parts.map((p) => p.id));
    unique(parts.flatMap((p) => p.variants.map((v) => v.id)));
    unique(partCategories.map((c) => c.id));
    unique(orders.map((o) => o.id));
    unique(serviceRules.map((r) => r.id));
  });

  test.each(symptoms.map((s) => [s.id, s]))('przyczyny i odpowiedzi objawu %s są unikalne', (_, s) => {
    unique(s.causes.map((c) => c.id));
    if (s.followUp) unique(s.followUp.answers.map((a) => a.id));
  });
});

describe('odwołania między plikami', () => {
  const repairIds = new Set(repairs.map((r) => r.id));
  const categoryIds = new Set(partCategories.map((c) => c.id));

  test('repairId objawów i serwisu wskazuje istniejącą naprawę', () => {
    [...symptoms, ...serviceRules].forEach((x) => {
      if (x.repairId) expect(repairIds).toContain(x.repairId);
    });
  });

  test('naprawa z kategorią części ma w katalogu część z tej kategorii (snap „Jeśli trzeba wymienić”)', () => {
    repairs
      .filter((r) => r.partCategory !== 'none')
      .forEach((r) => {
        expect(categoryIds).toContain(r.partCategory);
        expect(parts.some((p) => p.category === r.partCategory)).toBe(true);
      });
  });

  test('każda część należy do istniejącej kategorii', () => {
    parts.forEach((p) => expect(categoryIds).toContain(p.category));
  });

  test('„Kup ponownie”: zamówienia wskazują istniejące części', () => {
    orders.forEach((o) => expect(parts.map((p) => p.id)).toContain(o.partId));
  });

  test('odpowiedzi rozkładają prawdopodobieństwo dokładnie na przyczyny objawu', () => {
    symptoms.forEach((s) => {
      const causeIds = s.causes.map((c) => c.id).sort();
      s.followUp?.answers.forEach((a) => expect(Object.keys(a.probabilities).sort()).toEqual(causeIds));
    });
  });
});

describe('kształt objawów', () => {
  test.each(symptoms.map((s) => [s.id, s]))('%s', (_, s) => {
    expect(URGENCY).toContain(s.urgency);
    expect(s.causes.length).toBeGreaterThanOrEqual(2);
    expect(s.causes.reduce((sum, c) => sum + c.probability, 0)).toBe(100);
    s.causes.forEach((c) => expect(c.probability).toBeGreaterThan(0));
    s.months.forEach((m) => expect(m >= 1 && m <= 12).toBe(true));
    // Słowa kluczowe muszą być już znormalizowane, inaczej dopasowanie po cichu ich nie znajdzie.
    s.keywords.forEach((k) => expect(normalize(k)).toBe(k));
    s.followUp?.answers.forEach((a) => {
      if (a.urgency) expect(URGENCY).toContain(a.urgency);
      Object.values(a.probabilities).forEach((p) => expect(p).toBeGreaterThanOrEqual(0));
    });
    const canStop = s.urgency === 'stop' || s.followUp?.answers.some((a) => a.urgency === 'stop');
    if (canStop) expect(s.stopMessage?.title).toBeTruthy();
  });

  test('co najmniej jeden objaw „częsty” w miesiącu demo (chipy nie są puste)', () => {
    const month = new Date(driveContext.today).getMonth() + 1;
    expect(symptoms.some((s) => s.months.includes(month))).toBe(true);
  });
});

describe('kształt części i napraw', () => {
  test.each(parts.map((p) => [p.id, p]))('część %s', (_, p) => {
    expect(p.variants.length).toBeGreaterThan(0);
    expect(p.variants.some((v) => v.tier === 'recommended')).toBe(true);
    p.variants.forEach((v) => {
      expect(TIERS).toContain(v.tier);
      expect(v.pricePln).toBeGreaterThan(0);
      expect(v.oe).toMatch(/^\d{5}-\d{5}$/);
      expect(v.name.trim()).not.toBe('');
      expect(v.delivery.trim()).not.toBe('');
    });
    [...p.keywords, ...(p.genericKeywords ?? [])].forEach((k) => expect(normalize(k)).toBe(k));
    if (p.image) expect(IMAGES).toContain(p.image);
  });

  test('zdjęcie AGM da się załadować tak jak w ReplaceStage (jedyny obraz części z pliku)', () => {
    expect(() => require('../assets/images/agm.jpg')).not.toThrow();
  });

  test.each(repairs.map((r) => [r.id, r]))('naprawa %s', (_, r) => {
    expect(r.diy.difficulty >= 1 && r.diy.difficulty <= 5).toBe(true);
    // „Zrób sam” widać tylko przy naprawie z częścią (ReplaceStage); diagnoza HV ma 0 min celowo.
    if (r.partCategory !== 'none') expect(r.diy.minutes).toBeGreaterThan(0);
    expect(r.labourHours).toBeGreaterThan(0);
    expect(r.tips.every((t) => t.trim().length > 0)).toBe(true);
  });
});

describe('auto, serwis i zamówienia', () => {
  test('auto: VIN 17 znaków bez I/O/Q, przebieg nie niższy niż z przeglądu', () => {
    expect(vehicle.vin).toMatch(/^[A-HJ-NPR-Z0-9]{17}$/);
    expect(vehicle.mileage.km).toBeGreaterThanOrEqual(vehicle.lastInspection.km);
    expect(isIsoDate(vehicle.firstRegistration)).toBe(true);
    expect(isIsoDate(vehicle.lastInspection.date)).toBe(true);
    expect(isIsoDate(driveContext.today)).toBe(true);
  });

  test.each(serviceRules.map((r) => [r.id, r]))('reguła serwisowa %s ma dane dla swojej podstawy', (_, r) => {
    if (r.basis === 'km') expect(r.lastDoneKm ?? r.intervalKm).toBeDefined();
    else expect(r.intervalYears ?? r.lifeYears).toBeDefined();
    if (r.lastDoneDate) expect(isIsoDate(r.lastDoneDate)).toBe(true);
    expect(r.costPln[0]).toBeLessThanOrEqual(r.costPln[1]);
    expect(r.assumption.trim()).not.toBe('');
  });

  test('zamówienia: poprawne daty i ceny', () => {
    orders.forEach((o) => {
      expect(isIsoDate(o.date)).toBe(true);
      expect(o.pricePln).toBeGreaterThan(0);
    });
  });
});
