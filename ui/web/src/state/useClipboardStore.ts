import { create } from "zustand";

interface ClipboardState {
  content: string;
  history: string[];
  copy: (text: string) => void;
  paste: () => string;
  clear: () => void;
  getHistory: () => string[];
}

const MAX_HISTORY = 20;

export const useClipboardStore = create<ClipboardState>((set, get) => ({
  content: "",
  history: [],
  copy: (text: string) => {
    if (!text || text.trim() === "") return;
    
    // Copier dans le presse-papiers du navigateur
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {
        // Fallback si l'API clipboard n'est pas disponible
        console.warn("Clipboard API non disponible");
      });
    }
    
    set((state) => {
      const newHistory = [text, ...state.history.filter((item) => item !== text)].slice(0, MAX_HISTORY);
      return {
        content: text,
        history: newHistory,
      };
    });
  },
  paste: () => {
    return get().content;
  },
  clear: () => {
    set({ content: "", history: [] });
  },
  getHistory: () => {
    return get().history;
  },
}));







