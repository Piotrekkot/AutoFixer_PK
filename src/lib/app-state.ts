/**
 * Stan aplikacji: czysty reducer (testowalny) + kontekst. Provider z JSX jest w
 * `src/components/AppStateProvider.tsx`, bo `src/lib` nie zawiera widoków.
 */
import { createContext, useContext, type Dispatch } from 'react';

import type { ReplacedAnswer } from '@/types/domain';

import type { HomeMode } from './storage';

export type LastDiagnosis = {
  symptomId: string;
  answerId?: string;
  at: string;
  /** „Okazało się, że…”: etykieta trafności (CONCEPT §4.3). */
  outcome?: 'confirmed' | 'other';
};

export type AppState = {
  mode: HomeMode;
  mileage: { km: number; status: 'unconfirmed' | 'confirmed' | 'corrected' };
  /** Odpowiedzi na pytania doprecyzowujące, per objaw („Wróć do diagnozy” je pamięta). */
  answers: Record<string, string>;
  lastDiagnosis?: LastDiagnosis;
  replaced: Record<string, ReplacedAnswer>;
  cartCount: number;
  /** Ostatnie wyszukiwanie części: pole na ekranie głównym pokazuje to samo co ekran wyników. */
  partsQuery: string;
};

export type AppAction =
  | { type: 'setMode'; mode: HomeMode }
  | { type: 'confirmMileage' }
  | { type: 'correctMileage'; km: number }
  | { type: 'answer'; symptomId: string; answerId: string }
  | { type: 'finishDiagnosis'; symptomId: string; at: string }
  | { type: 'diagnosisOutcome'; outcome: 'confirmed' | 'other' }
  | { type: 'setReplaced'; itemId: string; answer: ReplacedAnswer }
  | { type: 'addToCart' }
  | { type: 'setPartsQuery'; query: string };

export const initialState = (mileageKm: number): AppState => ({
  mode: 'symptom',
  mileage: { km: mileageKm, status: 'unconfirmed' },
  answers: {},
  replaced: {},
  cartCount: 0,
  partsQuery: '',
});

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'setMode':
      return { ...state, mode: action.mode };
    case 'confirmMileage':
      return { ...state, mileage: { ...state.mileage, status: 'confirmed' } };
    case 'correctMileage':
      return { ...state, mileage: { km: action.km, status: 'corrected' } };
    case 'answer':
      return { ...state, answers: { ...state.answers, [action.symptomId]: action.answerId } };
    case 'finishDiagnosis': {
      const answerId = state.answers[action.symptomId];
      const prev = state.lastDiagnosis;
      // „Wróć do diagnozy” bez zmian nie kasuje odpowiedzi „Okazało się, że…” (nie pytamy drugi raz).
      const same = prev?.symptomId === action.symptomId && prev.answerId === answerId;
      return {
        ...state,
        lastDiagnosis: { symptomId: action.symptomId, answerId, at: action.at, outcome: same ? prev.outcome : undefined },
      };
    }
    case 'diagnosisOutcome':
      return state.lastDiagnosis ? { ...state, lastDiagnosis: { ...state.lastDiagnosis, outcome: action.outcome } } : state;
    case 'setReplaced':
      return { ...state, replaced: { ...state.replaced, [action.itemId]: action.answer } };
    case 'addToCart':
      return { ...state, cartCount: state.cartCount + 1 };
    case 'setPartsQuery':
      return { ...state, partsQuery: action.query };
  }
}

export const AppStateContext = createContext<{ state: AppState; dispatch: Dispatch<AppAction> } | null>(null);

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState: brak AppStateProvider');
  return ctx;
}
