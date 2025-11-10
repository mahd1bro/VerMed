/**
 * Global state management using Zustand
 * Manages session state and recent lookups
 */

import { create } from 'zustand';
import { ProductLookup } from '../types';
import {
  getRecentLookups,
  saveRecentLookups,
  cacheProductLookup,
} from '../services/cache';

interface AppState {
  isOnline: boolean;
  recentLookups: ProductLookup[];
  setOnlineStatus: (status: boolean) => void;
  addLookup: (lookup: ProductLookup) => void;
  loadRecent: () => Promise<void>;
  clearRecent: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  isOnline: true,
  recentLookups: [],

  setOnlineStatus: (status: boolean) => set({ isOnline: status }),

  addLookup: async (lookup: ProductLookup) => {
    const current = get().recentLookups;
    const updated = [lookup, ...current.filter(l => l.id !== lookup.id)].slice(
      0,
      20
    );
    set({ recentLookups: updated });
    await saveRecentLookups(updated);
    await cacheProductLookup(lookup);
  },

  loadRecent: async () => {
    const lookups = await getRecentLookups();
    set({ recentLookups: lookups });
  },

  clearRecent: async () => {
    set({ recentLookups: [] });
    await saveRecentLookups([]);
  },
}));
