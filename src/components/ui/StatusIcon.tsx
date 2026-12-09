import { StyleSheet, View } from 'react-native';

import { colors, radius } from '@/constants/theme';
import type { Urgency } from '@/types/domain';

import { Icon, type IconName } from './Icon';

export const STATUS_LABEL: Record<Urgency, string> = { ok: 'OK', soon: 'Wkrótce', stop: 'Nie jedź' };

const ICON: Record<Urgency, IconName> = { ok: 'status-ok', soon: 'status-soon', stop: 'status-stop' };

/**
 * Status = kolor + ikona + tekst (WCAG 1.4.1). Kółko przerywane: stan wywnioskowany
 * z danych, czyli „przypuszczenie” (D-023), a nie pomiar.
 */
export function StatusIcon({ urgency }: { urgency: Urgency }) {
  const fg = colors.status[urgency].fg;
  return (
    <View style={[styles.circle, { borderColor: fg }]}>
      <Icon name={ICON[urgency]} size={16} color={fg} />
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
