import { Pressable, StyleSheet, View } from 'react-native';

import { colors, radius, space } from '@/constants/theme';

import { AppText } from './AppText';

type Option<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  accessibilityLabel: string;
};

/** Przełącznik trybu ekranu (D-031). Semantyka zakładek: zmienia całą treść poniżej. */
export function SegmentedControl<T extends string>({ options, value, onChange, accessibilityLabel }: Props<T>) {
  return (
    <View accessibilityRole="tablist" accessibilityLabel={accessibilityLabel} style={styles.track}>
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => !selected && onChange(o.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            style={[styles.segment, selected && styles.selected]}>
            <AppText variant="label" tone={selected ? 'inverse' : 'primary'}>
              {o.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    gap: space[1],
    padding: space[1],
    borderRadius: radius.control,
    borderWidth: 1,
    borderColor: colors.borderControl,
    backgroundColor: colors.surface,
  },
  // 44 + 4 padding toru = 48 dp celu dotyku.
  segment: { flex: 1, minHeight: 44, borderRadius: radius.segment, alignItems: 'center', justifyContent: 'center' },
  selected: { backgroundColor: colors.selected },
});
