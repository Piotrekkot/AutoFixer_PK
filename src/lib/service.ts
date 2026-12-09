/**
 * „Warto sprawdzić”: stan pozycji serwisowych wnioskowany z danych auta (D-018).
 * Użytkownik nic nie wpisuje, tylko koryguje: przebieg i „Wymieniałeś go już?”.
 */
import type { ServiceStatus } from '@/types/diagnosis';
import type { ReplacedAnswer, ServiceRule, Vehicle } from '@/types/domain';

import { formatKm, formatPlnRange, pluralPl } from './format';

const YEAR_MS = 365.25 * 24 * 3600 * 1000;
const HORIZON_MONTHS = 3;

const yearsBetween = (fromIso: string, toIso: string) =>
  (new Date(toIso).getTime() - new Date(fromIso).getTime()) / YEAR_MS;

const round100 = (km: number) => Math.round(km / 100) * 100;

type Input = {
  vehicle: Vehicle;
  mileageKm: number;
  today: string;
  replaced?: Record<string, ReplacedAnswer>;
};

export function serviceStatus(rule: ServiceRule, { vehicle, mileageKm, today, replaced = {} }: Input): ServiceStatus {
  const recent = replaced[rule.id] === 'recent';
  const cost = formatPlnRange(rule.costPln);
  const base = { id: rule.id, title: rule.title, costPln: rule.costPln };

  if (rule.basis === 'km') {
    const interval = rule.intervalKm ?? 15000;
    const last = recent ? mileageKm - vehicle.kmPerYear : (rule.lastDoneKm ?? 0);
    const remaining = last + interval - mileageKm;
    const soon = remaining <= (vehicle.kmPerYear * HORIZON_MONTHS) / 12;
    // Po zaokrągleniu do 100 km różnica 0 dałaby „za ~0 km” albo „po terminie o ~-0 km”.
    const rounded = round100(Math.abs(remaining));
    const due =
      rounded === 0
        ? 'termin wymiany teraz'
        : remaining > 0
          ? `za ${formatKm(rounded, true)}`
          : `po terminie o ${formatKm(rounded, true)}`;
    const detail = recent
      ? 'Wymieniony niedawno (Twoja korekta)'
      : soon
        ? `${rule.soonNote ?? due} · ${cost}`
        : (rule.okNote ?? due);
    return { ...base, urgency: soon ? 'soon' : 'ok', detail, wear: (mileageKm - last) / interval, dueSoon: soon };
  }

  // Wiek: brak daty = założenie „oryginał” od pierwszej rejestracji.
  const lastDate = recent ? new Date(new Date(today).getTime() - YEAR_MS).toISOString() : (rule.lastDoneDate ?? vehicle.firstRegistration);
  const age = yearsBetween(lastDate, today);
  const limit = rule.lifeYears?.[0] ?? rule.intervalYears ?? 5;
  const soon = age + HORIZON_MONTHS / 12 >= limit;
  const detail = recent
    ? 'Wymieniony niedawno (Twoja korekta)'
    : soon
      ? `${rule.soonNote ?? `${Math.floor(age)} lat od wymiany`} · ${cost}`
      : (rule.okNote ?? `${Math.floor(age)} lat od wymiany`);
  return {
    ...base,
    urgency: soon ? 'soon' : 'ok',
    detail,
    wear: age / limit,
    ageYears: age,
    dueSoon: soon,
  };
}

/**
 * Ramka „Skąd to wiemy” w trybie serwisowym. Po korekcie „< 2 lata” pokazuje, od czego teraz liczymy,
 * zamiast pierwotnego założenia z danych (które przestało obowiązywać).
 */
export function serviceAssumption(rule: ServiceRule, replaced?: ReplacedAnswer): { title: string; text: string } {
  if (replaced === 'recent') {
    const from = rule.basis === 'km' ? 'od przebiegu sprzed ok. roku' : 'od wymiany ok. rok temu';
    return { title: 'Skąd to wiemy (Twoja korekta)', text: `Wymieniony niecałe 2 lata temu, więc liczymy ${from}.` };
  }
  return { title: 'Skąd to wiemy (założenie)', text: rule.assumption };
}

/** Pozycje posortowane: najpierw „Wkrótce”, potem wg zużycia. Kolejność zależy od przebiegu. */
export function serviceItems(rules: ServiceRule[], input: Input): ServiceStatus[] {
  return rules
    .map((r) => serviceStatus(r, input))
    .sort((a, b) => Number(b.dueSoon) - Number(a.dueSoon) || b.wear - a.wear);
}

/** Nagłówek „Najbliższe 3 mies.: przegląd (obowiązkowy) · ~450–700 zł”. */
export function serviceSummary(items: ServiceStatus[], vehicle: Vehicle, today: string): string {
  const parts: string[] = [];
  const nextInspection = new Date(vehicle.lastInspection.date);
  nextInspection.setFullYear(nextInspection.getFullYear() + 1);
  if (yearsBetween(today, nextInspection.toISOString()) * 12 <= HORIZON_MONTHS) parts.push('przegląd (obowiązkowy)');

  const due = items.filter((i) => i.dueSoon);
  // Pozycje za 0 zł (zrób sam) nie dokładają kwoty, żeby nie pokazywać „~0 zł” obok przeglądu.
  if (due.some((i) => i.costPln[1] > 0)) {
    const min = due.reduce((s, i) => s + i.costPln[0], 0);
    const max = due.reduce((s, i) => s + i.costPln[1], 0);
    parts.push(formatPlnRange([min, max]));
  }
  return `Najbliższe 3 mies.: ${parts.length > 0 ? parts.join(' · ') : 'nic pilnego'}`;
}

/** Dane wykresu „Zużycie” w trybie serwisowym (mock Korekta): pasek „przypuszczenia” + kreski normy. */
export type WearChart = {
  label: string;
  valueText: string;
  /** Wartość i kreski w tej samej skali, `max` = pełna szerokość toru. */
  value: number;
  ticks: number[];
  max: number;
  caption: string;
  accessibilityLabel: string;
};

const yearsText = (n: number) => `${n} ${pluralPl(n, 'rok', 'lata', 'lat')}`;

export function wearChart(rule: ServiceRule, status: ServiceStatus): WearChart {
  if (rule.basis === 'age' && status.ageYears !== undefined) {
    const age = Math.round(status.ageYears);
    const ticks = rule.lifeYears ?? [rule.intervalYears ?? 5];
    const norm = ticks.length === 2 ? `${ticks[0]}–${yearsText(ticks[1])}` : yearsText(ticks[0]);
    return {
      label: 'Wiek',
      valueText: `~${yearsText(age)}`,
      value: status.ageYears,
      ticks,
      max: Math.max(status.ageYears, ticks[ticks.length - 1] * 1.25),
      caption: `${ticks.length === 2 ? 'Kreski: typowa żywotność' : 'Kreska: zalecana wymiana co'} ${norm}.${rule.coldSensitive ? ' Mróz skraca ją dodatkowo.' : ''}`,
      accessibilityLabel: `Wiek około ${yearsText(age)}, ${ticks.length === 2 ? 'typowa żywotność' : 'wymiana co'} ${norm}`,
    };
  }
  const pct = Math.round(status.wear * 100);
  return {
    label: 'Od ostatniej wymiany',
    valueText: `${pct}% interwału`,
    value: pct,
    ticks: [100],
    max: Math.max(pct, 125),
    caption: `Kreska: wymiana co ${formatKm(rule.intervalKm ?? 15000)}.`,
    accessibilityLabel: `Zużyte ${pct} procent interwału wymiany co ${formatKm(rule.intervalKm ?? 15000)}`,
  };
}
