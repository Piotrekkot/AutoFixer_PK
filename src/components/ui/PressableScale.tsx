import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';

import { motion } from '@/constants/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type Props = Omit<PressableProps, 'style'> & { style?: StyleProp<ViewStyle> };

/**
 * Natychmiastowa reakcja na dotyk (DESIGN B): skala 0.97 na sprężynie bez odbicia.
 * Przy „Ogranicz animacje” zamiast ruchu tylko lekkie przygaszenie.
 */
export function PressableScale({ style, onPressIn, onPressOut, disabled, ...rest }: Props) {
  const reduced = useReducedMotion();
  const pressed = useSharedValue(0);

  const animated = useAnimatedStyle(() =>
    reduced
      ? { opacity: 1 - pressed.value * 0.25 }
      : { transform: [{ scale: 1 - pressed.value * (1 - motion.pressScale) }] },
  );

  return (
    <AnimatedPressable
      {...rest}
      disabled={disabled}
      onPressIn={(e) => {
        pressed.value = reduced ? 1 : withSpring(1, motion.spring.press);
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        pressed.value = reduced ? 0 : withSpring(0, motion.spring.press);
        onPressOut?.(e);
      }}
      style={[style, animated]}
    />
  );
}
