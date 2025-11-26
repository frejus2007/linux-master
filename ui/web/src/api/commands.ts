import { API_URL } from "../config";
import { MOCK_MODE, mockExecuteCommand } from "./mock";

export interface CommandRequest {
  command: string;
}

export interface CommandResponse {
  output: string;
  status?: string;
  mission_id?: string;
}

export async function executeCommand(command: string): Promise<CommandResponse> {
  if (MOCK_MODE) {
    return mockExecuteCommand(command);
  }
  
  try {
    const res = await fetch(`${API_URL}/command`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ command }),
    });
    if (!res.ok) {
      throw new Error("Erreur lors de l'exécution de la commande");
    }
    return res.json();
  } catch (err) {
    // ⚠️ MODE SIMULATION DÉSACTIVÉ - Pas de fallback vers mock
    throw new Error(`Impossible d'exécuter la commande. API backend non disponible: ${err instanceof Error ? err.message : "Erreur inconnue"}`);
  }
}




