import { create } from "zustand";

interface OverlayState {
  commandPaletteOpen: boolean;
  globalSearchOpen: boolean;
  modalOpen: boolean;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  toggleCommandPalette: () => void;
  openGlobalSearch: () => void;
  closeGlobalSearch: () => void;
  toggleGlobalSearch: () => void;
  openModal: () => void;
  closeModal: () => void;
  closeAll: () => void;
}

export const useOverlayStore = create<OverlayState>((set) => ({
  commandPaletteOpen: false,
  globalSearchOpen: false,
  modalOpen: false,
  openCommandPalette: () => set({ commandPaletteOpen: true }),
  closeCommandPalette: () => set({ commandPaletteOpen: false }),
  toggleCommandPalette: () => set((state) => ({ commandPaletteOpen: !state.commandPaletteOpen })),
  openGlobalSearch: () => set({ globalSearchOpen: true }),
  closeGlobalSearch: () => set({ globalSearchOpen: false }),
  toggleGlobalSearch: () => set((state) => ({ globalSearchOpen: !state.globalSearchOpen })),
  openModal: () => set({ modalOpen: true }),
  closeModal: () => set({ modalOpen: false }),
  closeAll: () => set({ commandPaletteOpen: false, globalSearchOpen: false, modalOpen: false }),
}));






