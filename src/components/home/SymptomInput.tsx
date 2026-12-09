import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { StyleSheet, View, type TextInputInstance } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { AdamAvatar } from '@/components/ui/Avatar';
import { InputRow } from '@/components/ui/InputRow';
import { space } from '@/constants/theme';
import { matchInput } from '@/lib/match';

type Props = {
  /** Po pierwszej diagnozie: krótszy nagłówek „Coś jeszcze się dzieje?” (mock HomeAfter). */
  compact: boolean;
  onSymptom: (symptomId: string) => void;
};

/**
 * Główne pytanie ekranu. Tekst idzie przez `matchInput` (D-022): objaw otwiera diagnozę,
 * nazwa części prowadzi do wyników, a brak dopasowania kieruje do chipów pod polem.
 */
export function SymptomInput({ compact, onSymptom }: Props) {
  const router = useRouter();
  const inputRef = useRef<TextInputInstance>(null);
  const [text, setText] = useState('');
  const [noMatch, setNoMatch] = useState(false);

  const submit = () => {
    const query = text.trim();
    if (!query) {
      inputRef.current?.focus();
      return;
    }
    const m = matchInput(query);
    setNoMatch(m.kind === 'none');
    if (m.kind === 'symptom') onSymptom(m.symptom.id);
    if (m.kind === 'part') router.push({ pathname: '/search', params: { q: query } });
  };

  return (
    <View>
      {compact ? (
        <AppText variant="sheetTitle" accessibilityRole="header" style={styles.titleCompact}>
          Coś jeszcze się dzieje?
        </AppText>
      ) : (
        <>
          <AppText variant="display" accessibilityRole="header" style={styles.title}>
            Co się dzieje{'\n'}z autem?
          </AppText>
          <View style={styles.adam}>
            <AdamAvatar size={36} />
            <AppText variant="bodySmall" tone="secondary" style={styles.adamText}>
              Opisz objaw. <AppText variant="label">Adam</AppText> pomoże ustalić, co to może być i czy w ogóle trzeba
              coś kupić.
            </AppText>
          </View>
        </>
      )}
      <View style={compact ? styles.fieldCompact : styles.field}>
        <InputRow
          label={compact ? 'Opisz objaw' : 'Objaw'}
          labelHidden={compact}
          inputRef={inputRef}
          value={text}
          onChangeText={(t) => {
            setText(t);
            if (noMatch) setNoMatch(false);
          }}
          onSubmit={submit}
          placeholder={compact ? 'Opisz objaw' : 'np. nie chce zapalić rano'}
          submitIcon="arrow-right"
          submitLabel="Sprawdź objaw"
        />
      </View>
      <View accessibilityLiveRegion="polite">
        {noMatch && (
          <AppText variant="bodySmall" style={styles.noMatch}>
            Nie jestem pewien, o co chodzi. Wybierz najbliższy objaw poniżej albo opisz go inaczej.
          </AppText>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: space[6] },
  titleCompact: { marginTop: space[6] },
  adam: { flexDirection: 'row', alignItems: 'flex-start', gap: space[3], marginTop: space[3] },
  adamText: { flex: 1 },
  field: { marginTop: space[6] },
  fieldCompact: { marginTop: space[3] },
  noMatch: { marginTop: space[2] },
});
