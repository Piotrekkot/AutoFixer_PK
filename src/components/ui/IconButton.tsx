import { StyleSheet } from 'react-native';

import { colors, layout, radius } from '@/constants/theme';

import { Icon, type IconName } from './Icon';
import { PressableScale } from './PressableScale';

type Props = {
  icon: IconName;
  label: string;
  onPress: () => void;
  /** `primary`: kwadrat w kolorze akcji (przy polu), `plain`: sama ikona z celem 48 dp. */
  variant?: 'primary' | 'plain';
  size?: number;
};

export function IconButton({ icon, label, onPress, variant = 'plain', size = layout.minTouch }: Props) {
  const primary = variant === 'primary';
  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={[styles.base, { width: size, height: size }, primary && styles.primary]}>
      <Icon name={icon} size={22} color={primary ? colors.actionLabel : colors.text} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center', borderRadius: radius.control },
  primary: { backgroundColor: colors.action },
});
