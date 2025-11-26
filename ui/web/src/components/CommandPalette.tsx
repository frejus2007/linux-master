import { useState, useEffect, useMemo } from "react";
import { useDesktopStore } from "../state/useDesktopStore";
import { useOverlayStore } from "../state/useOverlayStore";

interface Command {
  id: string;
  label: string;
  shortcut?: string;
  icon?: string;
  action: () => void;
  category: "app" | "action" | "navigation";
}

export default function CommandPalette() {
  const isOpen = useOverlayStore((state) => state.commandPaletteOpen);
  const closeCommandPalette = useOverlayStore((state) => state.closeCommandPalette);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const openApp = useDesktopStore((state) => state.openApp);
  const loadPreset = useDesktopStore((state) => state.loadPreset);

  const commands: Command[] = useMemo(
    () => [
      {
        id: "terminal",
        label: "Ouvrir Terminal",
        shortcut: "Ctrl+1",
        icon: "",
        category: "app",
        action: () => {
          openApp("terminal");
          closeCommandPalette();
        },
      },
      {
        id: "recon",
        label: "Ouvrir Recon",
        shortcut: "Ctrl+2",
        icon: "🛰️",
        category: "app",
        action: () => {
          openApp("recon");
          closeCommandPalette();
        },
      },
      {
        id: "exploit",
        label: "Ouvrir Exploit Lab",
        shortcut: "Ctrl+3",
        icon: "⚡",
        category: "app",
        action: () => {
          openApp("exploit");
          closeCommandPalette();
        },
      },
      {
        id: "postops",
        label: "Ouvrir Post-Exploitation",
        shortcut: "Ctrl+4",
        icon: "🔒",
        category: "app",
        action: () => {
          openApp("postops");
          closeCommandPalette();
        },
      },
      {
        id: "ai",
        label: "Ouvrir AI Planner",
        shortcut: "Ctrl+5",
        icon: "✨",
        category: "app",
        action: () => {
          openApp("ai");
          closeCommandPalette();
        },
      },
      {
        id: "files",
        label: "Ouvrir Gestionnaire de fichiers",
        shortcut: "Ctrl+F",
        icon: "📁",
        category: "app",
        action: () => {
          openApp("files");
          closeCommandPalette();
        },
      },
      {
        id: "editor",
        label: "Ouvrir Éditeur de texte",
        shortcut: "Ctrl+E",
        icon: "📝",
        category: "app",
        action: () => {
          openApp("editor");
          closeCommandPalette();
        },
      },
      {
        id: "calculator",
        label: "Ouvrir Calculatrice",
        shortcut: "Ctrl+C",
        icon: "🔢",
        category: "app",
        action: () => {
          openApp("calculator");
          closeCommandPalette();
        },
      },
      {
        id: "processes",
        label: "Ouvrir Gestionnaire de processus",
        shortcut: "Ctrl+P",
        icon: "⚙️",
        category: "app",
        action: () => {
          openApp("processes");
          closeCommandPalette();
        },
      },
      {
        id: "settings",
        label: "Ouvrir Paramètres",
        shortcut: "Ctrl+6",
        icon: "⚙️",
        category: "app",
        action: () => {
          openApp("settings");
          closeCommandPalette();
        },
      },
      {
        id: "preset-recon",
        label: "Charger Preset Recon",
        category: "action",
        action: () => {
          loadPreset("recon");
          closeCommandPalette();
        },
      },
      {
        id: "preset-exploit",
        label: "Charger Preset Exploit",
        category: "action",
        action: () => {
          loadPreset("exploit");
          closeCommandPalette();
        },
      },
    ],
    [openApp, loadPreset],
  );

  const filteredCommands = useMemo(() => {
    if (!search.trim()) return commands;
    const query = search.toLowerCase();
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(query) ||
        cmd.id.toLowerCase().includes(query),
    );
  }, [commands, search]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        closeCommandPalette();
        setSearch("");
        setSelectedIndex(0);
      }

      if (isOpen) {
        if (e.key === "Escape") {
          closeCommandPalette();
          setSearch("");
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev < filteredCommands.length - 1 ? prev + 1 : 0,
          );
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev > 0 ? prev - 1 : filteredCommands.length - 1,
          );
        } else if (e.key === "Enter" && filteredCommands[selectedIndex]) {
          e.preventDefault();
          filteredCommands[selectedIndex].action();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex]);

  if (!isOpen) return null;

  return (
    <div className="command-palette-overlay" onClick={closeCommandPalette}>
      <div
        className="command-palette"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="command-palette-header">
          <input
            type="text"
            placeholder="Rechercher une commande..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedIndex(0);
            }}
            autoFocus
            className="command-palette-input"
          />
        </div>
        <div className="command-palette-list">
          {filteredCommands.length === 0 ? (
            <div className="command-palette-empty">
              Aucune commande trouvée
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => (
              <div
                key={cmd.id}
                className={`command-palette-item ${
                  idx === selectedIndex ? "selected" : ""
                }`}
                onClick={() => cmd.action()}
                onMouseEnter={() => setSelectedIndex(idx)}
              >
                {cmd.icon && <span className="command-icon">{cmd.icon}</span>}
                <span className="command-label">{cmd.label}</span>
                {cmd.shortcut && (
                  <span className="command-shortcut">{cmd.shortcut}</span>
                )}
              </div>
            ))
          )}
        </div>
        <div className="command-palette-footer">
          <span>↑↓ Naviguer</span>
          <span>↵ Exécuter</span>
          <span>Esc Fermer</span>
        </div>
      </div>
    </div>
  );
}

