import { router } from 'expo-router';
import { Image } from 'expo-image';
import { useState } from 'react';
import { Alert, Pressable, View } from 'react-native';
import { Button, Copy, Heading, Screen, styles } from '@/components/ui';
import { ParkingCard } from '@/components/ParkingCard';
import { useParking } from '@/features/parking/context';
import { colors } from '@/theme/tokens';

export default function Favorites() {
  const { state, dispatch } = useParking();
  const [editing, setEditing] = useState(false);
  const favorites = state.spaces.filter(p => state.favorites.includes(p.id));
  const confirmRemoval = (id: string, name: string) => {
    Alert.alert('¿Seguro que quieres eliminar la plaza?', `Se quitará «${name}» de tus favoritos.`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => {
        dispatch({ type: 'remove-favorite', id });
        if (favorites.length === 1) setEditing(false);
      } },
    ], { cancelable: true });
  };
  return <Screen>
    <View style={styles.row}>
      <Heading>Tus favoritos</Heading>
      {!!favorites.length && <Pressable accessibilityRole="button" onPress={() => setEditing(!editing)} style={{ paddingVertical: 12 }}>
        <Copy style={{ color: colors.primary }}>{editing ? 'Hecho' : 'Editar'}</Copy>
      </Pressable>}
    </View>
    {favorites.length ? favorites.map(p => {
      const name = p.kind === 'street' ? p.address : p.name;
      return <View key={p.id} style={styles.row}>
        <View style={{ flex: 1 }} pointerEvents={editing ? 'none' : 'auto'} accessibilityElementsHidden={editing}
          importantForAccessibility={editing ? 'no-hide-descendants' : 'auto'}>
          <ParkingCard space={p} />
        </View>
        {editing && <Pressable accessibilityRole="button" accessibilityLabel={`Eliminar ${name} de favoritos`}
          onPress={() => confirmRemoval(p.id, name)}
          style={{ padding: 11, backgroundColor: '#ffebed', borderRadius: 14 }}>
          <Image source={require('../../../assets/figma/Trash.svg')} style={{ width: 22, height: 22 }} />
        </Pressable>}
      </View>;
    }) : <>
      <Copy>Guarda una plaza desde su ficha para encontrarla aquí.</Copy>
      <Button title="Explorar plazas" onPress={() => router.push('/mapa')} />
    </>}
  </Screen>;
}
