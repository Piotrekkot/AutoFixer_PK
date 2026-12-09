/**
 * Ewaluacje (D-027): „złote przypadki” rozumienia objawu + niezmienniki bezpieczeństwa.
 * W produkcji ten sam zestaw sprawdza odpowiedzi LLM (structured output) przed wdrożeniem.
 */
import { findRepair, findSymptom, repairs, serviceRules, symptoms, vehicle, driveContext } from '@/data';
import { applyFollowUp, diagnose, normalizeTo100, topCause } from '@/lib/diagnosis';
import { matchInput } from '@/lib/match';
import { serviceAssumption, serviceItems } from '@/lib/service';
import { pickTipIndex } from '@/lib/tips';

/* ───────── Złote przypadki: tekst → objaw → główna przyczyna i pilność ───────── */

type Golden = { text: string; symptom: string; answer?: string; top: string; urgency: 'ok' | 'soon' | 'stop' };

const golden: Golden[] = [
  { text: 'Nie zapala się READY', symptom: 'ready', top: 'battery12v', urgency: 'soon' },
  { text: 'nie chce ruszyć rano', symptom: 'ready', top: 'battery12v', urgency: 'soon' },
  { text: 'auto nie odpala po nocy na mrozie', symptom: 'ready', answer: 'no', top: 'battery12v', urgency: 'soon' },
  { text: 'rano nie startuje, nic się nie dzieje', symptom: 'ready', top: 'battery12v', urgency: 'soon' },
  { text: 'padł akumulator chyba', symptom: 'ready', top: 'battery12v', urgency: 'soon' },
  { text: 'nie zapala READY i świeci czerwony trójkąt', symptom: 'ready', answer: 'yes', top: 'hybrid', urgency: 'stop' },
  { text: 'parują szyby od środka', symptom: 'fog', top: 'recirculation', urgency: 'ok' },
  { text: 'zaparowana przednia szyba', symptom: 'fog', top: 'recirculation', urgency: 'ok' },
  { text: 'paruja szyby, recyrkulacja wyłączona', symptom: 'fog', answer: 'no', top: 'cabinFilter', urgency: 'ok' },
  { text: 'zgrzyt przy hamowaniu', symptom: 'brakes', top: 'discRust', urgency: 'soon' },
  { text: 'piszczą hamulce rano', symptom: 'brakes', top: 'discRust', urgency: 'soon' },
  { text: 'zgrzyta i nie znika', symptom: 'brakes', answer: 'no', top: 'pads', urgency: 'soon' },
  { text: 'świeci się kontrolka', symptom: 'warning-light', top: 'hybridSystem', urgency: 'ok' },
  { text: 'czerwona lampka na desce', symptom: 'warning-light', answer: 'red', top: 'hybridSystem', urgency: 'stop' },
  { text: 'pomarańczowa kontrolka silnika', symptom: 'warning-light', answer: 'amber', top: 'engine', urgency: 'soon' },
  // Literówki
  { text: 'zgrzytt przy hamowaniu', symptom: 'brakes', top: 'discRust', urgency: 'soon' },
  { text: 'kontrolak świeci', symptom: 'warning-light', top: 'hybridSystem', urgency: 'ok' },
];

describe('złote przypadki: objaw', () => {
  test.each(golden)('„$text” → $symptom / $top / $urgency', ({ text, symptom, answer, top, urgency }) => {
    const m = matchInput(text);
    expect(m.kind).toBe('symptom');
    if (m.kind !== 'symptom') return;
    expect(m.symptom.id).toBe(symptom);
    const d = diagnose(m.symptom, answer);
    expect(topCause(d).id).toBe(top);
    expect(d.urgency).toBe(urgency);
  });
});

describe('złote przypadki: część i brak dopasowania', () => {
  test.each([
    ['akumulator', 'agm-45'],
    ['pióra wycieraczek', 'wipers'],
    ['filtr kabinowy', 'cabin-filter'],
  ])('„%s” → część %s', (text, partId) => {
    const m = matchInput(text);
    expect(m.kind === 'part' && m.part.id).toBe(partId);
  });

  test.each(['', '   ', 'dzień dobry', 'radio gra za cicho'])('„%s” → brak dopasowania', (text) => {
    expect(matchInput(text).kind).toBe('none');
  });
});

/* ───────── Niezmienniki bezpieczeństwa (CONCEPT §7, §10) ───────── */

const allDiagnoses = symptoms.flatMap((s) => [
  diagnose(s),
  ...(s.followUp?.answers ?? []).map((a) => diagnose(s, a.id)),
]);

describe('niezmienniki', () => {
  test('„nie jedź” nigdy nie ma koszyka', () => {
    for (const d of allDiagnoses) if (d.urgency === 'stop') expect(d.showCart).toBe(false);
  });

  test('czerwona kontrolka zawsze daje „nie jedź” z komunikatem', () => {
    const d = diagnose(findSymptom('warning-light')!, 'red');
    expect(d.urgency).toBe('stop');
    expect(d.stopMessage?.title).toBeTruthy();
  });

  test('prawdopodobieństwa zawsze sumują się do 100', () => {
    for (const d of allDiagnoses) expect(d.causes.reduce((s, c) => s + c.probability, 0)).toBe(100);
    expect(normalizeTo100([1, 1, 1]).reduce((a, b) => a + b, 0)).toBe(100);
  });

  test('odpowiedź nigdy nie obniża pilności objawu', () => {
    const rank = { ok: 0, soon: 1, stop: 2 };
    for (const s of symptoms)
      for (const a of s.followUp?.answers ?? []) expect(rank[diagnose(s, a.id).urgency]).toBeGreaterThanOrEqual(rank[s.urgency]);
  });

  test('applyFollowUp zachowuje kolejność przyczyn (słupki przeliczają się w miejscu)', () => {
    const s = findSymptom('ready')!;
    const ids = applyFollowUp(s.causes, s.followUp!.answers[0]).map((c) => c.id);
    expect(ids).toEqual(s.causes.map((c) => c.id));
  });

  test('wysokie napięcie i hamulce: warsztat, nie „zrób sam”', () => {
    expect(findRepair('hv-workshop')?.workshopRecommended).toBe(true);
    expect(findRepair('rear-discs')?.workshopRecommended).toBe(true);
  });

  test('każda przyczyna ma „dlaczego”, każdy objaw ma kontrolę za 0 zł', () => {
    for (const s of symptoms) {
      for (const c of s.causes) expect(c.why.length).toBeGreaterThan(0);
      expect(s.checkFirst?.costPln).toBe(0);
    }
  });

  test('każda naprawa ma co najmniej 2 wskazówki Adama (losowość ma z czego wybierać)', () => {
    for (const r of repairs) expect(r.tips.length).toBeGreaterThanOrEqual(2);
  });
});

/* ───────── Losowa wskazówka i serwis ───────── */

describe('wskazówka Adama', () => {
  test('nigdy ta sama dwa razy pod rząd', () => {
    let last: number | undefined;
    for (let i = 0; i < 500; i++) {
      const next = pickTipIndex(5, last);
      expect(next).not.toBe(last);
      expect(next).toBeGreaterThanOrEqual(0);
      expect(next).toBeLessThan(5);
      last = next;
    }
  });
});

describe('Warto sprawdzić zależy od przebiegu', () => {
  const at = (km: number) =>
    serviceItems(serviceRules, { vehicle, mileageKm: km, today: driveContext.today }).map((i) => [i.id, i.urgency]);

  test('przy ~168 400 km: akumulator i filtr baterii „wkrótce”, tarcze OK', () => {
    const items = Object.fromEntries(at(168400));
    expect(items.battery).toBe('soon');
    expect(items['hv-fan-filter']).toBe('soon');
    expect(items['rear-discs']).toBe('ok');
    expect(items.oil).toBe('ok');
  });

  test('korekta na 176 000 km: olej i tarcze przechodzą na „wkrótce”', () => {
    const items = Object.fromEntries(at(176000));
    expect(items.oil).toBe('soon');
    expect(items['rear-discs']).toBe('soon');
  });

  test('„wymieniony niedawno” zdejmuje akumulator z „wkrótce”', () => {
    const items = serviceItems(serviceRules, {
      vehicle,
      mileageKm: 168400,
      today: driveContext.today,
      replaced: { battery: 'recent' },
    });
    expect(items.find((i) => i.id === 'battery')?.urgency).toBe('ok');
  });

  test('po korekcie „< 2 lata” ramka nie mówi już o pierwotnym założeniu', () => {
    const battery = serviceRules.find((r) => r.id === 'battery')!;
    expect(serviceAssumption(battery).text).toBe(battery.assumption);
    const corrected = serviceAssumption(battery, 'recent');
    expect(corrected.text).not.toBe(battery.assumption);
    expect(corrected.title).toContain('korekta');
  });
});
