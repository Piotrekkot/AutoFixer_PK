import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, useReducedMotion } from 'react-native-reanimated';

import { AppText } from '@/components/ui/AppText';
import { motion, space } from '@/constants/theme';
import { formatPercent } from '@/lib/format';
import type { DiagnosisCause } from '@/types/diagnosis';

import { GuessBar } from './GuessBar';

/**
 * „Możliwe przyczyny”: wykres słupkowy na `View` (D-007). Kolejność przyczyn stała, więc po
 * odpowiedzi słupki przeliczają się w miejscu. Dla czytnika: jeden opis z liczbami (DESIGN A).
 */
export function CauseChart({ causes }: { causes: DiagnosisCause[] }) {
  const reduced = useReducedMotion();
  const label = `Możliwe przyczyny: ${causes.map((c) => `${c.label} ${formatPercent(c.probability)}, dlaczego: ${c.why}`).join('; ')}`;
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={label} style={styles.list}>
      {causes.map((c, i) => (
        <Animated.View
          key={c.id}
          entering={reduced ? undefined : FadeIn.delay(i * motion.stagger).duration(motion.duration.fade)}
          style={styles.row}>
          <View style={styles.head}>
            <AppText variant="label" style={styles.flex}>
              {c.label}
            </AppText>
            <AppText variant="number">{formatPercent(c.probability)}</AppText>
          </View>
          <GuessBar percent={c.probability} delay={i * motion.stagger} />
          <AppText variant="caption" tone="secondary">
            Dlaczego: {c.why}
          </AppText>
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { marginTop: space[3], gap: space[4] },
  row: { gap: space[1] },
  head: { flexDirection: 'row', alignItems: 'baseline', gap: space[2] },
  flex: { flex: 1 },
});
