import { create } from "zustand";

type ThemeMode = "neon" | "stealth";
type OpsecLevel = "stealth" | "balanced" | "aggressive";

export interface Profile {
  id: string;
  name: string;
  lastLogin: number;
}

interface PreferencesState {
  theme: ThemeMode;
  opsecLevel: OpsecLevel;
  profiles: Profile[];
  activeProfile?: string;
  setTheme: (theme: ThemeMode) => void;
  setOpsecLevel: (level: OpsecLevel) => void;
  addProfile: (name: string) => void;
  selectProfile: (id: string) => void;
}

const STORAGE_KEY = "helix-preferences";

const load = (): Omit<
  PreferencesState,
  "setTheme" | "setOpsecLevel" | "addProfile" | "selectProfile"
> => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw)
    return {
      theme: "neon",
      opsecLevel: "stealth",
      profiles: [
        { id: "spectre", name: "Spectre", lastLogin: Date.now() },
      ],
      activeProfile: "spectre",
    };
  try {
    const parsed = JSON.parse(raw);
    return {
      theme: parsed.theme ?? "neon",
      opsecLevel: parsed.opsecLevel ?? "stealth",
      profiles:
        parsed.profiles ??
        [{ id: "spectre", name: "Spectre", lastLogin: Date.now() }],
      activeProfile:
        parsed.activeProfile ?? parsed.profiles?.[0]?.id ?? "spectre",
    };
  } catch {
    return {
      theme: "neon",
      opsecLevel: "stealth",
      profiles: [
        { id: "spectre", name: "Spectre", lastLogin: Date.now() },
      ],
      activeProfile: "spectre",
    };
  }
};

const persist = (state: PreferencesState) => {
  const data = JSON.stringify({
    theme: state.theme,
    opsecLevel: state.opsecLevel,
    profiles: state.profiles,
    activeProfile: state.activeProfile,
  });
  localStorage.setItem(STORAGE_KEY, data);
};

export const usePreferencesStore = create<PreferencesState>((set, get) => ({
  ...load(),
  setTheme: (theme) => {
    set({ theme });
    persist(get());
  },
  setOpsecLevel: (opsecLevel) => {
    set({ opsecLevel });
    persist(get());
  },
  addProfile: (name) => {
    set((state) => {
      const id = `${name.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`;
      const profiles = [
        ...state.profiles,
        { id, name, lastLogin: Date.now() },
      ];
      const next = { ...state, profiles, activeProfile: id };
      persist(next);
      return next;
    });
  },
  selectProfile: (id) => {
    set((state) => {
      const profiles = state.profiles.map((profile) =>
        profile.id === id ? { ...profile, lastLogin: Date.now() } : profile,
      );
      const next = { ...state, profiles, activeProfile: id };
      persist(next);
      return next;
    });
  },
}));

