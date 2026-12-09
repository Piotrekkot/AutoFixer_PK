/**
 * Trwałość tylko dla ostatniego trybu ekranu (D-031). Reszta stanu startuje czysto,
 * żeby demo zawsze zaczynało się tak samo.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

export type HomeMode = 'symptom' | 'parts';

const KEY = 'autofixer.homeMode';

export async function loadMode(): Promise<HomeMode> {
  try {
    const v = await AsyncStorage.getItem(KEY);
    return v === 'parts' ? 'parts' : 'symptom';
  } catch {
    return 'symptom';
  }
}

export function saveMode(mode: HomeMode): void {
  AsyncStorage.setItem(KEY, mode).catch(() => {});
}
