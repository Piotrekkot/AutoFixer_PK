import { StyleSheet, useWindowDimensions } from 'react-native';

import { layout } from '@/constants/theme';

/**
 * Duża czcionka systemowa (DESIGN: tekst do 200%). Powyżej progu wiersze przycisków i kafelków
 * układamy w kolumnie, bo obok siebie słowa łamałyby się w środku („Ekonomiczn-y”).
 */
export function useLargeText(): boolean {
  return useWindowDimensions().fontScale >= layout.largeTextScale;
}

/** `stack` na kontener wiersza, `item` na jego dzieci (zdejmuje `flex: 1`, które w kolumnie zgniata wysokość). */
export const largeTextStyles = StyleSheet.create({
  stack: { flexDirection: 'column' },
  item: { flex: 0 },
});
