/** Formatowanie pl-PL: liczby zawsze z jednostką (DESIGN B). */
const int = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 0 });

/** Intl na Androidzie (Hermes) daje twardą spację; zostawiamy ją, bo nie łamie liczby w wierszu. */
export const formatNumber = (n: number) => int.format(n);
export const formatKm = (km: number, estimated = false) => `${estimated ? '~' : ''}${formatNumber(km)} km`;
export const formatPln = (pln: number) => `${formatNumber(pln)} zł`;
export const formatPlnRange = ([min, max]: [number, number]) =>
  max === 0 ? formatPln(0) : min === max ? `~${formatPln(min)}` : `~${formatNumber(min)}–${formatPln(max)}`;
export const formatPercent = (p: number) => `${p}%`;
export const formatTemperature = (c: number) => `${c < 0 ? '−' : ''}${Math.abs(c)}°C`;

/** „dziś, 7:42” dla tej samej daty, inaczej „9.12, 7:42”. */
export function formatWhen(iso: string, todayIso: string): string {
  const d = new Date(iso);
  const today = new Date(todayIso);
  const time = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
  const sameDay = d.toDateString() === today.toDateString();
  return sameDay ? `dziś, ${time}` : `${d.getDate()}.${d.getMonth() + 1}, ${time}`;
}

/** „10.2025” z daty zamówienia. */
export const formatMonthYear = (iso: string) => {
  const d = new Date(iso);
  return `${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
};

/** Wzór robocizny (D-026): „0,5 h × 150–250 zł/h ≈ 75–125 zł”. */
export function labourFormula(hours: number, [rateMin, rateMax]: [number, number]) {
  const h = hours.toLocaleString('pl-PL');
  return {
    formula: `${h} h × ${rateMin}–${rateMax} zł/h`,
    result: `≈ ${formatNumber(hours * rateMin)}–${formatPln(hours * rateMax)}`,
    range: [hours * rateMin, hours * rateMax] as [number, number],
  };
}

/** Polska liczba mnoga: 1 wynik, 2–4 wyniki, 5+ wyników (12–14 też „wyników”). */
export function pluralPl(n: number, one: string, few: string, many: string): string {
  if (n === 1) return one;
  const tens = n % 100;
  const units = n % 10;
  return units >= 2 && units <= 4 && (tens < 12 || tens > 14) ? few : many;
}

/** Pierwsza litera mała: „Akumulator 12 V” → „akumulator 12 V” w środku zdania. */
export const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
