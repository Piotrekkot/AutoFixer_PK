import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { ChoiceButton } from '@/components/ui/ChoiceButton';
import { STATUS_LABEL, StatusIcon } from '@/components/ui/StatusIcon';
import { certainty, space } from '@/constants/theme';
import { largeTextStyles, useLargeText } from '@/hooks/use-large-text';
import { serviceAssumption, wearChart } from '@/lib/service';
import type { ServiceStatus } from '@/types/diagnosis';
import type { ReplacedAnswer, ServiceRule } from '@/types/domain';

import { CheckFirstRow, sectionStyles } from './Blocks';
import { GuessBar } from './GuessBar';

const REPLACED: { id: ReplacedAnswer; label: string }[] = [
  { id: 'recent', label: 'Tak, < 2 lata' },
  { id: 'older', label: 'Tak, dawniej' },
  { id: 'unknown', label: 'Nie wiem' },
];

type Props = {
  rule: ServiceRule;
  status: ServiceStatus;
  replaced?: ReplacedAnswer;
  onReplaced: (answer: ReplacedAnswer) => void;
};

/**
 * Tryb serwisowy (mock Korekta): ten sam drawer, ale zamiast przyczyn: założenie z danych,
 * korekta jednym tapnięciem i zużycie na tle normy. Korekta przelicza status na liście.
 */
export function ServiceStage({ rule, status, replaced, onReplaced }: Props) {
  const chart = wearChart(rule, status);
  const assumption = serviceAssumption(rule, replaced);
  const large = useLargeText();
  return (
    <View>
      <AppText variant="caption" tone="secondary">
        Serwis planowy · wyliczone z danych auta
      </AppText>

      <View style={[certainty.guess.container, styles.assumption]}>
        <AppText variant="captionStrong" tone="secondary">
          {assumption.title}
        </AppText>
        <AppText variant="bodySmall" accessibilityLiveRegion="polite">
          {assumption.text}
        </AppText>
        <AppText variant="label">Wymieniałeś go już?</AppText>
        <View
          style={[styles.answers, large && largeTextStyles.stack]}
          accessibilityRole="radiogroup"
          accessibilityLabel="Wymieniałeś go już?">
          {REPLACED.map((a) => (
            <ChoiceButton
              key={a.id}
              label={a.label}
              accessibilityLabel={a.id === 'recent' ? 'Tak, mniej niż 2 lata temu' : undefined}
              selected={replaced === a.id}
              onPress={() => replaced !== a.id && onReplaced(a.id)}
              style={large && largeTextStyles.item}
            />
          ))}
        </View>
      </View>

      <AppText variant="heading" accessibilityRole="header" style={sectionStyles.heading}>
        Zużycie
      </AppText>
      <View style={styles.chart} accessible accessibilityRole="image" accessibilityLabel={chart.accessibilityLabel}>
        <View style={styles.head}>
          <AppText variant="label" style={styles.flex}>
            {chart.label}
          </AppText>
          <AppText variant="number">{chart.valueText}</AppText>
        </View>
        <GuessBar percent={(chart.value / chart.max) * 100} ticks={chart.ticks.map((t) => (t / chart.max) * 100)} />
        <AppText variant="caption" tone="secondary">
          {chart.caption}
        </AppText>
      </View>

      <View
        style={styles.status}
        accessible
        accessibilityLiveRegion="polite"
        accessibilityLabel={`${STATUS_LABEL[status.urgency]}. ${status.detail}`}>
        <StatusIcon urgency={status.urgency} />
        <View style={styles.flex}>
          <AppText variant="captionStrong" tone={status.urgency}>
            {STATUS_LABEL[status.urgency]}
          </AppText>
          <AppText variant="caption" tone="secondary" style={styles.num}>
            {status.detail}
          </AppText>
        </View>
      </View>

      {rule.checkFirst && <CheckFirstRow check={rule.checkFirst} />}
    </View>
  );
}

const styles = StyleSheet.create({
  assumption: { marginTop: space[4], padding: space[3], gap: space[3] },
  answers: { flexDirection: 'row', gap: space[2] },
  chart: { marginTop: space[3], gap: space[2] },
  head: { flexDirection: 'row', alignItems: 'baseline', gap: space[2] },
  flex: { flex: 1 },
  num: { fontVariant: ['tabular-nums'] },
  status: {
    marginTop: space[4],
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
  },
});
