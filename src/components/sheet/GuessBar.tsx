import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { certainty, colors, motion } from '@/constants/theme';

const BAR_HEIGHT = 14;

type Props = {
  /** Wypełnienie 0…100 (% szerokości toru). */
  percent: number;
  /** Kreski normy (np. żywotność 5 i 8 lat) w % toru. */
  ticks?: number[];
  delay?: number;
};

/**
 * Pasek „przypuszczenia” (D-023): przerywany obrys + półprzezroczyste wypełnienie.
 * Animujemy `width` wypełnienia: element jest absolutny i bez dzieci, więc nie przelicza układu
 * sąsiadów, a róg zostaje okrągły (skala by go rozciągnęła). Od zera przy montowaniu, potem
 * płynne przeliczenie po odpowiedzi.
 */
export function GuessBar({ percent, ticks = [], delay = 0 }: Props) {
  const reduced = useReducedMotion();
  const width = useSharedValue(reduced ? percent : 0);

  useEffect(() => {
    const to = Math.max(0, Math.min(100, percent));
    width.set(
      reduced
        ? to
        : withDelay(
            delay,
            withTiming(to, {
              duration: motion.duration.bars,
              easing: Easing.bezier(...motion.easing),
            }),
          ),
    );
  }, [percent, delay, reduced, width]);

  const fill = useAnimatedStyle(() => ({ width: `${width.get()}%` }));

  return (
    <View style={styles.track} accessible={false} importantForAccessibility="no-hide-descendants">
      <Animated.View style={[styles.fill, certainty.guess.bar, fill]} />
      {ticks.map((t) => (
        <View key={t} style={[styles.tick, { left: `${Math.max(0, Math.min(100, t))}%` }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: BAR_HEIGHT,
    borderRadius: certainty.guess.bar.borderRadius,
    backgroundColor: certainty.guess.track,
  },
  fill: { position: 'absolute', left: 0, top: 0, bottom: 0 },
  tick: {
    position: 'absolute',
    top: -4,
    bottom: -4,
    width: 2,
    marginLeft: -1,
    backgroundColor: colors.text,
  },
});
