import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { ChoiceButton } from '@/components/ui/ChoiceButton';
import { Illustration } from '@/components/ui/Icon';
import { VinBadge } from '@/components/ui/VinBadge';
import { certainty, colors, fontFamily, radius, space } from '@/constants/theme';
import { largeTextStyles, useLargeText } from '@/hooks/use-large-text';
import { labourRatePln } from '@/data';
import { formatPln, labourFormula } from '@/lib/format';
import { TIER_LABEL, variantsByPrice } from '@/lib/parts';
import { nextTipIndex } from '@/lib/tips';
import type { Part, PartVariant, Repair } from '@/types/domain';

import { AdamTip, sectionStyles } from './Blocks';

/** Zdjęcia poglądowe: tylko te, które mamy (decyzja autora: AGM). Reszta bez zdjęcia. */
const PHOTOS: Partial<Record<NonNullable<Part['image']>, number>> = {
  agm: require('@/assets/images/agm.jpg'),
};

type Props = {
  repair: Repair;
  part: Part;
  variant: PartVariant;
  onVariant: (variant: PartVariant) => void;
};

/** Snap 2 (mock Drawer2): część pewna po VIN, wybór wariantu, zrób sam / warsztat, pułapki, wskazówka. */
export function ReplaceStage({ repair, part, variant, onVariant }: Props) {
  // Losowanie raz na otwarcie etapu, bez powtórki pod rząd (D-021).
  const [tipIndex] = useState(() => nextTipIndex(repair.id, repair.tips.length));
  const photo = part.image ? PHOTOS[part.image] : undefined;
  const large = useLargeText();
  const labour = labourFormula(repair.labourHours, labourRatePln);
  const price = formatPln(variant.pricePln);

  const diy = (
    <View key="diy" style={[styles.tile, large && largeTextStyles.item]}>
      <AppText variant="label" style={styles.bold}>
        Zrób sam
      </AppText>
      <AppText variant="caption" style={styles.num}>
        {`${price} część\n~${repair.diy.minutes} min\n${repair.diy.tools.join(', ')}\ntrudność ${repair.diy.difficulty}/5`}
      </AppText>
      {repair.workshopRecommended && (
        <AppText variant="captionStrong" tone="soon">
          Tylko z doświadczeniem
        </AppText>
      )}
    </View>
  );
  const workshop = (
    <View key="workshop" style={[styles.tile, large && largeTextStyles.item]}>
      <AppText variant="label" style={styles.bold}>
        Warsztat
      </AppText>
      <AppText variant="caption" style={styles.num}>
        {`${price} część\n+ ${labour.formula}\n${labour.result}`}
      </AppText>
      <AppText variant="caption" tone="secondary">
        orientacyjnie, bez diagnozy
      </AppText>
    </View>
  );

  return (
    <View>
      <AppText variant="sheetTitle" accessibilityRole="header">
        Jeśli trzeba wymienić
      </AppText>
      {repair.partNote && (
        <View style={styles.note}>
          <Illustration name="caution" size={32} />
          <AppText variant="caption" style={styles.flex}>
            {repair.partNote}
          </AppText>
        </View>
      )}

      <View style={[styles.variants, large && largeTextStyles.stack]} accessibilityRole="radiogroup" accessibilityLabel="Wariant części">
        {variantsByPrice(part.variants).map((v) => (
          <ChoiceButton
            key={v.id}
            tone="quiet"
            label={TIER_LABEL[v.tier]}
            sublabel={formatPln(v.pricePln)}
            selected={v.id === variant.id}
            onPress={() => v.id !== variant.id && onVariant(v)}
            style={large && largeTextStyles.item}
          />
        ))}
      </View>

      <View style={[certainty.certain.container, styles.card]}>
        {photo && (
          <View>
            <Image
              source={photo}
              style={styles.photo}
              contentFit="cover"
              accessibilityLabel="Akumulator samochodowy, zdjęcie poglądowe"
            />
            <View style={styles.photoTag}>
              <AppText variant="caption">zdjęcie poglądowe</AppText>
            </View>
          </View>
        )}
        <View style={styles.cardBody}>
          <VinBadge label="Pasuje do Twojego auta" />
          <AppText variant="heading">{variant.name}</AppText>
          <AppText variant="caption" tone="secondary" style={styles.num}>
            nr OE {variant.oe} · sprawdzone po numerze VIN w katalogu producenta · {variant.delivery}
          </AppText>
        </View>
      </View>

      <AppText variant="heading" accessibilityRole="header" style={sectionStyles.heading}>
        Zrób sam czy warsztat?
      </AppText>
      {repair.safetyNote && (
        <AppText variant="captionStrong" tone="soon" style={styles.safety}>
          {repair.safetyNote}
        </AppText>
      )}
      {/* Gdy zalecamy warsztat, to on jest pierwszą opcją (eval: brak DIY jako głównej). */}
      <View style={[styles.tiles, large && largeTextStyles.stack]}>{repair.workshopRecommended ? [workshop, diy] : [diy, workshop]}</View>

      {repair.pitfalls.length > 0 && (
        <View style={styles.pitfalls}>
          <AppText variant="label" tone="soon">
            Zanim zaczniesz
          </AppText>
          {repair.pitfalls.map((p) => (
            <AppText key={p} variant="caption">
              {`•  ${p}`}
            </AppText>
          ))}
        </View>
      )}
      {repair.warrantyNote && (
        <AppText variant="caption" tone="secondary" style={styles.warranty}>
          {repair.warrantyNote}
        </AppText>
      )}

      {repair.tips.length > 0 && <AdamTip tip={repair.tips[tipIndex]} />}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  bold: { fontFamily: fontFamily.extrabold },
  num: { fontVariant: ['tabular-nums'] },
  note: {
    marginTop: space[3],
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
  },
  variants: { marginTop: space[6], flexDirection: 'row', gap: space[2] },
  card: { marginTop: space[3], overflow: 'hidden' },
  photo: { width: '100%', aspectRatio: 3 / 2 },
  photoTag: {
    position: 'absolute',
    left: space[2],
    bottom: space[2],
    paddingHorizontal: space[2],
    borderRadius: radius.bar,
    backgroundColor: colors.imageTag,
  },
  cardBody: { padding: space[3], gap: space[2], alignItems: 'flex-start' },
  safety: { marginTop: space[2] },
  tiles: { marginTop: space[3], flexDirection: 'row', gap: space[2] },
  tile: {
    flex: 1,
    padding: space[3],
    gap: space[2],
    borderRadius: radius.card,
    backgroundColor: colors.ground,
  },
  pitfalls: {
    marginTop: space[4],
    padding: space[3],
    gap: space[1],
    borderRadius: radius.card,
    borderWidth: 1.5,
    borderColor: colors.status.soon.fg,
    backgroundColor: colors.status.soon.bg,
  },
  warranty: { marginTop: space[2] },
});
