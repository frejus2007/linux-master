import { useDesktopStore } from "../state/useDesktopStore";
import { useAIPlansStore } from "../state/useAIPlansStore";
import { shadows } from "../styles/tokens";
import Tooltip from "./Tooltip";

// Apps permanentes (toujours visibles sur l'accueil)
const permanentApps = [
  { 
    id: "dashboard", 
    label: "Dashboard", 
    icon: "🎯",
    description: "Tableau de bord principal - Tout en un clic"
  },
  { 
    id: "wizard", 
    label: "Assistant d'Attaque", 
    icon: "🎯",
    description: "Attaques guidées étape par étape - Simple comme un jeu d'enfant"
  },
  { 
    id: "quick", 
    label: "Attaques Rapides", 
    icon: "⚡",
    description: "Un clic pour lancer une attaque - Ultra simple"
  },
  { 
    id: "recon", 
    label: "Reconnaissance", 
    icon: "🛰️",
    description: "Scans et découvertes en temps réel"
  },
  { 
    id: "exploit", 
    label: "Exploitation", 
    icon: "💥",
    description: "Lancez des exploits et gérez les sessions"
  },
  { 
    id: "ai", 
    label: "Planificateur IA", 
    icon: "✨",
    description: "Plans d'attaque automatisés avec l'IA"
  },
] as const;

// Apps recherchables (accessibles via recherche uniquement)
const searchableApps = [
  { 
    id: "postops", 
    label: "Post-Exploitation", 
    icon: "🔒",
    description: "Persistance, collecte de preuves et exfiltration de données"
  },
  { 
    id: "files", 
    label: "Gestionnaire de fichiers", 
    icon: "📁",
    description: "Naviguez dans le système de fichiers Helix"
  },
  { 
    id: "editor", 
    label: "Éditeur de texte", 
    icon: "📝",
    description: "Éditez des fichiers texte et scripts"
  },
  { 
    id: "calculator", 
    label: "Calculatrice", 
    icon: "🔢",
    description: "Calculatrice système"
  },
  { 
    id: "processes", 
    label: "Gestionnaire de processus", 
    icon: "⚙️",
    description: "Surveillez et gérez les processus système"
  },
  { 
    id: "clipboard", 
    label: "Presse-papiers", 
    icon: "📋",
    description: "Historique des éléments copiés"
  },
  { 
    id: "settings", 
    label: "Paramètres", 
    icon: "⚙️",
    description: "Configurez les préférences, thèmes et profils OPSEC"
  },
] as const;

// Toutes les apps pour la recherche
const allApps = [...permanentApps, ...searchableApps] as const;

const layouts = [
  { id: "recon", label: "Preset Recon" },
  { id: "exploit", label: "Preset Exploit" },
] as const;

// Export pour utilisation dans GlobalSearch
export { allApps, permanentApps, searchableApps };

export default function Dock() {
  const openApp = useDesktopStore((state) => state.openApp);
  const loadPreset = useDesktopStore((state) => state.loadPreset);
  const windows = useDesktopStore((state) => state.windows);
  const plans = useAIPlansStore((state) => state.plans);
  const planOrder = useAIPlansStore((state) => state.order);

  const runningPlans = planOrder.filter(
    (id) => plans[id]?.status === "running",
  ).length;

  const getWindowCount = (appId: string) =>
    windows.filter((w) => w.appId === appId).length;

  const hasActiveWindows = (appId: string) =>
    windows.some((w) => w.appId === appId && w.isActive);

  return (
    <nav className="dock" role="navigation" aria-label="Barre d'outils des applications">
      <div className="dock-section" role="list">
        {permanentApps.map((app) => {
          const count = getWindowCount(app.id);
          const isActive = hasActiveWindows(app.id);
          const badge =
            app.id === "ai" && runningPlans > 0 ? runningPlans : count > 0 ? count : null;

          return (
            <Tooltip 
              key={app.id} 
              content={
                <div>
                  <strong>{app.label}</strong>
                  <br />
                  <small>{app.description}</small>
                </div>
              } 
              position="right"
            >
              <button
                className={`dock-icon ${isActive ? "active" : ""}`}
                style={{ boxShadow: shadows.glow }}
                onClick={() => openApp(app.id)}
                aria-label={app.label}
                aria-pressed={isActive}
                role="button"
                type="button"
              >
                <span>{app.icon}</span>
                {badge !== null && <span className="dock-badge">{badge}</span>}
              </button>
            </Tooltip>
          );
        })}
      </div>
      <div className="dock-section dock-presets" role="group" aria-label="Préréglages de layout">
        {layouts.map((preset) => (
          <button
            key={preset.id}
            className="dock-preset"
            onClick={() => loadPreset(preset.id)}
            title={`Charger le layout ${preset.label}`}
            aria-label={`Charger le layout ${preset.label}`}
            type="button"
          >
            {preset.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

