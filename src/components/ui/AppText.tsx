import type { ComponentRef, Ref } from 'react';
import { Text, type TextProps } from 'react-native';

import { colors, maxFontScale, type } from '@/constants/theme';

export type TextVariant = keyof typeof type;
export type TextTone = 'primary' | 'secondary' | 'accent' | 'inverse' | 'ok' | 'soon' | 'stop';

const TONE: Record<TextTone, string> = {
  primary: colors.text,
  secondary: colors.textSecondary,
  accent: colors.accentText,
  inverse: colors.textInverse,
  ok: colors.status.ok.fg,
  soon: colors.status.soon.fg,
  stop: colors.status.stop.fg,
};

export type TextRef = ComponentRef<typeof Text>;

/** `ref`: np. fokus czytnika na tytule drawera po otwarciu. */
type Props = TextProps & { variant?: TextVariant; tone?: TextTone; ref?: Ref<TextRef> };

/** Tekst z tokenów: wariant typografii + ton koloru. Duże nagłówki rosną z limitem (DESIGN A). */
export function AppText({ variant = 'body', tone = 'primary', style, ...rest }: Props) {
  const big = variant === 'display' || variant === 'sheetTitle';
  return (
    <Text
      maxFontSizeMultiplier={big ? maxFontScale.display : maxFontScale.body}
      {...rest}
      style={[type[variant], { color: TONE[tone] }, style]}
    />
  );
}
