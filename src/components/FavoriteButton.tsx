import type { CoinId } from '../types';
import { useFavorites } from '../store/favorites';

export default function FavoriteButton({ id }: { id: CoinId }) {
  const favorite = useFavorites(state => state.favorites.includes(id));
  const toggle = useFavorites(state => state.toggle);
  return <button type="button" aria-pressed={favorite} onClick={() => toggle(id)}>{favorite ? 'Quitar favorito' : 'Marcar favorito'}</button>;
}
