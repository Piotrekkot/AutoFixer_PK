import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AdamNote } from '@/components/parts/AdamNote';
import { ResultCard } from '@/components/parts/ResultCard';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { IconButton } from '@/components/ui/IconButton';
import { Illustration } from '@/components/ui/Icon';
import { InputRow } from '@/components/ui/InputRow';
import { Screen } from '@/components/ui/Screen';
import { certainty, space } from '@/constants/theme';
import { partCategories, vehicle } from '@/data';
import { useAppState } from '@/lib/app-state';
import { pluralPl } from '@/lib/format';
import { partByCategory, searchParts, sortVariants } from '@/lib/parts';
import type { PartVariant } from '@/types/domain';

type Position = NonNullable<PartVariant['position']>;
const POSITIONS: { value: Position; label: string }[] = [
  { value: 'set', label: 'Komplet' },
  { value: 'front', label: 'Przód' },
  { value: 'rear', label: 'Tył' },
];

/** Wyniki wyszukiwania części (mock PartsResults): tekst / numer OE albo kategoria. */
export default function SearchScreen() {
  const router = useRouter();
  const { dispatch } = useAppState();
  const params = useLocalSearchParams<{ q?: string; category?: string }>();
  const [query, setQuery] = useState(params.q ?? '');
  const [submitted, setSubmitted] = useState(params.q ?? '');
  const [position, setPosition] = useState<Position>('set');

  const category = params.category && !submitted ? partCategories.find((c) => c.id === params.category) : undefined;
  const part = category ? partByCategory(category.id) : searchParts(submitted);
  const hasPositions = !!part?.variants.some((v) => v.position);
  const variants = part ? sortVariants(part.variants.filter((v) => !hasPositions || v.position === position)) : [];
  const title = part?.name ?? category?.label ?? 'Wyniki';

  const describeSymptom = () => {
    dispatch({ type: 'setMode', mode: 'symptom' });
    router.back();
  };

  return (
    <Screen bottomSpace={space[8]}>
      <View style={styles.bar}>
        <View style={styles.back}>
          <IconButton icon="arrow-left" label="Wróć" onPress={() => router.back()} />
        </View>
        <View style={styles.flex}>
          <InputRow
            label="Nazwa części albo numer OE"
            labelHidden
            value={query}
            onChangeText={setQuery}
            onSubmit={() => {
              const q = query.trim();
              setSubmitted(q);
              // Po powrocie pole na ekranie głównym pokazuje ostatnie wyszukiwanie, nie pierwsze.
              if (q) dispatch({ type: 'setPartsQuery', query: q });
            }}
            placeholder={category ? category.label : 'np. pióra wycieraczek'}
          />
        </View>
      </View>

      {/* Bez wyników baner „Wszystkie pasują” byłby sprzeczny z treścią. */}
      {part && (
        <View style={[styles.fits, certainty.certain.container, { backgroundColor: certainty.certain.bg }]}>
          <Illustration name="check" size={32} />
          <AppText variant="caption" style={styles.flex}>
            <AppText variant="captionStrong" style={{ color: certainty.certain.fg }}>
              Wszystkie pasują
            </AppText>{' '}
            do {vehicle.displayName} {vehicle.year} · sprawdzone po VIN
          </AppText>
        </View>
      )}

      <View style={styles.head}>
        <AppText variant="title" accessibilityRole="header" style={styles.flex}>
          {title}
        </AppText>
        {part && (
          <AppText variant="caption" tone="secondary" style={styles.num} accessibilityLiveRegion="polite">
            {variants.length} {pluralPl(variants.length, 'wynik', 'wyniki', 'wyników')}
          </AppText>
        )}
      </View>

      {part && hasPositions && (
        <View style={styles.filters}>
          {POSITIONS.filter((p) => part.variants.some((v) => v.position === p.value)).map((p) => (
            <Chip key={p.value} label={p.label} size="small" selected={p.value === position} onPress={() => setPosition(p.value)} />
          ))}
        </View>
      )}

      {part ? (
        <View style={styles.results}>
          {variants.map((v, i) => (
            <ResultCard key={v.id} part={part} variant={v} primary={i === 0} />
          ))}
          {part.adamNote && <AdamNote text={part.adamNote} />}
        </View>
      ) : (
        <View style={styles.empty}>
          <AppText variant="body">
            {category
              ? `W kategorii „${category.label}” nie mamy jeszcze części w danych przykładowych.`
              : `Nie znaleźliśmy części „${submitted}” dla Twojego auta.`}
          </AppText>
          <AppText variant="bodySmall" tone="secondary">
            Spróbuj innej nazwy albo numeru OE. Jeśli nie wiesz, jakiej części szukasz, opisz objaw.
          </AppText>
          <Button label="Opisz objaw" variant="link" icon="arrow-right" onPress={describeSymptom} />
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', gap: space[2] },
  back: { marginLeft: -space[3] },
  flex: { flex: 1, minWidth: 0 },
  fits: { flexDirection: 'row', alignItems: 'center', gap: space[3], marginTop: space[4], paddingVertical: space[2], paddingHorizontal: space[3] },
  head: { flexDirection: 'row', alignItems: 'baseline', gap: space[2], marginTop: space[4] },
  num: { fontVariant: ['tabular-nums'] },
  filters: { flexDirection: 'row', gap: space[2], marginTop: space[3] },
  results: { marginTop: space[3], gap: space[2] },
  empty: { marginTop: space[4], gap: space[2] },
});
