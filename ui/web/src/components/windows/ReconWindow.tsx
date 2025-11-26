import { useState, useMemo } from "react";
import NexusScene from "../NexusScene";
import { useNexusStore } from "../../state/useNexusStore";
import { useExploitStore } from "../../state/useExploitStore";
import { executeRealScan } from "../../api/real";
import { MOCK_MODE } from "../../api/mock";

export default function ReconWindow() {
  const events = useNexusStore((state) => state.events);
  const pushEvent = useNexusStore((state) => state.pushEvent);
  const modules = useExploitStore((state) => state.modules);
  const addEvent = useExploitStore((state) => state.addEvent);
  const updateModule = useExploitStore((state) => state.updateModule);
  const [filter, setFilter] = useState<"all" | "recon" | "exploit" | "post">("all");
  const [target, setTarget] = useState("192.168.1.100");
  const [running, setRunning] = useState(false);
  
  // Filtrer les modules de reconnaissance
  const reconModules = modules.filter(m => m.type === "recon");

  const filteredEvents = useMemo(() => {
    if (filter === "all") return events;
    return events.filter((e) => e.orbit === filter);
  }, [events, filter]);

  const stats = useMemo(() => {
    const byOrbit = events.reduce(
      (acc, e) => {
        acc[e.orbit] = (acc[e.orbit] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );
    return {
      total: events.length,
      recon: byOrbit.recon || 0,
      exploit: byOrbit.exploit || 0,
      post: byOrbit.post || 0,
    };
  }, [events]);

  const recentEvents = filteredEvents.slice().reverse().slice(0, 50);

  const handleLaunchScan = async (moduleId: string) => {
    if (running || !target.trim()) return;
    
    const module = reconModules.find(m => m.id === moduleId);
    if (!module) return;
    
    setRunning(true);
    updateModule(moduleId, { status: "running" });
    
    // Ajouter l'événement dans les deux stores
    addEvent({
      type: "exploit",
      moduleId: moduleId,
      message: `🔍 Scan de reconnaissance lancé: ${module.name} sur ${target}`,
      level: "info",
    });
    
    pushEvent({
      orbit: "recon",
      kind: "scan-started",
      payload: {
        module_id: moduleId,
        module_name: module.name,
        target: target.trim()
      },
      timestamp: Date.now()
    });

    // Si mode réel activé, exécuter un vrai scan
    if (!MOCK_MODE) {
      try {
        const scanType = moduleId === "recon-002" ? "full" : "quick";
        const result = await executeRealScan({
          target: target.trim(),
          scan_type: scanType
        });
        
        if (result.success) {
          updateModule(moduleId, { status: "success" });
          addEvent({
            type: "exploit",
            moduleId: moduleId,
            message: `✅ Scan réussi! ${result.open_ports.length} ports ouverts découverts sur ${target}`,
            level: "success",
          });
          
          pushEvent({
            orbit: "recon",
            kind: "scan-success",
            payload: {
              module_id: moduleId,
              target: target.trim(),
              open_ports: result.open_ports,
              services: result.services
            },
            timestamp: Date.now()
          });
          
          // Afficher les ports découverts
          if (result.open_ports.length > 0) {
            addEvent({
              type: "exploit",
              moduleId: moduleId,
              message: `📊 Ports ouverts: ${result.open_ports.join(", ")}`,
              level: "info",
            });
          }
        } else {
          updateModule(moduleId, { status: "failed" });
          addEvent({
            type: "exploit",
            moduleId: moduleId,
            message: `❌ Scan échoué: ${result.raw_output || "Erreur inconnue"}`,
            level: "error",
          });
          
          pushEvent({
            orbit: "recon",
            kind: "scan-failed",
            payload: {
              module_id: moduleId,
              target: target.trim(),
              error: result.raw_output || "Erreur inconnue"
            },
            timestamp: Date.now()
          });
        }
      } catch (err) {
        updateModule(moduleId, { status: "failed" });
        const errorMsg = err instanceof Error ? err.message : "Erreur inconnue";
        addEvent({
          type: "exploit",
          moduleId: moduleId,
          message: `❌ Erreur lors du scan: ${errorMsg}`,
          level: "error",
        });
        
        pushEvent({
          orbit: "recon",
          kind: "scan-error",
          payload: {
            module_id: moduleId,
            target: target.trim(),
            error: errorMsg
          },
          timestamp: Date.now()
        });
      }
    } else {
      // ⚠️ MODE SIMULATION DÉSACTIVÉ - Seulement les scans réels
      updateModule(moduleId, { status: "failed" });
      addEvent({
        type: "exploit",
        moduleId: moduleId,
        message: `❌ Mode simulation désactivé. Veuillez utiliser l'API backend pour les scans réels.`,
        level: "error",
      });
      setRunning(false);
      return;
    }
    
    setRunning(false);
  };

  return (
    <div className="recon-window">
      <div className="window-help-banner">
        <p>
          💡 <strong>Orbite Reconnaissance:</strong> Lancez des scans Nmap pour découvrir les ports et services ouverts. 
          Les résultats apparaissent dans le flux en temps réel. Utilisez les filtres pour affiner les résultats.
        </p>
      </div>
      
      {/* Section de lancement de scans */}
      <div className="recon-scanner-section">
        <div className="recon-scanner-header">
          <h4>🔍 Scanner de Ports</h4>
          <div className="recon-scanner-controls">
            <input
              type="text"
              placeholder="Cible (IP/hostname, ex: 192.168.1.100)"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="recon-target-input"
              disabled={running}
            />
          </div>
        </div>
        <div className="recon-modules-grid">
          {reconModules.map((module) => (
            <div
              key={module.id}
              className={`recon-module-card status-${module.status}`}
            >
              <div className="recon-module-header">
                <strong>{module.name}</strong>
                <span className={`module-status status-${module.status}`}>
                  {module.status === "running" ? "⏳" : 
                   module.status === "success" ? "✅" : 
                   module.status === "failed" ? "❌" : "⚪"}
                </span>
              </div>
              <p className="recon-module-description">{module.description}</p>
              <div className="recon-module-footer">
                <span className="recon-module-target">🎯 {module.target}</span>
                <button
                  onClick={() => handleLaunchScan(module.id)}
                  disabled={running || module.status === "running" || !target.trim()}
                  className={`btn-recon-scan status-${module.status}`}
                >
                  {module.status === "running" ? "⏳ En cours..." : "▶ Lancer"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="recon-main">
        <div className="recon-scene">
          <NexusScene />
        </div>
        <div className="recon-stats">
          <div className="recon-stats-header">
            <h4>📊 Statistiques</h4>
          </div>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-label">Total</span>
              <span className="stat-value">{stats.total}</span>
            </div>
            <div className="stat-item stat-recon">
              <span className="stat-label">Recon</span>
              <span className="stat-value">{stats.recon}</span>
            </div>
            <div className="stat-item stat-exploit">
              <span className="stat-label">Exploit</span>
              <span className="stat-value">{stats.exploit}</span>
            </div>
            <div className="stat-item stat-post">
              <span className="stat-label">Post</span>
              <span className="stat-value">{stats.post}</span>
            </div>
          </div>
          <div className="recon-chart">
            <div className="chart-bar">
              <div
                className="chart-fill chart-recon"
                style={{ width: `${stats.total > 0 ? (stats.recon / stats.total) * 100 : 0}%` }}
              />
            </div>
            <div className="chart-bar">
              <div
                className="chart-fill chart-exploit"
                style={{ width: `${stats.total > 0 ? (stats.exploit / stats.total) * 100 : 0}%` }}
              />
            </div>
            <div className="chart-bar">
              <div
                className="chart-fill chart-post"
                style={{ width: `${stats.total > 0 ? (stats.post / stats.total) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>
      </div>
      <aside className="recon-feed">
        <div className="recon-feed-header">
          <h4>📡 Flux Recon</h4>
          <div className="recon-filters">
            <button
              className={filter === "all" ? "active" : ""}
              onClick={() => setFilter("all")}
            >
              Tous
            </button>
            <button
              className={filter === "recon" ? "active" : ""}
              onClick={() => setFilter("recon")}
            >
              Recon
            </button>
            <button
              className={filter === "exploit" ? "active" : ""}
              onClick={() => setFilter("exploit")}
            >
              Exploit
            </button>
            <button
              className={filter === "post" ? "active" : ""}
              onClick={() => setFilter("post")}
            >
              Post
            </button>
          </div>
        </div>
        <div className="recon-feed-list">
          {recentEvents.length === 0 ? (
            <div className="recon-empty">
              <p>Aucun événement pour l'instant</p>
              <small>Les événements apparaîtront ici en temps réel</small>
            </div>
          ) : (
            recentEvents.map((event, idx) => {
              const timeAgo = Math.floor((Date.now() - event.timestamp) / 1000);
              const timeStr =
                timeAgo < 60
                  ? `${timeAgo}s`
                  : timeAgo < 3600
                    ? `${Math.floor(timeAgo / 60)}m`
                    : `${Math.floor(timeAgo / 3600)}h`;

              return (
                <div
                  key={`${event.timestamp}-${idx}`}
                  className={`recon-event recon-event-${event.orbit}`}
                >
                  <div className="event-header">
                    <span className={`event-orbit orbit-${event.orbit}`}>
                      {event.orbit.toUpperCase()}
                    </span>
                    <span className="event-time">{timeStr}</span>
                  </div>
                  <div className="event-kind">{event.kind}</div>
                  {event.payload && (
                    <div className="event-payload">
                      {JSON.stringify(event.payload).slice(0, 100)}
                      {JSON.stringify(event.payload).length > 100 && "..."}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
}



