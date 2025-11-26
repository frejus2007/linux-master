import { useState } from "react";
import { useClipboardStore } from "../../state/useClipboardStore";
import { useNotificationsStore } from "../../state/useNotificationsStore";

export default function ClipboardWindow() {
  const history = useClipboardStore((state) => state.history);
  const copy = useClipboardStore((state) => state.copy);
  const clear = useClipboardStore((state) => state.clear);
  const addNotification = useNotificationsStore((state) => state.addNotification);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleCopy = (text: string) => {
    copy(text);
    setSelectedIndex(0);
    addNotification({
      title: "Copié",
      message: `${text.length > 50 ? text.slice(0, 50) + "..." : text} a été copié`,
      level: "success",
    });
  };

  const handlePaste = (text: string) => {
    copy(text);
    // Copier dans le presse-papiers du navigateur
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {
        // Fallback si l'API clipboard n'est pas disponible
      });
    }
  };

  return (
    <div className="clipboard-window">
      <div className="window-help-banner">
        <p>
          💡 <strong>Presse-papiers:</strong> Historique des éléments copiés. 
          Cliquez sur un élément pour le copier à nouveau, double-cliquez pour le coller.
        </p>
      </div>

      <div className="clipboard-toolbar">
        <h4>📋 Presse-papiers</h4>
        <button onClick={clear} className="btn-clear" disabled={history.length === 0}>
          🗑️ Effacer
        </button>
      </div>

      <div className="clipboard-content">
        {history.length === 0 ? (
          <div className="clipboard-empty">
            <p>📭 Presse-papiers vide</p>
            <small>Copiez du texte depuis n'importe quelle application pour le voir apparaître ici</small>
          </div>
        ) : (
          <div className="clipboard-list">
            {history.map((item, idx) => (
              <div
                key={idx}
                className={`clipboard-item ${selectedIndex === idx ? "selected" : ""}`}
                onClick={() => {
                  setSelectedIndex(idx);
                  handleCopy(item);
                }}
                onDoubleClick={() => handlePaste(item)}
              >
                <div className="clipboard-item-header">
                  <span className="clipboard-index">#{idx + 1}</span>
                  <span className="clipboard-time">
                    {new Date().toLocaleTimeString()}
                  </span>
                </div>
                <div className="clipboard-item-content">
                  {item.length > 200 ? (
                    <>
                      <pre>{item.slice(0, 200)}...</pre>
                      <small className="clipboard-truncated">
                        ({item.length} caractères - cliquer pour voir tout)
                      </small>
                    </>
                  ) : (
                    <pre>{item}</pre>
                  )}
                </div>
                <div className="clipboard-item-actions">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopy(item);
                    }}
                    className="btn-copy-small"
                    title="Copier"
                  >
                    📋 Copier
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePaste(item);
                    }}
                    className="btn-paste-small"
                    title="Coller"
                  >
                    📄 Coller
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="clipboard-footer">
        <span>{history.length} élément(s) dans l'historique</span>
        <small>Raccourci: Ctrl+C pour copier, Ctrl+V pour coller</small>
      </div>
    </div>
  );
}


