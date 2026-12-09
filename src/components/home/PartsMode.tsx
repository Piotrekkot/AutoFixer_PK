import { useRouter } from 'expo-router';
import { useRef } from 'react';
import { StyleSheet, View, type TextInputInstance } from 'react-native';

import { AddToCartButton } from '@/components/parts/AddToCartButton';
import { AppText } from '@/components/ui/AppText';
import { AdamAvatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon, isIconName } from '@/components/ui/Icon';
import { InputRow } from '@/components/ui/InputRow';
import { PressableScale } from '@/components/ui/PressableScale';
import { VinBadge } from '@/components/ui/VinBadge';
import { colors, radius, shadow, space } from '@/constants/theme';
import { orders, partCategories } from '@/data';
import { useAppState } from '@/lib/app-state';
import { formatMonthYear, formatPln } from '@/lib/format';
import { reorderItems } from '@/lib/parts';

/** Tryb „Szukam części” (mock HomeParts, D-031): wszystko z katalogu dopasowanego po VIN. */
export function PartsMode() {
  const router = useRouter();
  const { state, dispatch } = useAppState();
  const inputRef = useRef<TextInputInstance>(null);
  const query = state.partsQuery;
  const setQuery = (q: string) => dispatch({ type: 'setPartsQuery', query: q });

  const search = () => {
    const q = query.trim();
    if (!q) {
      inputRef.current?.focus();
      return;
    }
    router.push({ pathname: '/search', params: { q } });
  };

  return (
    <View>
      <AppText variant="display" accessibilityRole="header" style={styles.title}>
        Jakiej części{'\n'}szukasz?
      </AppText>
      <View style={styles.vin}>
        <VinBadge />
        <AppText variant="bodySmall" tone="secondary">
          Pokazujemy tylko to, co pasuje.
        </AppText>
      </View>

      <View style={styles.field}>
        <InputRow
          label="Nazwa części albo numer OE"
          inputRef={inputRef}
          value={query}
          onChangeText={setQuery}
          onSubmit={search}
          placeholder="np. pióra wycieraczek"
          submitIcon="search"
          submitLabel="Szukaj części"
        />
      </View>

      <AppText variant="title" accessibilityRole="header" style={styles.section}>
        Kup ponownie
      </AppText>
      <AppText variant="caption" tone="secondary" style={styles.sub}>
        Z Twoich zamówień w Autofixer
      </AppText>
      <Card style={styles.list}>
        {reorderItems(orders).map((o, i) => (
          <View key={o.id} style={[styles.reorder, i > 0 && styles.rule]}>
            <View style={styles.flex} accessible accessibilityLabel={`${o.name}, ostatnio ${formatMonthYear(o.date)}, ${formatPln(o.pricePln)}`}>
              <AppText variant="label">{o.name}</AppText>
              <AppText variant="caption" tone="secondary" style={styles.num}>
                ostatnio {formatMonthYear(o.date)} · {formatPln(o.pricePln)}
              </AppText>
            </View>
            <AddToCartButton name={o.name} />
          </View>
        ))}
      </Card>

      <AppText variant="title" accessibilityRole="header" style={styles.section}>
        Kategorie
      </AppText>
      <View style={styles.grid}>
        {partCategories.map((c) => (
          <PressableScale
            key={c.id}
            onPress={() => router.push({ pathname: '/search', params: { category: c.id } })}
            accessibilityRole="button"
            accessibilityLabel={c.label}
            style={[styles.category, shadow.card]}>
            {isIconName(c.icon) && <Icon name={c.icon} size={28} />}
            <AppText variant="captionStrong">{c.label}</AppText>
          </PressableScale>
        ))}
      </View>

      <View style={styles.adam}>
        <AdamAvatar size={44} />
        <AppText variant="bodySmall" style={styles.flex}>
          Nie wiesz, jaka część? Adam pomoże od objawu.
        </AppText>
        <Button
          variant="link"
          label="Opisz objaw"
          icon="arrow-right"
          accessibilityHint="Przełącza na tryb Coś się dzieje"
          onPress={() => dispatch({ type: 'setMode', mode: 'symptom' })}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: space[6] },
  vin: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: space[2], marginTop: space[3] },
  field: { marginTop: space[6] },
  section: { marginTop: space[8] },
  sub: { marginTop: space[1] },
  list: { marginTop: space[3], paddingVertical: space[1] },
  reorder: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
    paddingVertical: space[3],
    paddingLeft: space[4],
    paddingRight: space[3],
  },
  rule: { borderTopWidth: 1, borderTopColor: colors.hairline },
  flex: { flex: 1, minWidth: 0 },
  num: { fontVariant: ['tabular-nums'] },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2], marginTop: space[3] },
  category: {
    // Trzy kolumny: (100% − 2 odstępy) / 3.
    flexBasis: '31%',
    flexGrow: 1,
    minHeight: 88,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space[2],
    borderRadius: radius.card,
    backgroundColor: colors.surface,
  },
  adam: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
    marginTop: space[6],
    padding: space[3],
    borderRadius: radius.card,
    backgroundColor: colors.highlight,
  },
});
