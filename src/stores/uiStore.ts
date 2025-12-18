import { create } from 'zustand';

interface UIStore {
  statusText: string | null;
  showStatus: (text: string) => void;
  hideStatus: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  statusText: null,
  showStatus: (text) => set({ statusText: text }),
  hideStatus: () => set({ statusText: null }),
}));
