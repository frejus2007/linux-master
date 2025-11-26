import { useState, useMemo } from "react";
import React from "react";
import { useDesktopStore } from "../../state/useDesktopStore";
import { useNotificationsStore } from "../../state/useNotificationsStore";

interface FileItem {
  name: string;
  type: "file" | "directory";
  size?: number;
  modified: number;
  icon: string;
}

const mockFilesystem: Record<string, FileItem[]> = {
  "/": [
    { name: "home", type: "directory", modified: Date.now(), icon: "🏠" },
    { name: "missions", type: "directory", modified: Date.now(), icon: "📁" },
    { name: "exploits", type: "directory", modified: Date.now(), icon: "⚡" },
    { name: "evidence", type: "directory", modified: Date.now(), icon: "📦" },
    { name: "logs", type: "directory", modified: Date.now(), icon: "📋" },
    { name: "config.helix", type: "file", size: 2048, modified: Date.now(), icon: "⚙️" },
  ],
  "/home": [
    { name: "spectre", type: "directory", modified: Date.now(), icon: "👤" },
    { name: "desktop", type: "directory", modified: Date.now(), icon: "🖥️" },
    { name: "documents", type: "directory", modified: Date.now(), icon: "📄" },
  ],
  "/missions": [
    { name: "dark_helix_2024", type: "directory", modified: Date.now(), icon: "🎯" },
    { name: "operation_nexus", type: "directory", modified: Date.now(), icon: "🛰️" },
    { name: "mission_report.pdf", type: "file", size: 15360, modified: Date.now(), icon: "📄" },
  ],
  "/exploits": [
    { name: "msf_payloads", type: "directory", modified: Date.now(), icon: "💣" },
    { name: "custom_modules", type: "directory", modified: Date.now(), icon: "🔧" },
    { name: "exploit_template.py", type: "file", size: 4096, modified: Date.now(), icon: "🐍" },
  ],
  "/evidence": [
    { name: "screenshots", type: "directory", modified: Date.now(), icon: "📸" },
    { name: "keylogs", type: "directory", modified: Date.now(), icon: "⌨️" },
    { name: "credentials.txt", type: "file", size: 8192, modified: Date.now(), icon: "🔑" },
  ],
  "/logs": [
    { name: "system.log", type: "file", size: 102400, modified: Date.now(), icon: "📋" },
    { name: "nexus.log", type: "file", size: 51200, modified: Date.now(), icon: "📋" },
    { name: "exploit.log", type: "file", size: 25600, modified: Date.now(), icon: "📋" },
  ],
};

export default function FileManagerWindow() {
  const [currentPath, setCurrentPath] = useState("/");
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const openApp = useDesktopStore((state) => state.openApp);
  const addNotification = useNotificationsStore((state) => state.addNotification);

  const currentFiles = useMemo(() => {
    return mockFilesystem[currentPath] || [];
  }, [currentPath]);

  const formatSize = (bytes?: number) => {
    if (!bytes) return "-";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  const handleItemClick = (item: FileItem, e: React.MouseEvent) => {
    if (e.ctrlKey || e.metaKey) {
      // Sélection multiple
      const newSelected = new Set(selectedItems);
      if (newSelected.has(item.name)) {
        newSelected.delete(item.name);
      } else {
        newSelected.add(item.name);
      }
      setSelectedItems(newSelected);
    } else if (e.detail === 2) {
      // Double-clic
      if (item.type === "directory") {
        setCurrentPath(currentPath === "/" ? `/${item.name}` : `${currentPath}/${item.name}`);
        setSelectedItems(new Set());
      } else {
        // Ouvrir le fichier dans l'éditeur
        const fullPath = currentPath === "/" ? `/${item.name}` : `${currentPath}/${item.name}`;
        openApp("editor");
        addNotification({
          title: "Fichier ouvert",
          message: `${item.name} a été ouvert dans l'éditeur`,
          level: "info",
        });
        // Le chemin du fichier pourrait être passé via un store dédié pour l'éditeur
        // Pour l'instant, l'éditeur ouvre un nouveau fichier vide
      }
    } else {
      // Sélection simple
      setSelectedItems(new Set([item.name]));
    }
  };

  const goUp = () => {
    if (currentPath === "/") return;
    const parts = currentPath.split("/").filter(Boolean);
    parts.pop();
    setCurrentPath(parts.length > 0 ? `/${parts.join("/")}` : "/");
    setSelectedItems(new Set());
  };

  const pathParts = currentPath.split("/").filter(Boolean);

  return (
    <div className="file-manager-window">
      <div className="window-help-banner">
        <p>
          💡 <strong>Gestionnaire de fichiers:</strong> Naviguez dans le système de fichiers Helix. 
          Double-cliquez sur un dossier pour l'ouvrir, Ctrl+clic pour sélection multiple.
        </p>
      </div>

      <div className="file-manager-toolbar">
        <div className="file-toolbar-left">
          <button onClick={goUp} disabled={currentPath === "/"} className="btn-nav">
            ⬆️ Retour
          </button>
          <div className="path-breadcrumb">
            <button onClick={() => setCurrentPath("/")} className="path-item">
              🏠 Root
            </button>
            {pathParts.map((part, idx) => {
              const path = `/${pathParts.slice(0, idx + 1).join("/")}`;
              return (
                <React.Fragment key={idx}>
                  <span className="path-separator">/</span>
                  <button onClick={() => setCurrentPath(path)} className="path-item">
                    {part}
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </div>
        <div className="file-toolbar-right">
          <button
            onClick={() => setViewMode("list")}
            className={viewMode === "list" ? "active" : ""}
            title="Vue liste"
          >
            ☰
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={viewMode === "grid" ? "active" : ""}
            title="Vue grille"
          >
            ⊞
          </button>
        </div>
      </div>

      <div className={`file-manager-content view-${viewMode}`}>
        {currentFiles.length === 0 ? (
          <div className="file-empty">
            <p>📭 Dossier vide</p>
          </div>
        ) : (
          currentFiles.map((item) => (
            <div
              key={item.name}
              className={`file-item ${item.type} ${selectedItems.has(item.name) ? "selected" : ""}`}
              onClick={(e) => handleItemClick(item, e)}
            >
              <div className="file-icon">{item.icon}</div>
              <div className="file-info">
                <div className="file-name">{item.name}</div>
                {viewMode === "list" && (
                  <div className="file-details">
                    <span className="file-type">{item.type === "directory" ? "Dossier" : "Fichier"}</span>
                    {item.size && <span className="file-size">{formatSize(item.size)}</span>}
                    <span className="file-date">{formatDate(item.modified)}</span>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="file-manager-footer">
        <span>{currentFiles.length} élément(s)</span>
        {selectedItems.size > 0 && <span>{selectedItems.size} sélectionné(s)</span>}
      </div>
    </div>
  );
}





