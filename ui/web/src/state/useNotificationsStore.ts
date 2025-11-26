import { create } from "zustand";
import type { NexusEvent } from "./useNexusStore";

export interface NotificationAction {
  label: string;
  action: () => void;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: number;
  orbit?: string;
  level?: "info" | "warning" | "success" | "error";
  actions?: NotificationAction[];
}

interface NotificationState {
  items: NotificationItem[];
  isOpen: boolean;
  toggle: () => void;
  addFromEvent: (event: NexusEvent) => void;
  addNotification: (notification: Omit<NotificationItem, "id" | "timestamp">) => void;
  dismiss: (id: string) => void;
  dismissAll: () => void;
}

const formatMessage = (event: NexusEvent): NotificationItem | null => {
  const base: Omit<NotificationItem, "id"> = {
    orbit: event.orbit,
    timestamp: event.timestamp,
    level: "info",
    title: "",
    message: "",
  };
  switch (event.kind) {
    case "plan":
      return {
        ...base,
        title: "Nouveau plan IA",
        message: `Plan ${event.payload.plan_id} généré (${event.payload.scope})`,
      };
    case "plan-status":
      return {
        ...base,
        title: "Statut plan mis à jour",
        message: `Plan ${event.payload.plan_id} → ${event.payload.status}`,
      };
    case "plan-step":
      return {
        ...base,
        title: `Étape ${event.payload.phase}`,
        message: `Plan ${event.payload.plan_id} : ${event.payload.status ?? "running"}`,
      };
    case "plan-complete":
      return {
        ...base,
        title: "Plan complété",
        message: `Plan ${event.payload.plan_id} terminé`,
        level: "success",
        actions: [
          {
            label: "Voir",
            action: () => {
              // Will be handled by NotificationCenter
            },
          },
        ],
      };
    case "plan-log":
      return {
        ...base,
        title: "Journal plan",
        message: String(event.payload.message ?? ""),
      };
    default:
      return null;
  }
};

export const useNotificationsStore = create<NotificationState>((set) => ({
  items: [],
  isOpen: false,
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
  addFromEvent: (event) =>
    set((state) => {
      const formatted = formatMessage(event);
      if (!formatted) return state;
      const id = `${event.timestamp}-${Math.random().toString(36).slice(2, 5)}`;
      const item: NotificationItem = {
        id,
        ...formatted,
      };
      return {
        items: [item, ...state.items].slice(0, 50),
      };
    }),
  addNotification: (notification) =>
    set((state) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
      const item: NotificationItem = {
        id,
        timestamp: Date.now(),
        ...notification,
      };
      return {
        items: [item, ...state.items].slice(0, 50),
      };
    }),
  dismiss: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),
  dismissAll: () => set({ items: [] }),
}));


