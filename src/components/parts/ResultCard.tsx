import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Icon, type IconName } from '@/components/ui/Icon';
import { colors, radius, space, type } from '@/constants/theme';
import { formatPln } from '@/lib/format';
import { TIER_LABEL } from '@/lib/parts';
import type { Part, PartVariant } from '@/types/domain';

import { AddToCartButton } from './AddToCartButton';

const PART_ICON: Record<NonNullable<Part['image']>, IconName> = {
  agm: 'battery',
  wiper: 'wiper',
  filter: 'filter',
  disc: 'brake',
};

type Props = { part: Part; variant: PartVariant; primary: boolean };

/** Karta wyniku (mock PartsResults). Polecany wariant ma jedyną pomarańczową akcję na ekranie. */
export function ResultCard({ part, variant, primary }: Props) {
  const tier = [TIER_LABEL[variant.tier], variant.feature].filter(Boolean).join(' · ');
  const meta = `${variant.delivery} · nr OE ${variant.oe}`;
  return (
    <Card style={styles.card}>
      <View style={styles.top} accessible accessibilityLabel={`${tier}. ${variant.name}. ${formatPln(variant.pricePln)}. ${meta}`}>
        <View style={styles.thumb}>
          <Icon name={part.image ? PART_ICON[part.image] : 'cart'} size={34} />
        </View>
        <View style={styles.text}>
          <AppText variant="caption" tone="secondary">
            {tier}
          </AppText>
          <AppText variant="label">{variant.name}</AppText>
          <AppText variant="caption" tone="secondary" style={styles.num}>
            {meta}
          </AppText>
        </View>
      </View>
      <View style={styles.bottom}>
        <AppText variant="numberLarge" importantForAccessibility="no">
          {formatPln(variant.pricePln)}
        </AppText>
        <AddToCartButton name={`${part.name}, ${tier}`} primary={primary} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { padding: space[4], gap: space[3] },
  top: { flexDirection: 'row', gap: space[3] },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: radius.control,
    backgroundColor: colors.ground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { flex: 1, minWidth: 0, gap: 2 },
  num: { fontVariant: type.number.fontVariant },
  bottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
