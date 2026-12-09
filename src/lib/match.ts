/**
 * Symulowane rozumienie tekstu (D-022): lokalne słowa kluczowe, potoczne frazy i literówki.
 * W produkcji zastąpi to LLM z narzędziami, ale kontrakt wyniku zostaje ten sam.
 */
import { parts, symptoms } from '@/data';
import type { Part, Symptom } from '@/types/domain';

import { editDistance, normalize } from './text';

export type MatchResult =
  | { kind: 'symptom'; symptom: Symptom }
  | { kind: 'part'; part: Part }
  | { kind: 'none' };

/** Słowo pasuje dokładnie, jako przedłużenie („zgrzytem” → „zgrzyt”) albo z jedną literówką. */
function wordMatches(token: string, keyword: string): boolean {
  if (token === keyword) return true;
  if (keyword.length >= 5 && token.startsWith(keyword)) return true;
  return keyword.length >= 5 && token.length >= 5 && editDistance(token, keyword) <= 1;
}

/** Wynik frazy: liczba słów frazy × 2 (fraza mówi więcej niż pojedyncze słowo), 0 = brak. */
function phraseScore(tokens: string[], phrase: string): number {
  const words = normalize(phrase).split(' ');
  for (let start = 0; start + words.length <= tokens.length; start++) {
    if (words.every((w, i) => wordMatches(tokens[start + i], w))) {
      return words.length === 1 ? 1 : words.length * 2;
    }
  }
  return 0;
}

const score = (tokens: string[], keywords: string[]) =>
  keywords.reduce((sum, kw) => sum + phraseScore(tokens, kw), 0);

function best<T>(tokens: string[], items: T[], keywordsOf: (item: T) => string[]) {
  let top: { item: T; score: number } | undefined;
  for (const item of items) {
    const s = score(tokens, keywordsOf(item));
    if (s > 0 && (!top || s > top.score)) top = { item, score: s };
  }
  return top;
}

/** Słowa kluczowe części dla danego zapytania: ogólne tylko wtedy, gdy są całym zapytaniem. */
export const partKeywords = (part: Part, tokens: string[]) =>
  tokens.length === 1 ? [...part.keywords, ...(part.genericKeywords ?? [])] : part.keywords;

export function matchInput(text: string): MatchResult {
  const tokens = normalize(text).split(' ').filter(Boolean);
  if (tokens.length === 0) return { kind: 'none' };

  const symptom = best(tokens, symptoms, (s) => s.keywords);
  const part = best(tokens, parts, (p) => partKeywords(p, tokens));

  // Przy remisie wygrywa objaw: „piszczą hamulce” to opis problemu, nie zamówienie.
  if (symptom && (!part || symptom.score >= part.score)) return { kind: 'symptom', symptom: symptom.item };
  if (part) return { kind: 'part', part: part.item };
  return { kind: 'none' };
}
