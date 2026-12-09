import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { colors, layout, radius, space } from '@/constants/theme';
import { pluralPl } from '@/lib/format';

const LOGO_HEIGHT = 24;
const LOGO_RATIO = 227 / 47;

/**
 * Logo + licznik koszyka. Koszyk to tylko wskaźnik (sam koszyk jest poza zakresem,
 * README „Co dalej”), dlatego nie udaje przycisku.
 */
export function HomeHeader({ cartCount }: { cartCount: number }) {
  const cartLabel =
    cartCount === 0 ? 'Koszyk pusty' : `Koszyk: ${cartCount} ${pluralPl(cartCount, 'produkt', 'produkty', 'produktów')}`;
  return (
    <View style={styles.header}>
      <Image
        source={require('@/assets/images/logo-autofixer.svg')}
        style={{ height: LOGO_HEIGHT, width: LOGO_HEIGHT * LOGO_RATIO }}
        contentFit="contain"
        accessibilityRole="image"
        accessibilityLabel="Autofixer"
      />
      <View style={styles.cart} accessible accessibilityLabel={cartLabel} accessibilityLiveRegion="polite">
        <Icon name="cart" />
        {cartCount > 0 && (
          <View style={styles.badge}>
            <AppText variant="captionStrong" tone="inverse" style={styles.badgeText}>
              {cartCount}
            </AppText>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { height: layout.minTouch, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cart: { width: layout.minTouch, height: layout.minTouch, alignItems: 'center', justifyContent: 'center', marginRight: -space[3] },
  badge: {
    position: 'absolute',
    top: space[1],
    right: space[1],
    minWidth: 20,
    height: 20,
    paddingHorizontal: space[1],
    borderRadius: radius.pill,
    backgroundColor: colors.action,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { fontVariant: ['tabular-nums'] },
});
