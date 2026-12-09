import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AccessibilityInfo,
  BackHandler,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  FadeIn,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';

import { AppText, type TextRef } from '@/components/ui/AppText';
import { IconButton } from '@/components/ui/IconButton';
import { colors, layout, motion, radius, shadow, sheetLayout, space } from '@/constants/theme';
import { haptic } from '@/lib/haptics';

/** 0 = snap 1 (82%, diagnoza), 1 = snap 2 (pełna wysokość, „Jeśli trzeba wymienić”). */
export type SheetSnap = 0 | 1;
type Target = SheetSnap | 'closed';

type Props = {
  /** Tytuł w nagłówku (strefa gestu). Fokus TalkBack trafia tu po otwarciu i po zmianie snapu. */
  title: string;
  titleVariant?: 'title' | 'captionStrong';
  snap: SheetSnap;
  /** Czy wolno przejść do snapu 2 (np. „Nie jedź” = nie). */
  canExpand: boolean;
  onSnapChange: (snap: SheetSnap) => void;
  /** Po animacji zamknięcia: rodzic odmontowuje arkusz. */
  onClosed: () => void;
  footer?: ReactNode;
  children: ReactNode;
};

/** Gdzie skończyłby się rzut palcem (wygaszanie wykładnicze jak w iOS). */
function project(velocity: number, rate = 0.998) {
  'worklet';
  return ((velocity / 1000) * rate) / (1 - rate);
}

/** Opór za krawędzią: im dalej, tym mniej arkusz podąża za palcem. */
function rubberband(overshoot: number, dimension: number, c = 0.55) {
  'worklet';
  return (overshoot * dimension * c) / (dimension + c * Math.abs(overshoot));
}

/**
 * Własny drawer (D-006): Reanimated + Gesture Handler 3, wszystko na wątku UI.
 * - Gest tylko na uchwycie i nagłówku (D-032), bo treść przewija się w `ScrollView`.
 * - O zamknięciu decyduje rzut (pozycja + prędkość), nie sam dystans: krótki szybki ruch wystarczy.
 * - Alternatywy dla gestu: ✕, tap w tło, „wstecz” (snap 2 → snap 1 → zamknięcie).
 * - „Ogranicz animacje”: bez sprężyn i przesuwania, tylko przenikanie.
 */
export function BottomSheet(props: Props) {
  // Wysokość z pomiaru kontenera, nie z `useWindowDimensions`: przy edge-to-edge na Androidzie
  // okno bywa niższe od ekranu i stopka wisiałaby nad dolną krawędzią.
  const [height, setHeight] = useState(0);
  return (
    <View
      style={StyleSheet.absoluteFill}
      pointerEvents="box-none"
      onLayout={(e) => setHeight(Math.round(e.nativeEvent.layout.height))}>
      {height > 0 && <Sheet {...props} height={height} />}
    </View>
  );
}

function Sheet({
  height,
  title,
  titleVariant = 'title',
  snap,
  canExpand,
  onSnapChange,
  onClosed,
  footer,
  children,
}: Props & { height: number }) {
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();

  // Geometria: y = przesunięcie arkusza w dół od pozycji „pełny”.
  const full = height - insets.top;
  const peekHeight = Math.min(full, Math.round(height * sheetLayout.peek));
  const yPeek = full - peekHeight;

  const y = useSharedValue(full);
  const fade = useSharedValue(reduced ? 0 : 1);
  const start = useSharedValue(0);
  const geometry = useSharedValue({
    yPeek,
    full,
    canExpand,
    snap: snap as number,
    reduced,
  });
  useEffect(() => {
    geometry.set({ yPeek, full, canExpand, snap, reduced });
  }, [geometry, yPeek, full, canExpand, snap, reduced]);

  /** Snap, do którego arkusz właśnie jedzie (gest albo przycisk), żeby nie animować go drugi raz. */
  const settled = useRef<SheetSnap>(snap);
  /** Snap, dla którego fokus czytnika już trafił na tytuł. Fokus tylko przy zmianie snapu, nie przy każdym renderze. */
  const focusedSnap = useRef<SheetSnap>(snap);
  const titleRef = useRef<TextRef>(null);

  const focusTitle = useCallback(() => {
    if (titleRef.current) AccessibilityInfo.sendAccessibilityEvent(titleRef.current, 'focus');
  }, []);

  /** Animacja do celu. Wywoływana z JS i z workletu gestu. */
  const animateTo = useCallback(
    (target: Target, velocity = 0) => {
      'worklet';
      const g = geometry.get();
      const to = target === 'closed' ? g.full : target === 1 ? 0 : g.yPeek;
      const done = (finished?: boolean) => {
        'worklet';
        if (finished && target === 'closed') scheduleOnRN(onClosed);
      };
      if (g.reduced) {
        if (target === 'closed') {
          fade.set(withTiming(0, { duration: motion.duration.fade }, done));
        } else {
          y.set(to);
        }
        return;
      }
      y.set(
        withSpring(
          to,
          {
            ...motion.spring.sheet,
            velocity,
            overshootClamping: target === 'closed',
          },
          done,
        ),
      );
    },
    [geometry, fade, y, onClosed],
  );

  // Otwarcie: jedna haptyka „light” na akcję użytkownika (chip, pole, pozycja listy).
  useEffect(() => {
    haptic('sheetOpen');
    if (reduced) {
      y.set(yPeek);
      fade.set(withTiming(1, { duration: motion.duration.fade }));
    } else {
      y.set(withSpring(yPeek, motion.spring.sheet));
    }
    const t = setTimeout(focusTitle, motion.spring.sheet.duration);
    return () => clearTimeout(t);
    // Tylko przy montowaniu: kolejne zmiany geometrii obsługuje `geometry`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Snap zmieniony przyciskiem w treści („Jeśli trzeba wymienić”), gestem albo „wstecz”.
  // Efekt rusza też, gdy zmieni się `animateTo` (nowe `onClosed` po odpowiedzi w treści), dlatego
  // fokus tylko przy faktycznej zmianie snapu: inaczej TalkBack zabierałby użytkownika z odpowiedzi.
  useEffect(() => {
    if (settled.current !== snap) {
      settled.current = snap;
      animateTo(snap);
    }
    if (focusedSnap.current !== snap) {
      focusedSnap.current = snap;
      focusTitle();
    }
  }, [snap, animateTo, focusTitle]);

  const settle = useCallback(
    (target: Target) => {
      if (target === 'closed') return;
      if (target !== settled.current) haptic('snap');
      settled.current = target;
      onSnapChange(target);
    },
    [onSnapChange],
  );

  const close = useCallback(() => animateTo('closed'), [animateTo]);

  // „Wstecz” na Androidzie: krok w tył, jak przeciągnięcie w dół.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (snap === 1) {
        haptic('snap');
        settled.current = 0;
        onSnapChange(0);
        animateTo(0);
      } else {
        close();
      }
      return true;
    });
    return () => sub.remove();
  }, [snap, onSnapChange, animateTo, close]);

  const pan = usePanGesture({
    activeOffsetY: [-sheetLayout.activeOffset, sheetLayout.activeOffset],
    onActivate: () => {
      start.set(y.get());
    },
    onUpdate: (e) => {
      const g = geometry.get();
      const top = g.canExpand ? 0 : g.yPeek;
      const next = start.get() + e.translationY;
      y.set(next < top ? top - rubberband(top - next, g.full) : next);
    },
    onDeactivate: (e) => {
      const g = geometry.get();
      const projected = y.get() + project(e.velocityY);
      // Tylko sąsiednie snapy: z pełnego rzut w dół wraca do diagnozy, nie zamyka od razu.
      const candidates: { target: Target; at: number }[] =
        g.snap === 1
          ? [
              { target: 1, at: 0 },
              { target: 0, at: g.yPeek },
            ]
          : [
              ...(g.canExpand ? [{ target: 1 as Target, at: 0 }] : []),
              { target: 0, at: g.yPeek },
              { target: 'closed', at: g.full },
            ];
      let best = candidates[0];
      for (const c of candidates) if (Math.abs(c.at - projected) < Math.abs(best.at - projected)) best = c;
      animateTo(best.target, e.velocityY);
      scheduleOnRN(settle, best.target);
    },
  });

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: y.get() }],
    opacity: fade.get(),
  }));
  const backdropStyle = useAnimatedStyle(() => {
    const g = geometry.get();
    return {
      opacity: fade.get() * interpolate(y.get(), [g.yPeek, g.full], [1, 0], Extrapolation.CLAMP),
    };
  });

  // Treść ma wysokość widocznej części arkusza, więc stopka zawsze stoi nad dolną krawędzią ekranu.
  const contentHeight = snap === 1 ? full : peekHeight;

  return (
    <View style={StyleSheet.absoluteFill}>
      <Animated.View style={[StyleSheet.absoluteFill, styles.backdrop, backdropStyle]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={close} accessible={false} importantForAccessibility="no" />
      </Animated.View>

      <Animated.View
        accessibilityViewIsModal
        style={[styles.sheet, { top: insets.top, height: full + sheetLayout.overdrag }, shadow.sheet, sheetStyle]}>
        <View style={{ height: contentHeight }}>
          <GestureDetector gesture={pan}>
            <View style={styles.header} collapsable={false}>
              <View style={styles.handle} accessible={false} importantForAccessibility="no" />
              <View style={styles.titleRow}>
                <AppText
                  ref={titleRef}
                  variant={titleVariant}
                  tone={titleVariant === 'title' ? 'primary' : 'secondary'}
                  accessibilityRole="header"
                  style={styles.title}>
                  {title}
                </AppText>
                <IconButton icon="close" label="Zamknij" onPress={close} />
              </View>
            </View>
          </GestureDetector>

          <ScrollView key={snap} style={styles.scroll} contentContainerStyle={styles.content}>
            {/* Przy „Usuń animacje” wejście FadeIn zostawia opacity 0 (Android), więc treść bez animacji. */}
            <Animated.View entering={reduced ? undefined : FadeIn.duration(motion.duration.fade)}>{children}</Animated.View>
          </ScrollView>

          {footer && <View style={[styles.footer, { paddingBottom: insets.bottom + space[3] }]}>{footer}</View>}
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { backgroundColor: colors.backdrop },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
  },
  header: { paddingTop: space[2], paddingHorizontal: layout.screenPadding },
  handle: {
    alignSelf: 'center',
    width: sheetLayout.handle.width,
    height: sheetLayout.handle.height,
    borderRadius: radius.pill,
    backgroundColor: colors.handle,
  },
  // ✕ ma cel 48 dp, a ikona stoi w linii z marginesem treści.
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[2],
    marginRight: -space[3],
  },
  title: { flex: 1 },
  scroll: { flex: 1 },
  content: { paddingHorizontal: layout.screenPadding, paddingBottom: space[6] },
  footer: {
    paddingTop: space[3],
    paddingHorizontal: layout.screenPadding,
    gap: space[2],
    borderTopWidth: 1,
    borderTopColor: colors.hairline,
    backgroundColor: colors.surface,
  },
});
