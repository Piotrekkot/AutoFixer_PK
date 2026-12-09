import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { colors, layout, radius, space } from '@/constants/theme';

import { AppText } from './AppText';
import { PressableScale } from './PressableScale';

type Props = {
  label: string;
  /** Druga linia, np. cena wariantu. */
  sublabel?: string;
  selected: boolean;
  onPress: () => void;
  /** `strong`: obrys granatowy (odpowiedź na pytanie), `quiet`: obrys jasny (wybór wariantu). */
  tone?: 'strong' | 'quiet';
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
};

/**
 * Pojedynczy wybór z grupy (odpowiedź Adamowi, wariant części). Wybrany = granat z białym tekstem
 * i `checked` dla czytnika, więc stan nie zależy od samego koloru.
 */
export function ChoiceButton({ label, sublabel, selected, onPress, tone = 'strong', accessibilityLabel, style }: Props) {
  const fg = selected ? colors.selectedLabel : colors.text;
  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      accessibilityLabel={accessibilityLabel ?? (sublabel ? `${label}, ${sublabel}` : label)}
      style={[
        styles.base,
        sublabel ? styles.tall : null,
        tone === 'quiet' && !selected ? styles.quiet : styles.strong,
        selected && styles.selected,
        style,
      ]}>
      <AppText variant={sublabel ? 'captionStrong' : 'label'} style={[styles.center, { color: fg }]}>
        {label}
      </AppText>
      {sublabel && (
        <AppText variant="caption" style={[styles.center, styles.num, { color: selected ? fg : colors.textSecondary }]}>
          {sublabel}
        </AppText>
      )}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: {
    flex: 1,
    minHeight: layout.minTouch,
    paddingHorizontal: space[2],
    paddingVertical: space[1],
    borderRadius: radius.control,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tall: { minHeight: 56 },
  strong: { borderWidth: 1.5, borderColor: colors.text },
  quiet: { borderWidth: 1, borderColor: colors.borderControl },
  selected: {
    backgroundColor: colors.selected,
    borderWidth: 1.5,
    borderColor: colors.selected,
  },
  center: { textAlign: 'center' },
  num: { fontVariant: ['tabular-nums'] },
});
