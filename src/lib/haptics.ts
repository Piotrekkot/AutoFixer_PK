/**
 * Haptyka semantyczna (CONCEPT §11, `theme.haptics`). Zawsze w parze ze zmianą wizualną.
 * Android: `performAndroidHapticsAsync` (systemowe wzorce `View.performHapticFeedback`,
 * respektują ustawienia telefonu, bez uprawnienia VIBRATE). iOS: standardowe generatory.
 */
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

import { haptics, type HapticKind } from '@/constants/theme';

const android: Record<HapticKind, Haptics.AndroidHaptics> = {
  light: Haptics.AndroidHaptics.Context_Click,
  selection: Haptics.AndroidHaptics.Clock_Tick,
  success: Haptics.AndroidHaptics.Confirm,
  warning: Haptics.AndroidHaptics.Reject,
};

function play(kind: HapticKind): Promise<void> {
  if (Platform.OS === 'android') return Haptics.performAndroidHapticsAsync(android[kind]);
  switch (kind) {
    case 'light':
      return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    case 'selection':
      return Haptics.selectionAsync();
    case 'success':
      return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    case 'warning':
      return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  }
}

/** Wywołanie po nazwie zdarzenia: `haptic('addToCart')`. Błąd haptyki nigdy nie psuje UI. */
export function haptic(event: keyof typeof haptics): void {
  if (Platform.OS === 'web') return;
  play(haptics[event]).catch(() => {});
}
