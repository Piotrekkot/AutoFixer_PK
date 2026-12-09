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
};

export type AppAction =
  | { type: 'setMode'; mode: HomeMode }
  | { type: 'confirmMileage' }
  | { type: 'correctMileage'; km: number }
  | { type: 'answer'; symptomId: string; answerId: string }
  | { type: 'finishDiagnosis'; symptomId: string; at: string }
  | { type: 'diagnosisOutcome'; outcome: 'confirmed' | 'other' }
  | { type: 'setReplaced'; itemId: string; answer: ReplacedAnswer }
  | { type: 'addToCart' };

export const initialState = (mileageKm: number): AppState => ({
  mode: 'symptom',
  mileage: { km: mileageKm, status: 'unconfirmed' },
  answers: {},
  replaced: {},
  cartCount: 0,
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
    case 'finishDiagnosis':
      return {
        ...state,
        lastDiagnosis: { symptomId: action.symptomId, answerId: state.answers[action.symptomId], at: action.at },
      };
    case 'diagnosisOutcome':
      return state.lastDiagnosis ? { ...state, lastDiagnosis: { ...state.lastDiagnosis, outcome: action.outcome } } : state;
    case 'setReplaced':
      return { ...state, replaced: { ...state.replaced, [action.itemId]: action.answer } };
    case 'addToCart':
      return { ...state, cartCount: state.cartCount + 1 };
  }
}

export const AppStateContext = createContext<{ state: AppState; dispatch: Dispatch<AppAction> } | null>(null);

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState: brak AppStateProvider');
  return ctx;
}
