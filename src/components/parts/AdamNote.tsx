import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { AdamAvatar } from '@/components/ui/Avatar';
import { colors, radius, space } from '@/constants/theme';
import { lowerFirst } from '@/lib/format';

/** Krótka uwaga Adama na tle `highlight` (mock PartsResults). */
export function AdamNote({ text }: { text: string }) {
  return (
    <View style={styles.box} accessible accessibilityLabel={`Adam: ${text}`}>
      <AdamAvatar size={36} />
      <AppText variant="caption" style={styles.text}>
        <AppText variant="captionStrong" tone="accent">
          Adam:{' '}
        </AppText>
        {lowerFirst(text)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space[3],
    padding: space[3],
    borderRadius: radius.card,
    backgroundColor: colors.highlight,
  },
  text: { flex: 1 },
});
