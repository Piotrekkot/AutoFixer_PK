/**
 * Wyjście diagnozy: kontrakt, który w produkcji zwraca LLM jako structured output
 * (D-027). Prototyp wylicza go deterministycznie w `src/lib/diagnosis.ts`.
 *
 * Reguły kontraktu (sprawdzane w `evals/`):
 * - `causes` posortowane malejąco, suma `probability` = 100;
 * - `urgency` pochodzi z danych objawu i odpowiedzi, model nie może jej obniżyć;
 * - `showCart === false`, gdy `urgency === 'stop'` (CONCEPT §7).
 */
import type { CheckFirst, Urgency } from './domain';

export type DiagnosisCause = {
  id: string;
  label: string;
  probability: number;
  why: string;
};

export type Diagnosis = {
  symptomId: string;
  title: string;
  urgency: Urgency;
  causes: DiagnosisCause[];
  /** Id odpowiedzi na pytanie doprecyzowujące, jeśli padła. */
  answerId?: string;
  question?: { text: string; answers: { id: string; label: string }[] };
  checkFirst?: CheckFirst;
  repairId?: string;
  stopMessage?: { title: string; body: string };
  showCart: boolean;
};

/** Stan serwisowy pozycji z „Warto sprawdzić”, wyliczony z danych auta. */
export type ServiceStatus = {
  id: string;
  title: string;
  urgency: Urgency;
  /** Jedno „dlaczego / kwota” pod tytułem. */
  detail: string;
  /** Postęp zużycia 0…1+ (wiek / dolna granica żywotności albo km / interwał). */
  wear: number;
  ageYears?: number;
  costPln: [number, number];
  /** Czy pozycja wpada w horyzont 3 miesięcy. */
  dueSoon: boolean;
};
