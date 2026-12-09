import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { AdamAvatar } from '@/components/ui/Avatar';
import { Illustration } from '@/components/ui/Icon';
import { certainty, colors, fontFamily, radius, space } from '@/constants/theme';
import type { CheckFirst } from '@/types/domain';

/** Znacznik „Diagnoza AI · przypuszczenie, niewiążąca”: forma przerywana = przypuszczenie (D-023). */
export function AiBadge() {
  return (
    <View style={[certainty.guess.container, styles.badge]}>
      <AdamAvatar size={24} />
      <AppText variant="caption" tone="secondary">
        Diagnoza AI · przypuszczenie, niewiążąca
      </AppText>
    </View>
  );
}

/** „Nie jedź”: kolor + ilustracja + tekst, ogłaszane od razu (rola alert). */
export function StopBanner({ title, body }: { title: string; body: string }) {
  return (
    <View
      style={styles.stop}
      accessible
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
      accessibilityLabel={`${title}. ${body}`}>
      <Illustration name="denied" size={40} />
      <View style={styles.flex}>
        <AppText variant="heading" tone="stop" style={styles.bold}>
          {title}
        </AppText>
        <AppText variant="caption">{body}</AppText>
      </View>
    </View>
  );
}

/** „Sprawdź najpierw (0 zł)”: tani krok przed zakupem (CONCEPT §6). */
export function CheckFirstRow({ check }: { check: CheckFirst }) {
  return (
    <View style={styles.check} accessible accessibilityLabel={`${check.title}. ${check.body}`}>
      <Illustration name="brightness" size={40} />
      <View style={styles.flex}>
        <AppText variant="label">{check.title}</AppText>
        <AppText variant="caption" tone="secondary">
          {check.body}
        </AppText>
      </View>
    </View>
  );
}

/** „Wskazówka Adama”: jedyny losowy tekst, inny przy każdym otwarciu (D-021). */
export function AdamTip({ tip }: { tip: string }) {
  return (
    <View style={styles.tip} accessible accessibilityLabel={`Wskazówka Adama: ${tip}`}>
      <AdamAvatar size={44} />
      <View style={styles.flex}>
        <AppText variant="captionStrong" tone="accent">
          Wskazówka Adama
        </AppText>
        <AppText variant="bodySmall">{tip}</AppText>
      </View>
    </View>
  );
}

export const sectionStyles = StyleSheet.create({
  heading: { marginTop: space[6] },
});

const styles = StyleSheet.create({
  flex: { flex: 1, gap: 2 },
  bold: { fontFamily: fontFamily.extrabold },
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[2],
    minHeight: 32,
    paddingLeft: space[1],
    paddingRight: space[3],
    borderRadius: radius.pill,
  },
  stop: {
    marginTop: space[4],
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
    padding: space[3],
    borderRadius: radius.card,
    borderWidth: 1.5,
    borderColor: colors.status.stop.fg,
    backgroundColor: colors.status.stop.bg,
  },
  check: {
    marginTop: space[4],
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space[3],
  },
  tip: {
    marginTop: space[6],
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space[3],
    padding: space[3],
    borderRadius: radius.card,
    backgroundColor: colors.highlight,
  },
});
