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

/** Cel dotyku rozszerzony o padding toru: 44 + 2 × 4 = 52 dp (≥ 48 dp), bez zmiany wyglądu. */
const HIT_SLOP = { top: space[1], bottom: space[1] };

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
            hitSlop={HIT_SLOP}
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
  // Wysokość wizualna 44 dp; cel dotyku 52 dp dzięki `HIT_SLOP` (padding toru nie powiększa `Pressable`).
  segment: { flex: 1, minHeight: 44, borderRadius: radius.segment, alignItems: 'center', justifyContent: 'center' },
  selected: { backgroundColor: colors.selected },
});
