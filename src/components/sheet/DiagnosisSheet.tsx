import { useState } from 'react';
import { AccessibilityInfo, Linking, Share, StyleSheet, View } from 'react-native';

import { AddToCartButton } from '@/components/parts/AddToCartButton';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { STATUS_LABEL } from '@/components/ui/StatusIcon';
import { space } from '@/constants/theme';
import { largeTextStyles, useLargeText } from '@/hooks/use-large-text';
import { driveContext, findPartForCategory, findRepair, findSymptom, serviceRules, vehicle } from '@/data';
import { useAppState } from '@/lib/app-state';
import { diagnose, topCause } from '@/lib/diagnosis';
import { formatPercent, lowerFirst } from '@/lib/format';
import { haptic } from '@/lib/haptics';
import { mechanicMessage } from '@/lib/share';
import { serviceStatus } from '@/lib/service';
import type { Diagnosis } from '@/types/diagnosis';
import type { PartVariant, ReplacedAnswer } from '@/types/domain';
import type { SheetRequest } from '@/types/sheet';

import { BottomSheet, type SheetSnap } from './BottomSheet';
import { DiagnosisStage } from './DiagnosisStage';
import { ReplaceStage } from './ReplaceStage';
import { ServiceStage } from './ServiceStage';

/** Bez backendu: „Znajdź warsztat” otwiera wyszukiwanie w mapach (prototyp). */
const WORKSHOP_SEARCH = 'https://www.google.com/maps/search/?api=1&query=warsztat%20samochodowy%20hybryda';

type Props = { request: SheetRequest; onClosed: () => void };

/**
 * Jeden drawer dla diagnozy objawu i pozycji serwisowej (CONCEPT §6). Treść liczona z danych
 * i stanu aplikacji: odpowiedź, korekta „Wymieniałeś go już?” i przebieg przeliczają widok na żywo.
 */
export function DiagnosisSheet({ request, onClosed }: Props) {
  const { state, dispatch } = useAppState();
  const [snap, setSnap] = useState<SheetSnap>(0);
  const [variantId, setVariantId] = useState<string>();
  const large = useLargeText();

  // ── Dane etapu 1 ──
  let title: string;
  let topLine: string;
  let diagnosis: Diagnosis | undefined;
  let repairId: string | undefined;
  let stage1: React.ReactNode;

  if (request.kind === 'diagnosis') {
    const symptom = findSymptom(request.symptomId);
    if (!symptom) return null;
    diagnosis = diagnose(symptom, state.answers[symptom.id]);
    const top = topCause(diagnosis);
    title = diagnosis.title;
    topLine = `${diagnosis.title} · ${lowerFirst(top.label)} ~${formatPercent(top.probability)}`;
    repairId = diagnosis.repairId;
    const d = diagnosis;
    stage1 = (
      <DiagnosisStage
        diagnosis={d}
        onAnswer={(answerId) => {
          const next = diagnose(symptom, answerId);
          dispatch({ type: 'answer', symptomId: symptom.id, answerId });
          // Jedna haptyka na akcję: „Nie jedź” ma pierwszeństwo przed zwykłym wyborem.
          haptic(next.urgency === 'stop' ? 'doNotDrive' : 'select');
          const t = topCause(next);
          AccessibilityInfo.announceForAccessibility(
            next.urgency === 'stop'
              ? `${next.stopMessage?.title ?? 'Nie jedź'}. ${next.stopMessage?.body ?? ''}`
              : `Przeliczone. Najpewniej ${lowerFirst(t.label)}, ${formatPercent(t.probability)}`,
          );
        }}
      />
    );
  } else {
    const rule = serviceRules.find((r) => r.id === request.itemId);
    if (!rule) return null;
    const status = serviceStatus(rule, {
      vehicle,
      mileageKm: state.mileage.km,
      today: driveContext.today,
      replaced: state.replaced,
    });
    title = rule.title;
    topLine = `${rule.title} · serwis planowy`;
    repairId = rule.repairId;
    stage1 = (
      <ServiceStage
        rule={rule}
        status={status}
        replaced={state.replaced[rule.id]}
        onReplaced={(answer: ReplacedAnswer) => {
          dispatch({ type: 'setReplaced', itemId: rule.id, answer });
          haptic('select');
          const next = serviceStatus(rule, {
            vehicle,
            mileageKm: state.mileage.km,
            today: driveContext.today,
            replaced: { ...state.replaced, [rule.id]: answer },
          });
          AccessibilityInfo.announceForAccessibility(`${STATUS_LABEL[next.urgency]}. ${next.detail}`);
        }}
      />
    );
  }

  // ── Etap 2: naprawa i część (tylko gdy wolno kupić) ──
  const stop = diagnosis?.urgency === 'stop';
  const repair = findRepair(repairId);
  const part = repair ? findPartForCategory(repair.partCategory) : undefined;
  const canExpand = !stop && !!repair && !!part;
  const variant: PartVariant | undefined =
    part &&
    (part.variants.find((v) => v.id === variantId) ??
      part.variants.find((v) => v.tier === 'recommended') ??
      part.variants[0]);

  const expand = () => {
    haptic('snap');
    setSnap(1);
  };

  const share = () =>
    Share.share({
      message: mechanicMessage({
        vehicle,
        mileageKm: state.mileage.km,
        title,
        diagnosis,
        variant,
      }),
    }).catch(() => {});

  const findWorkshop = () => Linking.openURL(WORKSHOP_SEARCH).catch(() => {});
  const disclaimer = (withPrices: boolean) => (
    <AppText variant="caption" tone="secondary" style={styles.center}>
      Adam to asystent AI. Rekomendacje nie zastępują oceny mechanika.{withPrices ? ' Ceny przykładowe.' : ''}
    </AppText>
  );

  let footer: React.ReactNode;
  if (snap === 1 && variant) {
    footer = (
      <>
        <View style={[styles.row, large && largeTextStyles.stack]}>
          <Button
            label="Pokaż mechanikowi"
            icon="share"
            iconPosition="start"
            size="large"
            onPress={share}
            style={large ? undefined : styles.flex}
          />
          <View style={large ? undefined : styles.flex}>
            <AddToCartButton name={variant.name} primary label="Dodaj do koszyka" />
          </View>
        </View>
        {disclaimer(true)}
      </>
    );
  } else if (stop) {
    footer = (
      <Button
        variant="primary"
        size="large"
        label="Znajdź warsztat albo pomoc drogową"
        accessibilityHint="Otwiera mapę z warsztatami w pobliżu"
        onPress={findWorkshop}
      />
    );
  } else if (canExpand) {
    footer = <Button label="Jeśli trzeba wymienić" icon="chevron-up" size="large" onPress={expand} />;
  } else if (diagnosis && repair) {
    // Naprawa bez części do kupienia (np. kontrolka: odczyt błędu w warsztacie). Bez stopki kierowca
    // nie miałby żadnej akcji, choć treść każe jechać do warsztatu. Jedna główna akcja: warsztat.
    footer = (
      <>
        <View style={[styles.row, large && largeTextStyles.stack]}>
          <Button
            label="Pokaż mechanikowi"
            icon="share"
            iconPosition="start"
            size="large"
            onPress={share}
            style={large ? undefined : styles.flex}
          />
          <Button
            variant="primary"
            size="large"
            label="Znajdź warsztat"
            accessibilityHint="Otwiera mapę z warsztatami w pobliżu"
            onPress={findWorkshop}
            style={large ? undefined : styles.flex}
          />
        </View>
        {disclaimer(false)}
      </>
    );
  }

  return (
    <BottomSheet
      title={snap === 1 ? topLine : title}
      titleVariant={snap === 1 ? 'captionStrong' : 'title'}
      snap={snap}
      canExpand={canExpand}
      onSnapChange={setSnap}
      onClosed={onClosed}
      footer={footer}>
      {snap === 1 && repair && part && variant ? (
        <ReplaceStage
          repair={repair}
          part={part}
          variant={variant}
          onVariant={(v) => {
            haptic('select');
            setVariantId(v.id);
          }}
        />
      ) : (
        stage1
      )}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space[2] },
  flex: { flex: 1 },
  center: { textAlign: 'center' },
});
