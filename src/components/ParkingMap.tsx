import MapView, { Marker, Polyline } from 'react-native-maps';
import { StyleSheet, View } from 'react-native';
import { chargingAvailability, chargingSummary, Parking } from '@/features/parking/model';
import { colors } from '@/theme/tokens';
import { Copy } from './ui';

export type ParkingMapProps = { spaces: Parking[]; onSelect: (id: string) => void; route?: { latitude: number; longitude: number }[] };
export default function ParkingMap({ spaces, onSelect, route }: ParkingMapProps) {
  return <View style={{ height: 230, borderRadius: 18, overflow: 'hidden' }}>
    <MapView style={StyleSheet.absoluteFill} initialRegion={{ latitude: 40.4207, longitude: -3.7035, latitudeDelta: 0.008, longitudeDelta: 0.008 }}>
      {spaces.map(p => {
        const charging = p.kind === 'charging' ? chargingSummary(p) : null;
        return <Marker key={p.id} coordinate={{ latitude: p.latitude, longitude: p.longitude }} title={p.name}
          description={charging ? `${charging.bays} · ${charging.connectors}` : `${p.availability === 'available' ? 'Libre' : 'Ocupada'} · Datos simulados`}
          pinColor={p.availability === 'available' ? colors.success : colors.danger} onPress={() => onSelect(p.id)}>
          {p.kind === 'charging' && <View style={styles.chargingPin}><Copy style={styles.chargingText}>⚡︎ {chargingAvailability(p).freeSpaces}</Copy></View>}
        </Marker>;
      })}
      {route && <Polyline coordinates={route} strokeColor={colors.primary} strokeWidth={5} />}
    </MapView>
  </View>;
}

const styles = StyleSheet.create({
  chargingPin: { backgroundColor: colors.charging, paddingHorizontal: 7, paddingVertical: 3, borderColor: colors.surface, borderRadius: 9, borderWidth: 2 },
  chargingText: { color: colors.surface, fontSize: 14 },
});
