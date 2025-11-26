import { API_URL } from "../config";
import { MOCK_MODE, mockLogin, mockVerifyToken } from "./mock";

export interface LoginRequest {
  profile_id: string;
  passcode: string;
}

export interface LoginResponse {
  token: string;
  profile_id: string;
  expires_in: number;
}

export async function login(profileId: string, passcode: string): Promise<LoginResponse> {
  // Mode mock activé
  if (MOCK_MODE) {
    return mockLogin(profileId, passcode);
  }
  
  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profile_id: profileId, passcode }),
    });
    
    if (!res.ok) {
      let errorMessage = "Erreur de connexion";
      try {
        const error = await res.json();
        errorMessage = error.detail || error.message || "Code invalide";
      } catch {
        // Si la réponse n'est pas du JSON, utiliser le message par défaut
        if (res.status === 401) {
          errorMessage = "Code invalide";
        } else if (res.status === 0 || res.status >= 500) {
          errorMessage = "Serveur indisponible. Vérifiez que l'API backend est démarrée.";
        }
      }
      throw new Error(errorMessage);
    }
    
    return await res.json();
  } catch (err) {
    // ⚠️ MODE SIMULATION DÉSACTIVÉ - Pas de fallback vers mock
    if (err instanceof TypeError && err.message.includes("fetch")) {
      throw new Error("API backend non disponible. Veuillez démarrer l'API backend pour utiliser Helix Nexus.");
    }
    throw err;
  }
}

export async function verifyToken(token: string): Promise<boolean> {
  if (MOCK_MODE) {
    return mockVerifyToken(token);
  }
  
  try {
    const res = await fetch(`${API_URL}/auth/verify`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.ok;
  } catch (err) {
    // ⚠️ MODE SIMULATION DÉSACTIVÉ - Pas de fallback vers mock
    console.error("Erreur lors de la vérification du token:", err);
    return false;
  }
}



