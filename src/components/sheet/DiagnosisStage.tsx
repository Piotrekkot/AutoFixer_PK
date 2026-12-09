import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { ChoiceButton } from '@/components/ui/ChoiceButton';
import { certainty, colors, motion, radius, space } from '@/constants/theme';
import { largeTextStyles, useLargeText } from '@/hooks/use-large-text';
import type { Diagnosis } from '@/types/diagnosis';

import { AiBadge, CheckFirstRow, sectionStyles, StopBanner } from './Blocks';
import { CauseChart } from './CauseChart';

type Props = {
  diagnosis: Diagnosis;
  onAnswer: (answerId: string) => void;
};

/** Snap 1 (mock Drawer): przypuszczenie, przyczyny z %, jedno pytanie, tani krok. */
export function DiagnosisStage({ diagnosis, onAnswer }: Props) {
  const [analyzing, setAnalyzing] = useState(true);
  const large = useLargeText();
  useEffect(() => {
    const t = setTimeout(() => setAnalyzing(false), motion.analyze);
    return () => clearTimeout(t);
  }, []);

  const stop = diagnosis.urgency === 'stop';
  const q = diagnosis.question;

  return (
    <View>
      <AiBadge />
      {stop && diagnosis.stopMessage && <StopBanner {...diagnosis.stopMessage} />}

      <AppText variant="heading" accessibilityRole="header" style={sectionStyles.heading}>
        Możliwe przyczyny
      </AppText>
      <View accessibilityLiveRegion="polite">
        {analyzing ? (
          <View style={styles.skeleton} accessible accessibilityLabel="Adam analizuje objaw">
            <AppText variant="caption" tone="secondary">
              Adam analizuje objaw…
            </AppText>
            {diagnosis.causes.map((c) => (
              <View key={c.id} style={styles.ghost} />
            ))}
          </View>
        ) : (
          <CauseChart causes={diagnosis.causes} />
        )}
      </View>

      {q && (
        <View style={styles.question}>
          <AppText variant="label">{q.text}</AppText>
          <View
            style={[styles.answers, large && largeTextStyles.stack]}
            accessibilityRole="radiogroup"
            accessibilityLabel={q.text}>
            {q.answers.map((a) => (
              <ChoiceButton
                key={a.id}
                label={a.label}
                selected={diagnosis.answerId === a.id}
                onPress={() => diagnosis.answerId !== a.id && onAnswer(a.id)}
                style={large && largeTextStyles.item}
              />
            ))}
          </View>
        </View>
      )}

      {!stop && diagnosis.checkFirst && <CheckFirstRow check={diagnosis.checkFirst} />}
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: { marginTop: space[3], gap: space[4] },
  ghost: {
    height: 14,
    borderRadius: radius.bar,
    backgroundColor: certainty.guess.track,
  },
  question: {
    marginTop: space[6],
    padding: space[3],
    gap: space[3],
    borderRadius: radius.card,
    backgroundColor: colors.ground,
  },
  answers: { flexDirection: 'row', gap: space[2] },
});
