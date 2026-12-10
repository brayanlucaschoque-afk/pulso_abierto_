import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CoinId } from '../types';
type FavoritesState = { favorites: CoinId[]; toggle: (id: CoinId) => void };
export const useFavorites = create<FavoritesState>()(persist(
  (set) => ({ favorites: [], toggle: (id) => set(state => ({ favorites: state.favorites.includes(id) ? state.favorites.filter(item => item !== id) : [...state.favorites, id] })) }),
  { name: 'pulso-abierto-favoritos', partialize: state => ({ favorites: state.favorites }) }
));
