import { useEffect, useRef } from 'react';
import { AccessibilityInfo, type HostInstance } from 'react-native';

/** Czytnik potrzebuje chwili, aż ekran pod drawerem znów będzie widoczny (`importantForAccessibility`). */
const FOCUS_DELAY_MS = 300;

/**
 * Przenosi fokus czytnika ekranu na element, gdy zmieni się `requestId` (np. po zamknięciu drawera).
 * `undefined` = brak prośby. Licznik zamiast flagi, żeby kolejne zamknięcia też przenosiły fokus.
 */
export function useAccessibilityFocus<T extends HostInstance>(requestId: number | undefined) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (requestId === undefined) return;
    const timer = setTimeout(() => {
      if (ref.current) AccessibilityInfo.sendAccessibilityEvent(ref.current, 'focus');
    }, FOCUS_DELAY_MS);
    return () => clearTimeout(timer);
  }, [requestId]);
  return ref;
}
