import { useState, useEffect } from "react";
import { useDesktopStore } from "../state/useDesktopStore";

interface HelpTip {
  id: string;
  title: string;
  description: string;
  shortcut?: string;
  category: "navigation" | "features" | "shortcuts";
}

const helpTips: HelpTip[] = [
  {
    id: "search",
    title: "Recherche globale",
    description: "Appuyez sur Ctrl+P pour rechercher rapidement des applications, plans, modules ou sessions",
    shortcut: "Ctrl+P",
    category: "shortcuts",
  },
  {
    id: "command",
    title: "Palette de commandes",
    description: "Appuyez sur Ctrl+K pour accéder rapidement à toutes les commandes disponibles",
    shortcut: "Ctrl+K",
    category: "shortcuts",
  },
  {
    id: "dock",
    title: "Barre d'outils (Dock)",
    description: "Cliquez sur les icônes pour ouvrir les applications. Les badges indiquent les activités en cours",
    category: "navigation",
  },
  {
    id: "windows",
    title: "Gestion des fenêtres",
    description: "Déplacez et redimensionnez les fenêtres. Double-cliquez sur la barre de titre pour maximiser",
    category: "navigation",
  },
  {
    id: "recon",
    title: "Orbite Reconnaissance",
    description: "Visualisez les scans et découvertes en temps réel. Utilisez les filtres pour affiner les résultats",
    category: "features",
  },
  {
    id: "exploit",
    title: "Orbite Exploitation",
    description: "Lancez des exploits contre les cibles découvertes. Les sessions actives apparaissent en bas",
    category: "features",
  },
  {
    id: "postops",
    title: "Post-Exploitation",
    description: "Installez la persistance, collectez des preuves et exfiltrez les données",
    category: "features",
  },
  {
    id: "ai",
    title: "Planificateur IA",
    description: "Créez des plans d'attaque automatisés. L'IA génère des étapes et les exécute automatiquement",
    category: "features",
  },
  {
    id: "files",
    title: "Gestionnaire de fichiers",
    description: "Naviguez dans le système de fichiers, ouvrez des dossiers et fichiers",
    category: "features",
  },
  {
    id: "editor",
    title: "Éditeur de texte",
    description: "Éditez des fichiers texte avec numérotation des lignes et sauvegarde (Ctrl+S)",
    category: "features",
  },
  {
    id: "calculator",
    title: "Calculatrice",
    description: "Calculatrice système avec opérations de base. Utilisez le clavier pour entrer les nombres et opérations (+, -, *, /, =, Esc)",
    category: "features",
  },
  {
    id: "processes",
    title: "Gestionnaire de processus",
    description: "Surveillez et gérez les processus système, tuez des processus si nécessaire",
    category: "features",
  },
];

export default function HelpPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [showOnFirstVisit, setShowOnFirstVisit] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<HelpTip["category"] | "all">("all");

  useEffect(() => {
    const hasSeenHelp = localStorage.getItem("helix-help-seen");
    if (!hasSeenHelp) {
      setShowOnFirstVisit(true);
      setIsOpen(true);
      localStorage.setItem("helix-help-seen", "true");
    }
  }, []);

  const filteredTips = selectedCategory === "all" 
    ? helpTips 
    : helpTips.filter(tip => tip.category === selectedCategory);

  const categories: Array<{ id: HelpTip["category"] | "all"; label: string }> = [
    { id: "all", label: "Tout" },
    { id: "navigation", label: "Navigation" },
    { id: "features", label: "Fonctionnalités" },
    { id: "shortcuts", label: "Raccourcis" },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "?") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (isOpen && e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!isOpen) {
    return (
      <button
        className="help-button"
        onClick={() => setIsOpen(true)}
        title="Aide (Ctrl+Shift+?)"
      >
        ?
      </button>
    );
  }

  return (
    <div className="help-panel-overlay" onClick={() => setIsOpen(false)}>
      <div className="help-panel" onClick={(e) => e.stopPropagation()}>
        <div className="help-header">
          <h2>📚 Guide d'utilisation Helix Nexus</h2>
          <button className="help-close" onClick={() => setIsOpen(false)}>
            ×
          </button>
        </div>

        <div className="help-categories">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`help-category ${selectedCategory === cat.id ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="help-content">
          {filteredTips.map((tip) => (
            <div key={tip.id} className="help-tip">
              <div className="help-tip-header">
                <h3>{tip.title}</h3>
                {tip.shortcut && (
                  <span className="help-shortcut">{tip.shortcut}</span>
                )}
              </div>
              <p>{tip.description}</p>
            </div>
          ))}
        </div>

        <div className="help-footer">
          <p>
            <strong>Astuce:</strong> Appuyez sur <kbd>Ctrl+Shift+?</kbd> pour ouvrir l'aide à tout moment
          </p>
        </div>
      </div>
    </div>
  );
}






