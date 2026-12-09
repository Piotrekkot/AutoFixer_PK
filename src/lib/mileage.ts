/**
 * Korekta przebiegu (CONCEPT §4.5). Walidacja bez JSX: przebieg nie może być niższy
 * niż z ostatniego przeglądu, bo licznik nie cofa się.
 */
import { formatKm } from './format';

export type MileageResult = { ok: true; km: number } | { ok: false; message: string };

const MAX_KM = 1_500_000;

export function parseMileage(input: string, minKm: number): MileageResult {
  const digits = input.replace(/[\s .,]/g, '').replace(/km$/i, '');
  if (!/^\d+$/.test(digits)) return { ok: false, message: 'Wpisz przebieg cyframi, np. 172 000.' };
  const km = Number(digits);
  if (km < minKm) return { ok: false, message: `Przy ostatnim przeglądzie było ${formatKm(minKm)}. Podaj co najmniej tyle.` };
  if (km > MAX_KM) return { ok: false, message: 'To za dużo jak na licznik. Sprawdź liczbę.' };
  return { ok: true, km };
}
