import { useState } from 'react';
import { AccessibilityInfo, Keyboard, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { InputRow } from '@/components/ui/InputRow';
import { certainty, colors, space } from '@/constants/theme';
import type { AppState } from '@/lib/app-state';
import { formatKm } from '@/lib/format';
import { parseMileage } from '@/lib/mileage';

type Props = {
  mileage: AppState['mileage'];
  minKm: number;
  onConfirm: () => void;
  onCorrect: (km: number) => void;
};

/**
 * Interakcja zmieniająca stan (CONCEPT §4.5): „Przebieg ~168 400 km. Zgadza się?”.
 * Korekta przelicza „Warto sprawdzić” (kolejność, statusy, kwotę).
 * Ramka przerywana: to szacunek, nie pomiar (D-023).
 */
export function MileageCheck({ mileage, minKm, onConfirm, onCorrect }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string>();

  // Najpierw zdejmujemy fokus z pola: gdy znika pole z fokusem, Android przenosi go na następne
  // pole na ekranie („Opisz objaw”), które wyglądałoby na aktywne bez powodu.
  const finishEditing = () => {
    Keyboard.dismiss();
    setEditing(false);
  };

  const save = () => {
    const result = parseMileage(draft, minKm);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setError(undefined);
    finishEditing();
    onCorrect(result.km);
    AccessibilityInfo.announceForAccessibility(`Zapisano ${formatKm(result.km)}. Lista „Warto sprawdzić” przeliczona.`);
  };

  if (mileage.status !== 'unconfirmed' && !editing) {
    const text =
      mileage.status === 'confirmed'
        ? `Przebieg ${formatKm(mileage.km)} potwierdzony. Dzięki.`
        : `Przebieg ${formatKm(mileage.km)} zapisany. Lista wyżej jest przeliczona.`;
    return (
      <View style={styles.done} accessibilityLiveRegion="polite">
        <Icon name="status-ok" size={20} color={colors.status.ok.fg} />
        <AppText variant="bodySmall" style={styles.doneText}>
          {text}
        </AppText>
        <Button
          variant="quiet"
          label="Zmień"
          accessibilityLabel="Zmień przebieg"
          onPress={() => {
            setDraft(String(mileage.km));
            setEditing(true);
          }}
        />
      </View>
    );
  }

  return (
    <View style={[styles.box, certainty.guess.container]}>
      {editing ? (
        <>
          <InputRow
            label="Aktualny przebieg z licznika (km)"
            value={draft}
            onChangeText={(t) => {
              setDraft(t);
              if (error) setError(undefined);
            }}
            onSubmit={save}
            placeholder={`np. ${formatKm(mileage.km + 3600)}`}
            keyboardType="number-pad"
            invalid={!!error}
            autoFocus
          />
          <View accessibilityLiveRegion="polite">
            {error && (
              <AppText variant="caption" tone="stop">
                {error}
              </AppText>
            )}
          </View>
          <View style={styles.buttons}>
            <Button label="Anuluj" onPress={finishEditing} style={styles.flex} />
            <Button label="Zapisz" variant="primary" onPress={save} style={styles.flex} />
          </View>
        </>
      ) : (
        <>
          <View style={styles.text}>
            <AppText variant="heading" style={styles.num}>
              Przebieg {formatKm(mileage.km, true)}. Zgadza się?
            </AppText>
            <AppText variant="caption" tone="secondary">
              Szacunek z ostatniego przeglądu. Od niego zależy kolejność listy.
            </AppText>
          </View>
          <View style={styles.buttons}>
            <Button label="Tak" accessibilityLabel="Tak, przebieg się zgadza" onPress={onConfirm} style={styles.flex} />
            <Button
              label="Popraw"
              accessibilityLabel="Popraw przebieg"
              onPress={() => {
                setDraft('');
                setEditing(true);
              }}
              style={styles.flex}
            />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { marginTop: space[4], padding: space[4], gap: space[3] },
  text: { gap: space[1] },
  num: { fontVariant: ['tabular-nums'] },
  buttons: { flexDirection: 'row', gap: space[2] },
  flex: { flex: 1 },
  done: { marginTop: space[4], flexDirection: 'row', alignItems: 'center', gap: space[2] },
  doneText: { flex: 1, fontVariant: ['tabular-nums'] },
});
