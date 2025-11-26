import { API_URL } from "../config";

export interface EventPayload {
  orbit: string;
  kind: string;
  payload: Record<string, any>;
}

export async function pushEvent(event: EventPayload): Promise<void> {
  const res = await fetch(`${API_URL}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(event),
  });
  if (!res.ok) {
    throw new Error("Erreur lors de l'envoi de l'événement");
  }
}














