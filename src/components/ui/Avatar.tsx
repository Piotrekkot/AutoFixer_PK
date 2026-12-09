import { Image } from 'expo-image';

import { radius } from '@/constants/theme';

/** Portret Adama (asystent AI). Dekoracyjny: imię stoi zawsze w tekście obok. */
export function AdamAvatar({ size = 36 }: { size?: number }) {
  return (
    <Image
      source={require('@/assets/images/adam.webp')}
      style={{ width: size, height: size, borderRadius: radius.pill }}
      contentFit="cover"
      accessible={false}
      importantForAccessibility="no"
    />
  );
}
