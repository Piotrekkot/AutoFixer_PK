import { StyleSheet } from 'react-native';

import { colors, layout, radius, space } from '@/constants/theme';

import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';
import { PressableScale } from './PressableScale';

type Props = {
  label: string;
  onPress: () => void;
  /** Wyróżnienie sezonowe (pierwszy chip: najczęstszy objaw w tym miesiącu). */
  highlighted?: boolean;
  /** Filtr wybrany (granat), np. „Komplet” w wynikach. */
  selected?: boolean;
  icon?: IconName;
  size?: 'regular' | 'small';
  accessibilityHint?: string;
};

export function Chip({ label, onPress, highlighted, selected, icon, size = 'regular', accessibilityHint }: Props) {
  const fg = selected ? colors.selectedLabel : highlighted ? colors.accentText : colors.text;
  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={selected === undefined ? undefined : { selected }}
      hitSlop={size === 'small' ? { top: 4, bottom: 4 } : undefined}
      style={[
        styles.base,
        size === 'small' ? styles.small : styles.regular,
        highlighted && styles.highlighted,
        selected && styles.selected,
      ]}>
      {icon && <Icon name={icon} size={16} color={fg} />}
      <AppText variant={size === 'small' ? 'captionStrong' : 'label'} style={{ color: fg }}>
        {label}
      </AppText>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[2],
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.borderControl,
    backgroundColor: colors.surface,
  },
  regular: { minHeight: layout.minTouch, paddingHorizontal: space[4] },
  small: { minHeight: 40, paddingHorizontal: space[3] },
  highlighted: { borderWidth: 1.5, borderColor: colors.action, backgroundColor: colors.highlight },
  selected: { borderWidth: 1.5, borderColor: colors.selected, backgroundColor: colors.selected },
});
