import { useState, type Ref } from 'react';
import { StyleSheet, TextInput, View, type KeyboardTypeOptions, type TextInputInstance } from 'react-native';

import { colors, fontFamily, layout, radius, space, type } from '@/constants/theme';

import { AppText } from './AppText';
import type { IconName } from './Icon';
import { IconButton } from './IconButton';

type Props = {
  label: string;
  /** Etykieta tylko dla czytnika (np. „Coś jeszcze się dzieje?” ma już nagłówek nad polem). */
  labelHidden?: boolean;
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  placeholder?: string;
  submitIcon?: IconName;
  submitLabel?: string;
  keyboardType?: KeyboardTypeOptions;
  inputRef?: Ref<TextInputInstance>;
  invalid?: boolean;
  autoFocus?: boolean;
};

/** Pole + kwadratowy przycisk akcji (mocki Home / HomeParts). Wysłanie też klawiszem „Szukaj”. */
export function InputRow({
  label,
  labelHidden,
  value,
  onChangeText,
  onSubmit,
  placeholder,
  submitIcon,
  submitLabel,
  keyboardType,
  inputRef,
  invalid,
  autoFocus,
}: Props) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.wrap}>
      {!labelHidden && (
        <AppText variant="captionStrong" accessible={false} importantForAccessibility="no">
          {label}
        </AppText>
      )}
      <View style={styles.row}>
        <TextInput
          ref={inputRef}
          autoFocus={autoFocus}
          value={value}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmit}
          placeholder={placeholder}
          placeholderTextColor={colors.textSecondary}
          accessibilityLabel={label}
          returnKeyType="search"
          keyboardType={keyboardType}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[styles.input, focused && styles.focused, invalid && styles.invalid]}
        />
        {submitIcon && submitLabel && (
          <IconButton icon={submitIcon} label={submitLabel} onPress={onSubmit} variant="primary" size={layout.fieldHeight} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space[2] },
  row: { flexDirection: 'row', gap: space[2] },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: layout.fieldHeight,
    paddingHorizontal: space[3],
    borderWidth: 1.5,
    borderColor: colors.borderField,
    borderRadius: radius.control,
    backgroundColor: colors.surface,
    color: colors.text,
    fontFamily: fontFamily.regular,
    fontSize: type.body.fontSize,
  },
  // Fokus: grubszy granatowy obrys (nie sam kolor, DESIGN A).
  focused: { borderWidth: 2, borderColor: colors.focusRing },
  invalid: { borderWidth: 2, borderColor: colors.status.stop.fg },
});
