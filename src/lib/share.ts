/**
 * „Pokaż mechanikowi” (CONCEPT §6): tekst do `Share`, zrozumiały bez aplikacji.
 * Objaw, odpowiedź, przypuszczenie z % (z dopiskiem, że to nie diagnoza), auto, VIN i nr OE.
 */
import type { Diagnosis } from '@/types/diagnosis';
import type { PartVariant, Vehicle } from '@/types/domain';

import { formatKm, formatPercent, formatPln } from './format';

type Input = {
  vehicle: Vehicle;
  mileageKm: number;
  /** Nagłówek: objaw albo pozycja serwisowa. */
  title: string;
  diagnosis?: Diagnosis;
  variant?: PartVariant;
};

export function mechanicMessage({ vehicle, mileageKm, title, diagnosis, variant }: Input): string {
  const lines = [
    `${vehicle.displayName} ${vehicle.engine}, ${vehicle.year} · VIN ${vehicle.vin} · ${formatKm(mileageKm, true)}`,
    `Objaw: ${title}`,
  ];
  if (diagnosis) {
    const answer = diagnosis.question?.answers.find((a) => a.id === diagnosis.answerId);
    if (diagnosis.question && answer) lines.push(`${diagnosis.question.text} ${answer.label}`);
    lines.push(
      `Przypuszczenie Adama (AI, niewiążące): ${diagnosis.causes.map((c) => `${c.label} ${formatPercent(c.probability)}`).join(', ')}`,
    );
  }
  if (variant)
    lines.push(`Część: ${variant.name}, nr OE ${variant.oe} (dopasowana po VIN), ${formatPln(variant.pricePln)}`);
  lines.push('Wysłane z Autofixer · Adam to asystent AI.');
  return lines.join('\n');
}
