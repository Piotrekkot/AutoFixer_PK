import { StyleSheet, View } from 'react-native';

import { AppText, type TextRef } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Illustration } from '@/components/ui/Icon';
import { certainty, colors, fontFamily, radius, space } from '@/constants/theme';
import { findSymptom } from '@/data';
import { useAccessibilityFocus } from '@/hooks/use-accessibility-focus';
import type { LastDiagnosis } from '@/lib/app-state';
import { diagnose, topCause } from '@/lib/diagnosis';
import { formatPercent, formatWhen, lowerFirst } from '@/lib/format';

type Props = {
  last: LastDiagnosis;
  today: string;
  /** Zmiana licznika przenosi fokus czytnika na kartę (po zamknięciu drawera). */
  focusRequest?: number;
  onReopen: () => void;
  onOutcome: (outcome: 'confirmed' | 'other') => void;
};

/**
 * Stan zależny od danych (CONCEPT §4.3, mock HomeAfter). „Okazało się, że…?” to korekta,
 * nie logowanie: jednorazowa etykieta trafności dla przyszłych ewaluacji (D-027).
 */
export function LastDiagnosisCard({ last, today, focusRequest, onReopen, onOutcome }: Props) {
  const focusRef = useAccessibilityFocus<TextRef>(focusRequest);
  const symptom = findSymptom(last.symptomId);
  if (!symptom) return null;
  const diagnosis = diagnose(symptom, last.answerId);
  const top = topCause(diagnosis);
  const stop = diagnosis.urgency === 'stop';
  const next = stop ? 'nie jedź, wezwij pomoc drogową albo warsztat.' : symptom.nextStep;

  return (
    <Card style={styles.card}>
      <View style={styles.head}>
        <Illustration name={stop ? 'denied' : 'flag'} size={44} />
        <View style={styles.headText}>
          <AppText ref={focusRef} variant="caption" tone="secondary" style={styles.num}>
            Ostatnia diagnoza · {formatWhen(last.at, today)}
          </AppText>
          <AppText variant="heading" accessibilityRole="header" style={styles.bold}>
            {diagnosis.title}
          </AppText>
        </View>
      </View>

      <View style={[certainty.guess.container, styles.guess]}>
        <AppText variant="caption" style={styles.num}>
          {stop ? 'Nie jedź · ' : 'Najpewniej '}
          {lowerFirst(top.label)} · ~{formatPercent(top.probability)}
        </AppText>
      </View>
      {next && (
        <AppText variant="caption" tone={stop ? 'stop' : 'secondary'}>
          Następny krok: {next}
        </AppText>
      )}

      <View style={styles.outcome} accessibilityLiveRegion="polite">
        {last.outcome ? (
          <AppText variant="bodySmall" tone="secondary">
            Dzięki, to pomaga Adamowi trafniej diagnozować.
          </AppText>
        ) : (
          <>
            <AppText variant="label">Okazało się, że to {lowerFirst(top.label)}?</AppText>
            <View style={styles.buttons}>
              <Button label="Tak" onPress={() => onOutcome('confirmed')} style={styles.flex} />
              <Button label="Coś innego" onPress={() => onOutcome('other')} style={styles.flex} />
            </View>
          </>
        )}
      </View>

      <Button variant="link" label="Wróć do diagnozy" icon="arrow-right" onPress={onReopen} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginTop: space[6], padding: space[4], gap: space[3] },
  head: { flexDirection: 'row', alignItems: 'flex-start', gap: space[3] },
  headText: { flex: 1 },
  bold: { fontFamily: fontFamily.extrabold },
  num: { fontVariant: ['tabular-nums'] },
  guess: { alignSelf: 'flex-start', borderRadius: radius.pill, paddingVertical: space[1], paddingHorizontal: space[3] },
  outcome: { paddingTop: space[3], borderTopWidth: 1, borderTopColor: colors.hairline, gap: space[2] },
  buttons: { flexDirection: 'row', gap: space[2] },
  flex: { flex: 1 },
});
