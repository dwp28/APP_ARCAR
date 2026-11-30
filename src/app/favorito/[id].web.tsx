import { useLocalSearchParams } from 'expo-router';
import { FavoriteScreen } from '@/prototype/FavoriteScreen';
export default function Screen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <FavoriteScreen id={id} />;
}
