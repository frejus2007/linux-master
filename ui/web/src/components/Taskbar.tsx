import { useEffect, useState } from "react";
import { useNexusStore } from "../state/useNexusStore";
import { useNotificationsStore } from "../state/useNotificationsStore";
import { usePreferencesStore } from "../state/usePreferencesStore";
import { useAIPlansStore } from "../state/useAIPlansStore";
import { useDesktopStore } from "../state/useDesktopStore";
import SystemWidget from "./SystemWidget";
import Tooltip from "./Tooltip";
import { MOCK_MODE } from "../api/mock";

export default function Taskbar() {
  const lastEvent = useNexusStore((state) => state.lastEvent);
  const [clock, setClock] = useState(() => new Date());
  const toggleNotifications = useNotificationsStore((state) => state.toggle);
  const notifications = useNotificationsStore((state) => state.items);
  const opsecLevel = usePreferencesStore((state) => state.opsecLevel);
  const plans = useAIPlansStore((state) => state.plans);
  const planOrder = useAIPlansStore((state) => state.order);
  const windows = useDesktopStore((state) => state.windows);
  const focusWindow = useDesktopStore((state) => state.focusWindow);
  const restoreWindow = useDesktopStore((state) => state.restoreWindow);
  const minimizeWindow = useDesktopStore((state) => state.minimizeWindow);

  const runningPlans = planOrder.filter((id) => plans[id]?.status === "running").length;
  const completedPlans = planOrder.filter((id) => plans[id]?.status === "completed").length;
  const unreadNotifications = notifications.length;

  useEffect(() => {
    const id = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const opsecDescriptions: Record<string, string> = {
    stealth: "Mode furtif: activité minimale, délais aléatoires",
    balanced: "Mode équilibré: compromis entre vitesse et discrétion",
    aggressive: "Mode agressif: vitesse maximale, risque de détection",
  };

  return (
    <header className="taskbar" role="banner" aria-label="Barre des tâches">
      <div className="taskbar-left" role="group" aria-label="Informations système">
        <Tooltip content="Helix Nexus - Système de gestion d'opérations offensives">
          <span className="taskbar-logo">🚀 Helix Nexus</span>
        </Tooltip>
        {MOCK_MODE && (
          <Tooltip content="Mode mock activé - L'application fonctionne sans backend">
            <span className="taskbar-mock-badge">🔧 MOCK</span>
          </Tooltip>
        )}
        <span className="taskbar-mission">Mission ▸ Dark Helix</span>
        <Tooltip content={opsecDescriptions[opsecLevel] || "Niveau OPSEC"}>
          <span className={`opsec-badge opsec-${opsecLevel}`}>
            OPSEC ▸ {opsecLevel}
          </span>
        </Tooltip>
      </div>
      <div className="taskbar-center">
        {lastEvent ? (
          <Tooltip content={`Dernier événement: ${lastEvent.kind} dans l'orbite ${lastEvent.orbit}`}>
            <span className="taskbar-event">
              <span className={`orbit-badge orbit-${lastEvent.orbit}`}>
                {lastEvent.orbit.toUpperCase()}
              </span>
              <span>▸</span>
              <span>{lastEvent.kind}</span>
            </span>
          </Tooltip>
        ) : (
          <span className="taskbar-idle">💤 En attente d'événements...</span>
        )}
        {runningPlans > 0 && (
          <Tooltip content={`${runningPlans} plan(s) d'attaque en cours d'exécution`}>
            <span className="taskbar-stats">
              <span className="stat-item stat-running">
                ⏳ {runningPlans} plan{runningPlans > 1 ? "s" : ""} actif{runningPlans > 1 ? "s" : ""}
              </span>
            </span>
          </Tooltip>
        )}
        {completedPlans > 0 && (
          <Tooltip content={`${completedPlans} plan(s) terminé(s) avec succès`}>
            <span className="taskbar-stats">
              <span className="stat-item stat-completed">
                ✓ {completedPlans} complété{completedPlans > 1 ? "s" : ""}
              </span>
            </span>
          </Tooltip>
        )}
      </div>
      <div className="taskbar-center-windows" role="list" aria-label="Fenêtres ouvertes">
        {windows.map((win) => (
          <Tooltip
            key={win.id}
            content={
              <div>
                <strong>{win.title}</strong>
                <br />
                <small>
                  {win.isMinimized ? "Cliquez pour restaurer" : "Cliquez pour activer"}
                </small>
              </div>
            }
          >
            <button
              className={`taskbar-window-btn ${win.isActive ? "active" : ""} ${win.isMinimized ? "minimized" : ""} ${win.isMaximized ? "maximized" : ""}`}
              onClick={() => {
                if (win.isMinimized) {
                  restoreWindow(win.id);
                } else if (win.isActive) {
                  // Si déjà active, minimiser
                  minimizeWindow(win.id);
                } else {
                  focusWindow(win.id);
                }
              }}
              title={win.title}
              aria-label={`${win.title}, ${win.isActive ? "active" : "inactive"}, ${win.isMinimized ? "minimisée" : "visible"}`}
              aria-pressed={win.isActive}
              role="listitem"
              type="button"
            >
              <span className="taskbar-window-icon">
                {win.appId === "terminal" && ""}
                {win.appId === "recon" && "🛰️"}
                {win.appId === "exploit" && "⚡"}
                {win.appId === "postops" && "🔒"}
                {win.appId === "ai" && "✨"}
                {win.appId === "files" && "📁"}
                {win.appId === "editor" && "📝"}
                {win.appId === "calculator" && "🔢"}
                {win.appId === "processes" && "⚙️"}
                {win.appId === "clipboard" && "📋"}
                {win.appId === "settings" && "⚙️"}
              </span>
              <span className="taskbar-window-title">{win.title}</span>
            </button>
          </Tooltip>
        ))}
      </div>
      <div className="taskbar-right">
        <SystemWidget />
        <Tooltip content={`${unreadNotifications} notification(s) non lue(s). Cliquez pour ouvrir le centre de notifications.`}>
          <button className="notif-btn" onClick={toggleNotifications}>
            {unreadNotifications > 0 && (
              <span className="notif-count">{unreadNotifications}</span>
            )}
            🔔 Notifications
          </button>
        </Tooltip>
        <Tooltip content="Heure système">
          <span className="taskbar-clock">{clock.toLocaleTimeString()}</span>
        </Tooltip>
      </div>
    </header>
  );
}


