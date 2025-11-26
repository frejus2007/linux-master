import { useEffect } from "react";
import { useModalStore, ModalType } from "../state/useModalStore";

export default function Modal() {
  const modals = useModalStore((state) => state.modals);
  const closeModal = useModalStore((state) => state.closeModal);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && modals.length > 0) {
        const lastModal = modals[modals.length - 1];
        if (lastModal.onCancel) {
          lastModal.onCancel();
        } else {
          closeModal(lastModal.id);
        }
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [modals, closeModal]);

  if (modals.length === 0) return null;

  return (
    <>
      {modals.map((modal) => (
        <ModalOverlay key={modal.id} modal={modal} />
      ))}
    </>
  );
}

function ModalOverlay({ modal }: { modal: ReturnType<typeof useModalStore.getState>["modals"][0] }) {
  const closeModal = useModalStore((state) => state.closeModal);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      if (modal.onCancel) {
        modal.onCancel();
      } else {
        closeModal(modal.id);
      }
    }
  };

  const icons: Record<ModalType, string> = {
    alert: "ℹ️",
    confirm: "❓",
    info: "ℹ️",
    warning: "⚠️",
    error: "❌",
  };

  const colors: Record<ModalType, string> = {
    alert: "#7efcf7",
    confirm: "#b455ff",
    info: "#7efcf7",
    warning: "#ffa500",
    error: "#ff5f6d",
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-container">
        <div
          className={`modal modal-${modal.type}`}
          style={{ borderTopColor: colors[modal.type] }}
        >
          <div className="modal-header">
            <span className="modal-icon">{icons[modal.type]}</span>
            <h3 className="modal-title">{modal.title}</h3>
          </div>
          <div className="modal-body">
            <p>{modal.message}</p>
          </div>
          <div className="modal-footer">
            {modal.onCancel && (
              <button
                className="modal-btn modal-btn-cancel"
                onClick={modal.onCancel}
              >
                {modal.cancelText || "Annuler"}
              </button>
            )}
            {modal.onConfirm && (
              <button
                className="modal-btn modal-btn-confirm"
                onClick={modal.onConfirm}
                style={{ backgroundColor: colors[modal.type] + "40" }}
              >
                {modal.confirmText || "OK"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

