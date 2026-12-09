import { View, type ViewProps } from 'react-native';

import { colors, radius, shadow } from '@/constants/theme';

/** Uniesiona karta: biała powierzchnia, granatowy cień, róg 8. */
export function Card({ style, ...rest }: ViewProps) {
  return <View {...rest} style={[{ backgroundColor: colors.surface, borderRadius: radius.card }, shadow.card, style]} />;
}
