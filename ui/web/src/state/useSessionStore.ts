import { create } from "zustand";
import { login as apiLogin } from "../api/auth";

type SessionStatus = "locked" | "loading" | "authenticated" | "error";

interface SessionState {
  status: SessionStatus;
  token?: string;
  profileId?: string;
  expiresAt?: number;
  error?: string;
  lastActivity?: number;
  login: (profileId: string, passcode: string) => Promise<void>;
  logout: () => void;
  touch: () => void;
}

const MIN_PASSCODE_LENGTH = 4;

export const useSessionStore = create<SessionState>((set) => ({
  status: "locked",
  error: undefined,
  login: async (profileId: string, passcode: string) => {
    set({ status: "loading", error: undefined });
    try {
      if (!profileId) {
        throw new Error("Veuillez sélectionner un profil");
      }
      if (passcode.trim().length < MIN_PASSCODE_LENGTH) {
        throw new Error("Code trop court (minimum 4 caractères)");
      }
      const response = await apiLogin(profileId, passcode);
      const expiresAt = Date.now() + response.expires_in * 1000;
      set({
        status: "authenticated",
        token: response.token,
        profileId: response.profile_id,
        expiresAt,
        lastActivity: Date.now(),
        error: undefined,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Erreur de connexion";
      console.error("Login error:", err);
      set({
        status: "error",
        error: errorMessage,
      });
      setTimeout(() => set({ status: "locked", error: undefined }), 3000);
    }
  },
  logout: () => {
    set({
      status: "locked",
      token: undefined,
      profileId: undefined,
      expiresAt: undefined,
      lastActivity: undefined,
      error: undefined,
    });
  },
  touch: () => {
    set((state) => {
      if (state.status !== "authenticated") return state;
      return { ...state, lastActivity: Date.now() };
    });
  },
}));

