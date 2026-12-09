import { useEffect, useReducer, useRef, type ReactNode } from 'react';

import { vehicle } from '@/data';
import { appReducer, AppStateContext, initialState } from '@/lib/app-state';
import { loadMode, saveMode } from '@/lib/storage';

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, vehicle.mileage.km, initialState);
  const loaded = useRef(false);

  // Ostatni tryb z pamięci (D-031). Do czasu odczytu: domyślny „Coś się dzieje”.
  useEffect(() => {
    loadMode().then((mode) => {
      loaded.current = true;
      dispatch({ type: 'setMode', mode });
    });
  }, []);

  // Zapis dopiero po odczycie, żeby domyślny tryb nie nadpisał zapamiętanego.
  useEffect(() => {
    if (loaded.current) saveMode(state.mode);
  }, [state.mode]);

  return <AppStateContext value={{ state, dispatch }}>{children}</AppStateContext>;
}
