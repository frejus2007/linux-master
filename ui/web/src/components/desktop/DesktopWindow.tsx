import { PropsWithChildren, useRef, useState, useEffect } from "react";
import {
  DesktopWindow as DesktopWindowType,
  useDesktopStore,
} from "../../state/useDesktopStore";
import useWindowDrag from "./useWindowDrag";
import useWindowResize from "./useWindowResize";

// Apps permanentes (pour le style visuel uniquement - toutes les fenêtres peuvent être fermées)
const permanentAppIds: DesktopWindowType["appId"][] = ["terminal", "recon", "exploit", "ai"];

interface Props extends PropsWithChildren {
  win: DesktopWindowType;
  onClose: () => void;
  onFocus: () => void;
}

export default function DesktopWindow({
  win,
  onClose,
  onFocus,
  children,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const updateWindow = useDesktopStore((state) => state.updateWindow);
  const minimizeWindow = useDesktopStore((state) => state.minimizeWindow);
  const maximizeWindow = useDesktopStore((state) => state.maximizeWindow);
  const restoreWindow = useDesktopStore((state) => state.restoreWindow);
  const constrain = useDesktopStore((state) => state.constrainWithinBounds);
  const snapWindow = useDesktopStore((state) => state.snapWindow);
  const bringToFront = useDesktopStore((state) => state.bringToFront);
  const sendToBack = useDesktopStore((state) => state.sendToBack);
  const getWindowConstraints = useDesktopStore((state) => state.getWindowConstraints);
  
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  
  const handleMinimize = () => {
    minimizeWindow(win.id);
  };

  const handleMaximize = () => {
    if (win.isMaximized) {
      restoreWindow(win.id);
    } else {
      maximizeWindow(win.id);
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  useEffect(() => {
    if (!contextMenu) return;
    const handleClick = () => setContextMenu(null);
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, [contextMenu]);

  // Les hooks doivent toujours être appelés, mais ils vérifieront eux-mêmes l'état
  useWindowDrag(ref, win, updateWindow, constrain, maximizeWindow, restoreWindow, snapWindow, getWindowConstraints);
  useWindowResize(ref, win, updateWindow, constrain);

  const style = {
    left: win.isMinimized ? "-9999px" : `${win.position.x}px`,
    top: win.isMinimized ? "-9999px" : `${win.position.y}px`,
    width: `${win.size.w}px`,
    height: `${win.size.h}px`,
    zIndex: win.isActive ? 20 : 10,
    display: win.isMinimized ? "none" : "block",
  } as const;

  const isPermanent = permanentAppIds.includes(win.appId);

  return (
    <section
      className={`desktop-window ${win.isActive ? "active" : ""} ${win.isMaximized ? "is-maximized" : ""} ${win.isMinimized ? "is-minimized" : ""} ${isPermanent ? "permanent" : ""}`}
      style={style}
      role="dialog"
      aria-label={win.title}
      aria-modal="false"
      tabIndex={win.isActive ? 0 : -1}
      onMouseDown={(e) => {
        // Ne pas activer si on clique sur les boutons de contrôle
        if ((e.target as HTMLElement).closest(".window-actions")) return;
        if ((e.target as HTMLElement).closest(".window-context-menu")) return;
        onFocus();
      }}
      onContextMenu={handleContextMenu}
      onKeyDown={(e) => {
        if (e.key === "Escape" && win.isActive) {
          onClose();
        }
      }}
      ref={(node) => {
        ref.current = node;
      }}
    >
      <header className="window-header" role="banner">
        <span>{win.title}</span>
        <div className="window-actions" role="toolbar" aria-label="Actions de fenêtre">
          <button 
            aria-label="minimize" 
            onClick={(e) => {
              e.stopPropagation();
              handleMinimize();
            }}
            onMouseDown={(e) => e.stopPropagation()}
            title="Minimiser"
          >
            —
          </button>
          <button 
            aria-label={win.isMaximized ? "restore" : "maximize"}
            onClick={(e) => {
              e.stopPropagation();
              handleMaximize();
            }}
            onMouseDown={(e) => e.stopPropagation()}
            title={win.isMaximized ? "Restaurer" : "Maximiser"}
          >
            {win.isMaximized ? "⧉" : "□"}
          </button>
          <button 
            aria-label="close" 
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            onMouseDown={(e) => e.stopPropagation()}
            title="Fermer"
          >
            ×
          </button>
        </div>
      </header>
      <div className="window-content" role="main">{children}</div>
      {/* Les poignées de redimensionnement sont créées dynamiquement par useWindowResize */}
      {contextMenu && (
        <div
          className="window-context-menu"
          style={{
            position: "fixed",
            left: `${contextMenu.x}px`,
            top: `${contextMenu.y}px`,
            zIndex: 10000,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={() => { bringToFront(win.id); setContextMenu(null); }}>
            🔝 Mettre au premier plan
          </button>
          <button onClick={() => { sendToBack(win.id); setContextMenu(null); }}>
            🔽 Envoyer à l'arrière
          </button>
          <hr />
          <button onClick={() => { snapWindow(win.id, "left"); setContextMenu(null); }}>
            ⬅️ Aligner à gauche
          </button>
          <button onClick={() => { snapWindow(win.id, "right"); setContextMenu(null); }}>
            ➡️ Aligner à droite
          </button>
          <button onClick={() => { snapWindow(win.id, "top"); setContextMenu(null); }}>
            ⬆️ Aligner en haut
          </button>
          <button onClick={() => { snapWindow(win.id, "bottom"); setContextMenu(null); }}>
            ⬇️ Aligner en bas
          </button>
          <button onClick={() => { snapWindow(win.id, "center"); setContextMenu(null); }}>
            🎯 Centrer
          </button>
        </div>
      )}
    </section>
  );
}

