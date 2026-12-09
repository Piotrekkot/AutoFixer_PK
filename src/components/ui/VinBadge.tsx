import { StyleSheet, View } from 'react-native';

import { certainty, space } from '@/constants/theme';

import { AppText } from './AppText';
import { Icon } from './Icon';

/** Pewność katalogowa (D-023): pełny znacznik z ✓, forma „pewna”. */
export function VinBadge({ label = 'Dopasowane po VIN' }: { label?: string }) {
  return (
    <View style={[styles.badge, certainty.certain.badge]}>
      <Icon name="check" size={14} color={certainty.certain.label} />
      <AppText variant="captionStrong" style={{ color: certainty.certain.label }}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { flexDirection: 'row', alignItems: 'center', gap: space[1], minHeight: 28, paddingHorizontal: space[3] },
});
