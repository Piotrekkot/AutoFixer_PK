import { View } from 'react-native';

import { driveContext, serviceRules, symptoms, vehicle } from '@/data';
import { useAppState } from '@/lib/app-state';
import { serviceItems, serviceSummary } from '@/lib/service';
import type { SheetRequest } from '@/types/sheet';

import { LastDiagnosisCard } from './LastDiagnosisCard';
import { MileageCheck } from './MileageCheck';
import { SeasonalChips } from './SeasonalChips';
import { ServiceSection } from './ServiceSection';
import { SymptomInput } from './SymptomInput';

/** Tryb „Coś się dzieje” (mocki Home i HomeAfter). */
export function SymptomMode({ onOpen }: { onOpen: (request: SheetRequest) => void }) {
  const { state, dispatch } = useAppState();
  const { lastDiagnosis } = state;

  const items = serviceItems(serviceRules, {
    vehicle,
    mileageKm: state.mileage.km,
    today: driveContext.today,
    replaced: state.replaced,
  });
  const summary = serviceSummary(items, vehicle, driveContext.today);
  const openSymptom = (symptomId: string) => onOpen({ kind: 'diagnosis', symptomId });

  return (
    <View>
      {lastDiagnosis && (
        <LastDiagnosisCard
          last={lastDiagnosis}
          today={driveContext.today}
          onReopen={() => openSymptom(lastDiagnosis.symptomId)}
          onOutcome={(outcome) => dispatch({ type: 'diagnosisOutcome', outcome })}
        />
      )}
      <SymptomInput compact={!!lastDiagnosis} onSymptom={openSymptom} />
      <SeasonalChips
        symptoms={symptoms}
        context={driveContext}
        excludeId={lastDiagnosis?.symptomId}
        onSelect={openSymptom}
      />
      <ServiceSection items={items} summary={summary} onOpen={(itemId) => onOpen({ kind: 'service', itemId })} />
      <MileageCheck
        mileage={state.mileage}
        minKm={vehicle.lastInspection.km}
        onConfirm={() => dispatch({ type: 'confirmMileage' })}
        onCorrect={(km) => dispatch({ type: 'correctMileage', km })}
      />
    </View>
  );
}
