import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, layout, radius, space } from '@/constants/theme';

import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';
import { PressableScale } from './PressableScale';

/**
 * - `primary`: jedyna główna akcja ekranu (pomarańcz AF),
 * - `secondary`: obrys granatowy,
 * - `quiet`: sam tekst (np. „Pokaż wszystkie”),
 * - `link`: tekst w kolorze akcentu ze strzałką (np. „Wróć do diagnozy”).
 */
export type ButtonVariant = 'primary' | 'secondary' | 'quiet' | 'link';

type Props = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  icon?: IconName;
  iconPosition?: 'start' | 'end';
  size?: 'regular' | 'large';
  disabled?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityState?: { expanded?: boolean; selected?: boolean };
  style?: StyleProp<ViewStyle>;
};

const FG: Record<ButtonVariant, string> = {
  primary: colors.actionLabel,
  secondary: colors.text,
  quiet: colors.text,
  link: colors.accentText,
};

export function Button({
  label,
  onPress,
  variant = 'secondary',
  icon,
  iconPosition = 'end',
  size = 'regular',
  disabled,
  accessibilityLabel,
  accessibilityHint,
  accessibilityState,
  style,
}: Props) {
  const fg = disabled ? colors.disabledLabel : FG[variant];
  const iconEl = icon ? <Icon name={icon} size={18} color={fg} /> : null;
  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled, ...accessibilityState }}
      style={[
        styles.base,
        { minHeight: size === 'large' ? layout.buttonHeightLarge : layout.buttonHeight },
        styles[variant],
        disabled && styles.disabled,
        style,
      ]}>
      <View style={styles.row}>
        {iconPosition === 'start' && iconEl}
        <AppText variant="label" style={{ color: fg }}>
          {label}
        </AppText>
        {iconPosition === 'end' && iconEl}
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: { borderRadius: radius.control, justifyContent: 'center', paddingHorizontal: space[4] },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space[2] },
  primary: { backgroundColor: colors.action },
  secondary: { backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.text },
  quiet: { paddingHorizontal: 0, alignSelf: 'flex-start' },
  link: { paddingHorizontal: 0, alignSelf: 'flex-start' },
  disabled: { backgroundColor: colors.disabled, borderColor: colors.disabled },
});
