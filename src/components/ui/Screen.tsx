import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, layout, space } from '@/constants/theme';

/**
 * Ekran przewijany z obsługą edge-to-edge (Android 15+):
 * - klawiatura nie zmienia rozmiaru okna, więc `KeyboardAvoidingView` dodaje odstęp, a pole
 *   z fokusem zostaje widoczne;
 * - pod paskiem statusu stoi tło ekranu, żeby przewijana treść nie mieszała się z godziną.
 */
export function Screen({ children, bottomSpace = space[12] }: { children: ReactNode; bottomSpace?: number }) {
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView style={styles.screen} behavior="padding">
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingTop: insets.top + space[2],
          paddingBottom: insets.bottom + bottomSpace,
          paddingHorizontal: layout.screenPadding,
        }}>
        {children}
      </ScrollView>
      <View style={[styles.statusScrim, { height: insets.top }]} pointerEvents="none" />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.ground },
  statusScrim: { position: 'absolute', top: 0, left: 0, right: 0, backgroundColor: colors.ground },
});
