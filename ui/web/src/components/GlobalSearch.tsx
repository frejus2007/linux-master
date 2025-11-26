import { useState, useEffect, useMemo } from "react";
import { useDesktopStore } from "../state/useDesktopStore";
import { useAIPlansStore } from "../state/useAIPlansStore";
import { useExploitStore } from "../state/useExploitStore";
import { usePostOpsStore } from "../state/usePostOpsStore";
import { useOverlayStore } from "../state/useOverlayStore";
import { allApps } from "./Dock";

interface SearchResult {
  id: string;
  type: "app" | "plan" | "module" | "session" | "evidence" | "command";
  title: string;
  description?: string;
  action: () => void;
}

export default function GlobalSearch() {
  const isOpen = useOverlayStore((state) => state.globalSearchOpen);
  const closeGlobalSearch = useOverlayStore((state) => state.closeGlobalSearch);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const openApp = useDesktopStore((state) => state.openApp);
  const plans = useAIPlansStore((state) => state.plans);
  const planOrder = useAIPlansStore((state) => state.order);
  const modules = useExploitStore((state) => state.modules);
  const sessions = useExploitStore((state) => state.sessions);
  const evidence = usePostOpsStore((state) => state.evidence);

  const results = useMemo<SearchResult[]>(() => {
    if (!query.trim()) return [];

    const q = query.toLowerCase();
    const allResults: SearchResult[] = [];
    
    // Support des préfixes de recherche (ex: "app:", "plan:", "cmd:", etc.)
    const hasPrefix = q.includes(":");
    const prefixMatch = q.match(/^(\w+):(.+)$/);
    const prefix = prefixMatch ? prefixMatch[1] : null;
    const searchTerm = prefixMatch ? prefixMatch[2].trim() : q;

    // Apps (toutes les apps, permanentes et recherchables)
    if (!prefix || prefix === "app") {
      allApps.forEach((app) => {
        if (app.label.toLowerCase().includes(searchTerm) || app.id.includes(searchTerm)) {
          allResults.push({
            id: `app-${app.id}`,
            type: "app",
            title: app.label,
            description: app.description,
            action: () => {
              openApp(app.id as any);
              closeGlobalSearch();
            },
          });
        }
      });
    }

    // Plans
    planOrder.forEach((planId) => {
      const plan = plans[planId];
      if (plan && (plan.scope.toLowerCase().includes(q) || plan.plan_id.includes(q))) {
        allResults.push({
          id: `plan-${planId}`,
          type: "plan",
          title: plan.plan_id,
          description: `Scope: ${plan.scope} - ${plan.status}`,
          action: () => {
            openApp("ai");
            closeGlobalSearch();
          },
        });
      }
    });

    // Modules
    modules.forEach((module) => {
      if (
        module.name.toLowerCase().includes(q) ||
        module.description.toLowerCase().includes(q)
      ) {
        allResults.push({
          id: `module-${module.id}`,
          type: "module",
          title: module.name,
          description: module.description,
          action: () => {
            openApp("exploit");
            closeGlobalSearch();
          },
        });
      }
    });

    // Sessions
    sessions.forEach((session) => {
      if (session.id.toLowerCase().includes(q) || session.target.includes(q)) {
        allResults.push({
          id: `session-${session.id}`,
          type: "session",
          title: session.id,
          description: `Target: ${session.target} - ${session.status}`,
          action: () => {
            openApp("exploit");
            closeGlobalSearch();
          },
        });
      }
    });

    // Evidence
    evidence.forEach((item) => {
      if (item.name.toLowerCase().includes(q) || item.path.includes(q)) {
        allResults.push({
          id: `evidence-${item.id}`,
          type: "evidence",
          title: item.name,
          description: item.path,
          action: () => {
            openApp("postops");
            closeGlobalSearch();
          },
        });
      }
    });

    // Commandes rapides
    const quickCommands = [
      { id: "cmd:new-plan", title: "Créer un nouveau plan", type: "command" as const, cmd: "ai" },
      { id: "cmd:scan", title: "Lancer un scan", type: "command" as const, cmd: "recon" },
      { id: "cmd:exploit", title: "Ouvrir Exploit Lab", type: "command" as const, cmd: "exploit" },
    ];
    
    quickCommands.forEach((cmd) => {
      if (cmd.title.toLowerCase().includes(q) || cmd.id.includes(q)) {
        allResults.push({
          id: cmd.id,
          type: "command",
          title: cmd.title,
          description: `Commande rapide`,
          action: () => {
            openApp(cmd.cmd as any);
            closeGlobalSearch();
          },
        });
      }
    });

    // Trier par pertinence (exact match d'abord, puis partial)
    const sorted = allResults.sort((a, b) => {
      const aExact = a.title.toLowerCase() === q || a.id === q;
      const bExact = b.title.toLowerCase() === q || b.id === q;
      if (aExact && !bExact) return -1;
      if (!aExact && bExact) return 1;
      return 0;
    });

    return sorted.slice(0, 10);
  }, [query, openApp, plans, planOrder, modules, sessions, evidence, closeGlobalSearch]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "f") {
        e.preventDefault();
        closeGlobalSearch();
        setQuery("");
        setSelectedIndex(0);
      }

      if (isOpen) {
        if (e.key === "Escape") {
          closeGlobalSearch();
          setQuery("");
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev < results.length - 1 ? prev + 1 : 0,
          );
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev > 0 ? prev - 1 : results.length - 1,
          );
        } else if (e.key === "Enter" && results[selectedIndex]) {
          e.preventDefault();
          results[selectedIndex].action();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, results, selectedIndex]);

  if (!isOpen) return null;

  const typeIcons: Record<SearchResult["type"], string> = {
    app: "📱",
    plan: "📋",
    module: "⚡",
    session: "🖥️",
    evidence: "📦",
    command: "⌨️",
  };

  return (
    <div className="global-search-overlay" onClick={closeGlobalSearch}>
      <div className="global-search" onClick={(e) => e.stopPropagation()}>
        <div className="search-header">
          <input
            type="text"
            placeholder="Rechercher dans Helix... (app:, plan:, module:, session:, evidence:, cmd:) - Appuyez sur Windows pour ouvrir"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            autoFocus
            className="search-input"
          />
          <span className="search-hint">Windows / Ctrl+P</span>
        </div>
        {query.trim() && (
          <div className="search-filters">
            <small>
              💡 <strong>Astuce:</strong> Utilisez des préfixes pour filtrer: 
              <code>app:</code> applications, 
              <code>plan:</code> plans IA, 
              <code>module:</code> exploits, 
              <code>session:</code> sessions actives, 
              <code>evidence:</code> preuves, 
              <code>cmd:</code> commandes rapides
            </small>
          </div>
        )}
        {!query.trim() && (
          <div className="search-examples">
            <p className="search-examples-title">💡 Recherche rapide:</p>
            <div className="search-examples-list">
              <button onClick={() => setQuery("postops")} className="example-chip">
                Post-Exploitation
              </button>
              <button onClick={() => setQuery("files")} className="example-chip">
                Gestionnaire de fichiers
              </button>
              <button onClick={() => setQuery("editor")} className="example-chip">
                Éditeur de texte
              </button>
              <button onClick={() => setQuery("settings")} className="example-chip">
                Paramètres
              </button>
            </div>
            <p className="search-examples-note">
              <strong>Apps permanentes:</strong> Terminal, Recon, Exploit, AI (toujours visibles)
              <br />
              <strong>Apps recherchables:</strong> PostOps, Files, Editor, Calculator, Processes, Clipboard, Settings
            </p>
          </div>
        )}
        <div className="search-results">
          {results.length === 0 ? (
            <div className="search-empty">
              {query.trim() ? "Aucun résultat trouvé" : "Commencez à taper pour rechercher..."}
            </div>
          ) : (
            results.map((result, idx) => (
              <div
                key={result.id}
                className={`search-result ${idx === selectedIndex ? "selected" : ""}`}
                onClick={() => result.action()}
                onMouseEnter={() => setSelectedIndex(idx)}
              >
                <span className="result-icon">{typeIcons[result.type]}</span>
                <div className="result-content">
                  <strong className="result-title">{result.title}</strong>
                  {result.description && (
                    <span className="result-description">{result.description}</span>
                  )}
                </div>
                <span className="result-type">{result.type}</span>
              </div>
            ))
          )}
        </div>
        <div className="search-footer">
          <span>💡 Apps permanentes: Terminal, Recon, Exploit, AI</span>
          <span>↑↓ Naviguer</span>
          <span>↵ Ouvrir</span>
          <span>Esc Fermer</span>
        </div>
      </div>
    </div>
  );
}

