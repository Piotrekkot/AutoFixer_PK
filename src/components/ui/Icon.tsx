import { Image } from 'expo-image';

import { colors } from '@/constants/theme';

/** Ikony liniowe (ścieżki z mocków). `expo-image` renderuje SVG i barwi je `tintColor`. */
const LINE = {
  'arrow-left': require('@/assets/svgs/line/arrow-left.svg'),
  'arrow-right': require('@/assets/svgs/line/arrow-right.svg'),
  battery: require('@/assets/svgs/line/battery.svg'),
  brake: require('@/assets/svgs/line/brake.svg'),
  bulb: require('@/assets/svgs/line/bulb.svg'),
  cart: require('@/assets/svgs/line/cart.svg'),
  check: require('@/assets/svgs/line/check.svg'),
  'chevron-right': require('@/assets/svgs/line/chevron-right.svg'),
  'chevron-up': require('@/assets/svgs/line/chevron-up.svg'),
  close: require('@/assets/svgs/line/close.svg'),
  filter: require('@/assets/svgs/line/filter.svg'),
  frost: require('@/assets/svgs/line/frost.svg'),
  oil: require('@/assets/svgs/line/oil.svg'),
  search: require('@/assets/svgs/line/search.svg'),
  share: require('@/assets/svgs/line/share.svg'),
  'status-ok': require('@/assets/svgs/line/status-ok.svg'),
  'status-soon': require('@/assets/svgs/line/status-soon.svg'),
  'status-stop': require('@/assets/svgs/line/status-stop.svg'),
  wiper: require('@/assets/svgs/line/wiper.svg'),
} as const;

export type IconName = keyof typeof LINE;

export const isIconName = (name: string): name is IconName => name in LINE;

/** Ikona zawsze dekoracyjna: znaczenie niesie etykieta obok albo `accessibilityLabel` rodzica. */
export function Icon({ name, size = 24, color = colors.text }: { name: IconName; size?: number; color?: string }) {
  return (
    <Image
      source={LINE[name]}
      tintColor={color}
      contentFit="contain"
      style={{ width: size, height: size }}
      accessible={false}
      importantForAccessibility="no"
    />
  );
}

/** Ilustracje AF (koło z tłem `highlight`), dekoracyjne. */
const ILLUSTRATION = {
  car: require('@/assets/svgs/autofixer/car.svg'),
  check: require('@/assets/svgs/autofixer/check.svg'),
  flag: require('@/assets/svgs/autofixer/flag.svg'),
  denied: require('@/assets/svgs/autofixer/denied.svg'),
  caution: require('@/assets/svgs/autofixer/caution.svg'),
  clock: require('@/assets/svgs/autofixer/clock.svg'),
  brightness: require('@/assets/svgs/autofixer/brightness.svg'),
} as const;

export type IllustrationName = keyof typeof ILLUSTRATION;

export function Illustration({ name, size = 52 }: { name: IllustrationName; size?: number }) {
  return (
    <Image
      source={ILLUSTRATION[name]}
      contentFit="contain"
      style={{ width: size, height: size }}
      accessible={false}
      importantForAccessibility="no"
    />
  );
}
