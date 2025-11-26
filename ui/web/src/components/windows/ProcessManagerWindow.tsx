import { useState, useEffect } from "react";
import { useNotificationsStore } from "../../state/useNotificationsStore";

interface Process {
  id: string;
  name: string;
  pid: number;
  cpu: number;
  memory: number;
  status: "running" | "sleeping" | "zombie";
  user: string;
  command: string;
}

const mockProcesses: Process[] = [
  {
    id: "1",
    name: "helix-nexus",
    pid: 1001,
    cpu: 12.5,
    memory: 256,
    status: "running",
    user: "spectre",
    command: "/usr/bin/helix-nexus --daemon",
  },
  {
    id: "2",
    name: "offsecctl",
    pid: 1002,
    cpu: 8.3,
    memory: 128,
    status: "running",
    user: "spectre",
    command: "offsecctl ai plan --scope 10.10.0.0/24",
  },
  {
    id: "3",
    name: "nmap",
    pid: 1003,
    cpu: 45.2,
    memory: 64,
    status: "running",
    user: "spectre",
    command: "nmap -sV 10.10.10.0/24",
  },
  {
    id: "4",
    name: "metasploit",
    pid: 1004,
    cpu: 15.7,
    memory: 512,
    status: "running",
    user: "spectre",
    command: "msfconsole -q",
  },
  {
    id: "5",
    name: "websocket",
    pid: 1005,
    cpu: 2.1,
    memory: 32,
    status: "sleeping",
    user: "spectre",
    command: "ws-nexus --port 8000",
  },
];

export default function ProcessManagerWindow() {
  const [processes, setProcesses] = useState<Process[]>(mockProcesses);
  const [sortBy, setSortBy] = useState<"cpu" | "memory" | "name">("cpu");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    // Simuler la mise à jour des processus
    const interval = setInterval(() => {
      setProcesses((prev) =>
        prev.map((p) => ({
          ...p,
          cpu: Math.max(0, p.cpu + (Math.random() - 0.5) * 5),
          memory: Math.max(0, p.memory + (Math.random() - 0.5) * 10),
        }))
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const sortedProcesses = [...processes].sort((a, b) => {
    if (sortBy === "cpu") return b.cpu - a.cpu;
    if (sortBy === "memory") return b.memory - a.memory;
    return a.name.localeCompare(b.name);
  });

  const filteredProcesses = sortedProcesses.filter((p) =>
    p.name.toLowerCase().includes(filter.toLowerCase()) ||
    p.command.toLowerCase().includes(filter.toLowerCase())
  );

  const totalCpu = processes.reduce((sum, p) => sum + p.cpu, 0);
  const totalMemory = processes.reduce((sum, p) => sum + p.memory, 0);

  const addNotification = useNotificationsStore((state) => state.addNotification);

  const handleKill = (pid: number) => {
    const process = processes.find((p) => p.pid === pid);
    if (process && confirm(`Tuer le processus ${process.name} (PID ${pid})?`)) {
      setProcesses((prev) => prev.filter((p) => p.pid !== pid));
      addNotification({
        title: "Processus terminé",
        message: `${process.name} (PID ${pid}) a été terminé`,
        level: "warning",
      });
    }
  };

  const getStatusColor = (status: Process["status"]) => {
    switch (status) {
      case "running":
        return "#7efcf7";
      case "sleeping":
        return "#9eb3d9";
      case "zombie":
        return "#ff5f6d";
      default:
        return "#9eb3d9";
    }
  };

  return (
    <div className="process-manager-window">
      <div className="window-help-banner">
        <p>
          💡 <strong>Gestionnaire de processus:</strong> Surveillez et gérez les processus système. 
          Cliquez sur les en-têtes pour trier. Double-cliquez pour tuer un processus.
        </p>
      </div>

      <div className="process-toolbar">
        <div className="process-stats">
          <div className="stat-item">
            <span className="stat-label">CPU Total:</span>
            <span className="stat-value">{totalCpu.toFixed(1)}%</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Mémoire:</span>
            <span className="stat-value">{totalMemory.toFixed(0)} MB</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Processus:</span>
            <span className="stat-value">{processes.length}</span>
          </div>
        </div>
        <div className="process-controls">
          <input
            type="text"
            placeholder="Rechercher un processus..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="process-search"
          />
          <button onClick={() => setProcesses(mockProcesses)} className="btn-refresh">
            🔄 Actualiser
          </button>
        </div>
      </div>

      <div className="process-table">
        <div className="process-header">
          <div
            className="process-col process-col-name"
            onClick={() => setSortBy("name")}
          >
            Nom {sortBy === "name" && "▼"}
          </div>
          <div
            className="process-col process-col-pid"
          >
            PID
          </div>
          <div
            className="process-col process-col-cpu"
            onClick={() => setSortBy("cpu")}
          >
            CPU {sortBy === "cpu" && "▼"} %
          </div>
          <div
            className="process-col process-col-memory"
            onClick={() => setSortBy("memory")}
          >
            Mémoire {sortBy === "memory" && "▼"} MB
          </div>
          <div className="process-col process-col-status">Statut</div>
          <div className="process-col process-col-user">Utilisateur</div>
          <div className="process-col process-col-actions">Actions</div>
        </div>
        <div className="process-body">
          {filteredProcesses.map((process) => (
            <div key={process.id} className="process-row">
              <div className="process-col process-col-name">
                <span className="process-name">{process.name}</span>
              </div>
              <div className="process-col process-col-pid">{process.pid}</div>
              <div className="process-col process-col-cpu">
                <div className="process-bar">
                  <div
                    className="process-bar-fill"
                    style={{
                      width: `${Math.min(100, process.cpu)}%`,
                      backgroundColor: process.cpu > 50 ? "#ff5f6d" : "#7efcf7",
                    }}
                  />
                  <span className="process-bar-value">{process.cpu.toFixed(1)}%</span>
                </div>
              </div>
              <div className="process-col process-col-memory">
                <div className="process-bar">
                  <div
                    className="process-bar-fill"
                    style={{
                      width: `${Math.min(100, (process.memory / 1024) * 100)}%`,
                      backgroundColor: "#9eb3d9",
                    }}
                  />
                  <span className="process-bar-value">{process.memory} MB</span>
                </div>
              </div>
              <div className="process-col process-col-status">
                <span
                  className="process-status"
                  style={{ color: getStatusColor(process.status) }}
                >
                  ● {process.status}
                </span>
              </div>
              <div className="process-col process-col-user">{process.user}</div>
              <div className="process-col process-col-actions">
                <button
                  onClick={() => handleKill(process.pid)}
                  className="btn-kill"
                  title="Tuer le processus"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="process-footer">
        <small>Commande: {filteredProcesses[0]?.command || "Aucun processus sélectionné"}</small>
      </div>
    </div>
  );
}


