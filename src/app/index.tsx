/**
 * TYMCZASOWY podgląd tokenów z `theme.ts` (plan 02, weryfikacja na emulatorze).
 * Zostanie zastąpiony ekranem głównym w Etapie 2.
 */
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { certainty, colors, layout, radius, shadow, space, type } from '@/constants/theme';

const statuses = [
  { kind: 'ok', label: 'W porządku' },
  { kind: 'soon', label: 'Wkrótce' },
  { kind: 'stop', label: 'Nie jedź' },
] as const;

export default function TokenPreview() {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + space[6], paddingBottom: insets.bottom + space[8] }]}>
      <Text style={[type.display, styles.text]} maxFontSizeMultiplier={1.3}>
        Co się dzieje{'\n'}z autem?
      </Text>
      <Text style={[type.bodySmall, styles.secondary]}>
        Host Grotesk 400 / 600 / 800 · podgląd tokenów
      </Text>

      <View style={[styles.card, shadow.card]}>
        <Text style={[type.title, styles.text]}>Możliwe przyczyny</Text>
        <View style={styles.row}>
          <Text style={[type.label, styles.text]}>Akumulator 12 V</Text>
          <Text style={[type.number, styles.text]}>85%</Text>
        </View>
        <View style={styles.track}>
          <View style={[certainty.guess.bar, styles.barFill]} />
        </View>
        <Text style={[type.caption, styles.secondary]}>Dlaczego: oryginał z 2015 · −8°C · krótkie trasy</Text>
      </View>

      <View style={[certainty.certain.container, styles.certainBox]}>
        <View style={[certainty.certain.badge, styles.badge]}>
          <Text style={[type.captionStrong, styles.inverse]}>✓ Pasuje do Twojego auta</Text>
        </View>
        <Text style={[type.heading, styles.text]}>Akumulator AGM 45 Ah</Text>
      </View>

      <View style={[certainty.guess.container, styles.guessBox]}>
        <Text style={[type.label, styles.text]}>Przebieg ~168 400 km. Zgadza się?</Text>
      </View>

      <View style={styles.row}>
        {statuses.map((s) => (
          <View key={s.kind} style={[styles.status, { backgroundColor: colors.status[s.kind].bg }]}>
            <Text style={[type.captionStrong, { color: colors.status[s.kind].fg }]}>{s.label}</Text>
          </View>
        ))}
      </View>

      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [styles.primary, { backgroundColor: pressed ? colors.actionPressed : colors.action }]}>
        <Text style={[type.label, styles.inverse]}>Sprawdź objaw</Text>
      </Pressable>
      <Pressable accessibilityRole="button" style={styles.secondaryButton}>
        <Text style={[type.label, styles.text]}>Pokaż mechanikowi</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.ground },
  content: { paddingHorizontal: layout.screenPadding, gap: space[4] },
  text: { color: colors.text },
  secondary: { color: colors.textSecondary },
  inverse: { color: colors.textInverse },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: space[2] },
  card: { backgroundColor: colors.surface, borderRadius: radius.card, padding: space[4], gap: space[2] },
  track: { height: 14, borderRadius: radius.bar, backgroundColor: certainty.guess.track },
  barFill: { width: '85%', height: '100%' },
  certainBox: { backgroundColor: colors.surface, padding: space[4], gap: space[2] },
  badge: { alignSelf: 'flex-start', paddingHorizontal: space[3], paddingVertical: space[1] },
  guessBox: { padding: space[4] },
  status: { flex: 1, alignItems: 'center', paddingVertical: space[2], borderRadius: radius.control },
  primary: { height: layout.buttonHeight, borderRadius: radius.control, alignItems: 'center', justifyContent: 'center' },
  secondaryButton: {
    height: layout.buttonHeight,
    borderRadius: radius.control,
    borderWidth: 1.5,
    borderColor: colors.text,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
