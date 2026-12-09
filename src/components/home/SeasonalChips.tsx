import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Chip } from '@/components/ui/Chip';
import { space } from '@/constants/theme';
import { formatTemperature } from '@/lib/format';
import type { DriveContext, Symptom } from '@/types/domain';

type Props = {
  symptoms: Symptom[];
  context: DriveContext;
  /** Objaw z „Ostatniej diagnozy” znika z chipów (jest wyżej w karcie). */
  excludeId?: string;
  onSelect: (symptomId: string) => void;
};

/** Chipy sezonowe (CONCEPT §4.2): objawy częste w tym miesiącu, pierwszy wyróżniony. */
export function SeasonalChips({ symptoms, context, excludeId, onSelect }: Props) {
  const month = new Date(context.today).getMonth() + 1;
  const seasonal = symptoms.filter((s) => s.months.includes(month) && s.id !== excludeId);
  return (
    <View>
      <AppText variant="captionStrong" tone="secondary" style={styles.label}>
        Częste w {context.monthLabel} · {formatTemperature(context.temperatureC)}
      </AppText>
      <View style={styles.chips}>
        {seasonal.map((s, i) => (
          <Chip
            key={s.id}
            label={s.label}
            icon={i === 0 && !excludeId ? 'frost' : undefined}
            highlighted={i === 0 && !excludeId}
            onPress={() => onSelect(s.id)}
            accessibilityHint="Otwiera diagnozę"
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { marginTop: space[6] },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2], marginTop: space[3] },
});
