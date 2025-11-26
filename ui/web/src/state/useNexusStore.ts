import { create } from "zustand";

export interface NexusEvent {
  orbit: string;
  kind: string;
  payload: Record<string, any>;
  timestamp: number;
}

interface NexusState {
  events: NexusEvent[];
  lastEvent?: NexusEvent;
  pushEvent: (event: NexusEvent) => void;
}

const MAX_EVENTS = 100;

export const useNexusStore = create<NexusState>((set) => ({
  events: [],
  lastEvent: undefined,
  pushEvent: (event) =>
    set((state) => {
      const events = [...state.events, event].slice(-MAX_EVENTS);
      return {
        events,
        lastEvent: event,
      };
    }),
}));
