import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { HomeHeader } from '@/components/home/HomeHeader';
import { PartsMode } from '@/components/home/PartsMode';
import { SymptomMode } from '@/components/home/SymptomMode';
import { VehicleCard } from '@/components/home/VehicleCard';
import { DiagnosisSheet } from '@/components/sheet/DiagnosisSheet';
import { Screen } from '@/components/ui/Screen';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { space } from '@/constants/theme';
import { driveContext, vehicle } from '@/data';
import { useAppState } from '@/lib/app-state';
import type { HomeMode } from '@/lib/storage';
import type { SheetRequest } from '@/types/sheet';

const MODES: { value: HomeMode; label: string }[] = [
  { value: 'symptom', label: 'Coś się dzieje' },
  { value: 'parts', label: 'Szukam części' },
];

/** Ekran główny (CONCEPT §4): pasek auta, przełącznik trybu, treść trybu i drawer diagnozy. */
export default function HomeScreen() {
  const { state, dispatch } = useAppState();
  const [sheet, setSheet] = useState<SheetRequest | null>(null);

  // Zamknięcie diagnozy zapisuje „Ostatnią diagnozę” (karta na górze ekranu, CONCEPT §4.3).
  const closeSheet = () => {
    if (sheet?.kind === 'diagnosis')
      dispatch({
        type: 'finishDiagnosis',
        symptomId: sheet.symptomId,
        at: driveContext.today,
      });
    setSheet(null);
  };

  return (
    <View style={styles.root}>
      {/* Gdy drawer jest otwarty, czytnik ekranu nie widzi ekranu pod spodem. */}
      <View style={styles.root} importantForAccessibility={sheet ? 'no-hide-descendants' : 'auto'}>
        <Screen>
          <HomeHeader cartCount={state.cartCount} />
          <View style={styles.vehicle}>
            <VehicleCard vehicle={vehicle} km={state.mileage.km} estimated={state.mileage.status === 'unconfirmed'} />
          </View>
          <View style={styles.modes}>
            <SegmentedControl
              options={MODES}
              value={state.mode}
              onChange={(mode) => dispatch({ type: 'setMode', mode })}
              accessibilityLabel="Tryb ekranu"
            />
          </View>
          {state.mode === 'symptom' ? <SymptomMode onOpen={setSheet} /> : <PartsMode />}
        </Screen>
      </View>
      {sheet && <DiagnosisSheet request={sheet} onClosed={closeSheet} />}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  vehicle: { marginTop: space[2] },
  modes: { marginTop: space[4] },
});
