import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, FadeIn, FadeOut, LinearTransition } from 'react-native-reanimated';

import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { PressableScale } from '@/components/ui/PressableScale';
import { STATUS_LABEL, StatusIcon } from '@/components/ui/StatusIcon';
import { colors, layout, motion, space } from '@/constants/theme';
import type { ServiceStatus } from '@/types/diagnosis';

const VISIBLE = 3;

/** Zmiana kolejności po korekcie przebiegu: pozycje przesuwają się, nie przeskakują (CONCEPT §11). */
const reorder = LinearTransition.duration(motion.duration.bars).easing(Easing.bezier(...motion.easing));

type Props = {
  items: ServiceStatus[];
  summary: string;
  onOpen: (itemId: string) => void;
};

/** „Warto sprawdzić” (CONCEPT §4.4): spokojna, drugorzędna lista wyliczona z danych auta. */
export function ServiceSection({ items, summary, onOpen }: Props) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, VISIBLE);

  return (
    <View>
      <AppText variant="title" accessibilityRole="header" style={styles.title}>
        Warto sprawdzić
      </AppText>
      <AppText variant="caption" tone="secondary" style={styles.summary}>
        {summary}. Wyliczone z zamówień i przeglądu. Coś się nie zgadza? Stuknij pozycję.
      </AppText>
      <Card style={styles.list}>
        {visible.map((item, i) => (
          <Animated.View key={item.id} layout={reorder} entering={FadeIn.duration(motion.duration.fade)} exiting={FadeOut.duration(motion.duration.fade)}>
            <PressableScale
              onPress={() => onOpen(item.id)}
              accessibilityRole="button"
              accessibilityLabel={`${item.title}. ${STATUS_LABEL[item.urgency]}. ${item.detail}`}
              accessibilityHint="Otwiera szczegóły i korektę"
              style={[styles.row, i > 0 && styles.rule]}>
              <StatusIcon urgency={item.urgency} />
              <View style={styles.text}>
                <AppText variant="label">{item.title}</AppText>
                <AppText variant="caption" tone="secondary" style={styles.num}>
                  {item.detail}
                </AppText>
              </View>
              <AppText variant="captionStrong" tone={item.urgency}>
                {STATUS_LABEL[item.urgency]}
              </AppText>
              <Icon name="chevron-right" size={18} color={colors.textSecondary} />
            </PressableScale>
          </Animated.View>
        ))}
      </Card>
      {items.length > VISIBLE && (
        <Button
          variant="quiet"
          label={expanded ? 'Pokaż mniej' : `Pokaż wszystkie (${items.length})`}
          onPress={() => setExpanded((e) => !e)}
          accessibilityState={{ expanded }}
          style={styles.more}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: space[12] },
  summary: { marginTop: space[2], fontVariant: ['tabular-nums'] },
  list: { marginTop: space[3], paddingVertical: space[1] },
  row: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
    paddingVertical: space[2],
    paddingLeft: space[4],
    paddingRight: space[3],
  },
  rule: { borderTopWidth: 1, borderTopColor: colors.hairline },
  text: { flex: 1, minWidth: 0 },
  num: { fontVariant: ['tabular-nums'] },
  more: { marginTop: space[1], minHeight: layout.minTouch },
});
