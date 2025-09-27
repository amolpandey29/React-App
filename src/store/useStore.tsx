import { create } from "zustand";

interface StoreState {
  selectedItem: number;
  setSelectedItem: (item: number) => void;
}

export const useStore = create<StoreState>((set) => ({
  selectedItem: 1, // default to Item 1
  setSelectedItem: (item) => set({ selectedItem: item }),
}));
