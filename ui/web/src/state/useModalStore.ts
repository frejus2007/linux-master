import { create } from "zustand";

export type ModalType = "alert" | "confirm" | "info" | "warning" | "error";

export interface Modal {
  id: string;
  type: ModalType;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

interface ModalState {
  modals: Modal[];
  showModal: (modal: Omit<Modal, "id">) => string;
  closeModal: (id: string) => void;
  alert: (title: string, message: string) => Promise<void>;
  confirm: (title: string, message: string) => Promise<boolean>;
}

export const useModalStore = create<ModalState>((set, get) => ({
  modals: [],
  showModal: (modal) => {
    const id = `modal-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    set((state) => ({
      modals: [...state.modals, { ...modal, id }],
    }));
    return id;
  },
  closeModal: (id) =>
    set((state) => ({
      modals: state.modals.filter((m) => m.id !== id),
    })),
  alert: async (title, message) => {
    return new Promise((resolve) => {
      const id = get().showModal({
        type: "alert",
        title,
        message,
        confirmText: "OK",
        onConfirm: () => {
          get().closeModal(id);
          resolve();
        },
      });
    });
  },
  confirm: async (title, message) => {
    return new Promise((resolve) => {
      const id = get().showModal({
        type: "confirm",
        title,
        message,
        confirmText: "Confirmer",
        cancelText: "Annuler",
        onConfirm: () => {
          get().closeModal(id);
          resolve(true);
        },
        onCancel: () => {
          get().closeModal(id);
          resolve(false);
        },
      });
    });
  },
}));

