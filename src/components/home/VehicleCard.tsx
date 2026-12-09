import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Illustration } from '@/components/ui/Icon';
import { space } from '@/constants/theme';
import { formatKm } from '@/lib/format';
import type { Vehicle } from '@/types/domain';

/** Pasek auta (CONCEPT §4.1). Przebieg z „~”, dopóki kierowca go nie potwierdzi. */
export function VehicleCard({ vehicle, km, estimated }: { vehicle: Vehicle; km: number; estimated: boolean }) {
  const mileage = formatKm(km, estimated);
  return (
    <Card
      style={styles.card}
      accessible
      accessibilityLabel={`${vehicle.displayName}, ${vehicle.year}, ${vehicle.engine}, przebieg ${estimated ? 'około ' : ''}${formatKm(km)}`}>
      <Illustration name="car" size={52} />
      <View style={styles.text}>
        <AppText variant="heading">{vehicle.displayName}</AppText>
        <AppText variant="caption" tone="secondary" style={styles.num}>
          {vehicle.year} · {vehicle.engine} · {mileage}
        </AppText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: space[3], padding: space[3], paddingRight: space[4] },
  text: { flex: 1, minWidth: 0 },
  num: { fontVariant: ['tabular-nums'] },
});
