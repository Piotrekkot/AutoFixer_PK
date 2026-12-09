/**
 * Diagnoza z danych objawu: deterministyczna, bez losowości (D-021).
 * Pilność decydują dane (D-019): odpowiedź może ją tylko podnieść.
 */
import type { Diagnosis, DiagnosisCause } from '@/types/diagnosis';
import type { Cause, FollowUpAnswer, Symptom, Urgency } from '@/types/domain';

const RANK: Record<Urgency, number> = { ok: 0, soon: 1, stop: 2 };

export const maxUrgency = (a: Urgency, b: Urgency): Urgency => (RANK[b] > RANK[a] ? b : a);

/**
 * Normalizuje prawdopodobieństwa do sumy 100 (metoda największej reszty, żeby
 * zaokrąglenia nie dawały 99 albo 101).
 */
export function normalizeTo100(values: number[]): number[] {
  const total = values.reduce((s, v) => s + Math.max(0, v), 0);
  if (total === 0) return values.map(() => 0);
  const raw = values.map((v) => (Math.max(0, v) / total) * 100);
  const floored = raw.map(Math.floor);
  let rest = 100 - floored.reduce((s, v) => s + v, 0);
  const order = raw.map((v, i) => ({ i, frac: v - Math.floor(v) })).sort((a, b) => b.frac - a.frac);
  for (const { i } of order) {
    if (rest <= 0) break;
    floored[i] += 1;
    rest -= 1;
  }
  return floored;
}

/** Nowe prawdopodobieństwa po odpowiedzi. Kolejność przyczyn zostaje (słupki „przeliczają się” w miejscu). */
export function applyFollowUp(causes: Cause[], answer: FollowUpAnswer | undefined): DiagnosisCause[] {
  const values = causes.map((c) => (answer ? (answer.probabilities[c.id] ?? 0) : c.probability));
  const normalized = normalizeTo100(values);
  return causes.map((c, i) => ({ id: c.id, label: c.label, why: c.why, probability: normalized[i] }));
}

export function diagnose(symptom: Symptom, answerId?: string): Diagnosis {
  const answer = symptom.followUp?.answers.find((a) => a.id === answerId);
  const urgency = answer?.urgency ? maxUrgency(symptom.urgency, answer.urgency) : symptom.urgency;
  return {
    symptomId: symptom.id,
    title: symptom.label,
    urgency,
    causes: applyFollowUp(symptom.causes, answer),
    answerId: answer?.id,
    question: symptom.followUp && {
      text: symptom.followUp.question,
      answers: symptom.followUp.answers.map(({ id, label }) => ({ id, label })),
    },
    checkFirst: symptom.checkFirst,
    repairId: symptom.repairId,
    stopMessage: urgency === 'stop' ? symptom.stopMessage : undefined,
    showCart: urgency !== 'stop',
  };
}

/** Najbardziej prawdopodobna przyczyna (do „Ostatniej diagnozy” i nagłówka snapu 2). */
export const topCause = (d: Diagnosis) =>
  d.causes.reduce((top, c) => (c.probability > top.probability ? c : top), d.causes[0]);
