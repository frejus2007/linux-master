import { useState } from "react";
import { executeRealScan, executeRealExploit } from "../../api/real";
import { useNotificationsStore } from "../../state/useNotificationsStore";

interface QuickAttack {
  id: string;
  name: string;
  icon: string;
  description: string;
  module: string;
  color: string;
  category: "scan" | "exploit" | "brute";
}

const QUICK_ATTACKS: QuickAttack[] = [
  {
    id: "quick-scan",
    name: "Scan Rapide",
    icon: "🔍",
    description: "Découvrir les ports ouverts",
    module: "recon-001",
    color: "#4ecdc4",
    category: "scan"
  },
  {
    id: "full-scan",
    name: "Scan Complet",
    icon: "🔎",
    description: "Analyse approfondie",
    module: "recon-002",
    color: "#95e1d3",
    category: "scan"
  },
  {
    id: "web-scan",
    name: "Scan Web",
    icon: "🌐",
    description: "Découvrir les endpoints web",
    module: "recon-003",
    color: "#a8e6cf",
    category: "scan"
  },
  {
    id: "eternalblue",
    name: "EternalBlue",
    icon: "💥",
    description: "Exploit Windows SMB",
    module: "msf-001",
    color: "#ff6b35",
    category: "exploit"
  },
  {
    id: "struts",
    name: "Apache Struts",
    icon: "⚡",
    description: "Exploit Apache Struts RCE",
    module: "msf-002",
    color: "#ff8c42",
    category: "exploit"
  },
  {
    id: "log4j",
    name: "Log4j RCE",
    icon: "🔥",
    description: "Exploit Log4j",
    module: "msf-003",
    color: "#ffa500",
    category: "exploit"
  },
  {
    id: "sql-injection",
    name: "SQL Injection",
    icon: "💉",
    description: "Tester injection SQL",
    module: "custom-001",
    color: "#ff5f6d",
    category: "exploit"
  },
  {
    id: "ssh-brute",
    name: "SSH Brute Force",
    icon: "🔐",
    description: "Forcer SSH",
    module: "brute-001",
    color: "#c44569",
    category: "brute"
  }
];

export default function QuickAttackWindow() {
  const [target, setTarget] = useState("");
  const [running, setRunning] = useState<Record<string, boolean>>({});
  const [results, setResults] = useState<Record<string, any>>({});
  
  const addNotification = useNotificationsStore((state) => state.addNotification);

  const handleAttack = async (attack: QuickAttack) => {
    if (!target.trim() || running[attack.id]) return;

    setRunning(prev => ({ ...prev, [attack.id]: true }));
    
    addNotification({
      type: "info",
      title: `🚀 ${attack.name}`,
      message: `Attaque lancée sur ${target}`
    });

    try {
      let result;
      
      if (attack.category === "scan") {
        const scanType = attack.module === "recon-002" ? "full" : "quick";
        result = await executeRealScan({
          target: target.trim(),
          scan_type: scanType
        });
      } else {
        result = await executeRealExploit({
          module_id: attack.module,
          target: target.trim(),
          lhost: "10.10.10.5",
          lport: 4444
        });
      }

      setResults(prev => ({ ...prev, [attack.id]: result }));

      if (result.success) {
        addNotification({
          type: "success",
          title: `✅ ${attack.name} réussi!`,
          message: attack.category === "scan" 
            ? `${result.open_ports?.length || 0} ports ouverts`
            : "Exploitation réussie"
        });
      } else {
        addNotification({
          type: "warning",
          title: `⚠️ ${attack.name} échoué`,
          message: result.error || "Échec de l'attaque"
        });
      }
    } catch (error: any) {
      addNotification({
        type: "error",
        title: "❌ Erreur",
        message: error.message || "Une erreur est survenue"
      });
    } finally {
      setRunning(prev => ({ ...prev, [attack.id]: false }));
    }
  };

  const categories = {
    scan: QUICK_ATTACKS.filter(a => a.category === "scan"),
    exploit: QUICK_ATTACKS.filter(a => a.category === "exploit"),
    brute: QUICK_ATTACKS.filter(a => a.category === "brute")
  };

  return (
    <div style={{
      padding: "24px",
      height: "100%",
      overflow: "auto",
      background: "linear-gradient(135deg, #0a0e27 0%, #1a1f3a 100%)",
      color: "#fff"
    }}>
      {/* Header */}
      <div style={{ marginBottom: "32px", textAlign: "center" }}>
        <h1 style={{
          fontSize: "32px",
          fontWeight: "bold",
          marginBottom: "8px",
          background: "linear-gradient(90deg, #ff6b35, #f7931e)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          ⚡ Attaques Rapides
        </h1>
        <p style={{ color: "#9eb3d9", fontSize: "14px" }}>
          Un clic pour lancer une attaque
        </p>
      </div>

      {/* Target Input */}
      <div style={{
        background: "#1a1f3a",
        borderRadius: "12px",
        padding: "20px",
        border: "1px solid #2a2f4a",
        marginBottom: "24px"
      }}>
        <label style={{
          display: "block",
          marginBottom: "12px",
          fontSize: "14px",
          color: "#9eb3d9",
          fontWeight: "bold"
        }}>
          🎯 Cible
        </label>
        <input
          type="text"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="10.10.10.100 ou http://example.com"
          style={{
            width: "100%",
            padding: "16px",
            fontSize: "16px",
            background: "#0a0e27",
            border: "2px solid #2a2f4a",
            borderRadius: "8px",
            color: "#fff",
            outline: "none"
          }}
        />
      </div>

      {/* Scan Attacks */}
      <div style={{ marginBottom: "32px" }}>
        <h2 style={{
          fontSize: "20px",
          marginBottom: "16px",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }}>
          🔍 Reconnaissance
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "12px"
        }}>
          {categories.scan.map((attack) => (
            <button
              key={attack.id}
              onClick={() => handleAttack(attack)}
              disabled={!target.trim() || running[attack.id]}
              style={{
                background: `linear-gradient(135deg, ${attack.color}20, ${attack.color}10)`,
                border: `2px solid ${attack.color}60`,
                borderRadius: "12px",
                padding: "20px",
                cursor: running[attack.id] ? "wait" : "pointer",
                transition: "all 0.3s ease",
                textAlign: "center",
                color: "#fff",
                opacity: !target.trim() ? 0.5 : 1
              }}
              onMouseEnter={(e) => {
                if (!running[attack.id] && target.trim()) {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = `0 8px 24px ${attack.color}40`;
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ fontSize: "32px", marginBottom: "8px" }}>
                {running[attack.id] ? "⏳" : attack.icon}
              </div>
              <div style={{
                fontSize: "16px",
                fontWeight: "bold",
                marginBottom: "4px"
              }}>
                {attack.name}
              </div>
              <div style={{
                fontSize: "12px",
                color: "#9eb3d9"
              }}>
                {attack.description}
              </div>
              {results[attack.id] && (
                <div style={{
                  marginTop: "8px",
                  fontSize: "12px",
                  color: results[attack.id].success ? "#7efcf7" : "#ff5f6d"
                }}>
                  {results[attack.id].success ? "✅ Réussi" : "❌ Échoué"}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Exploit Attacks */}
      <div style={{ marginBottom: "32px" }}>
        <h2 style={{
          fontSize: "20px",
          marginBottom: "16px",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }}>
          💥 Exploitation
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "12px"
        }}>
          {categories.exploit.map((attack) => (
            <button
              key={attack.id}
              onClick={() => handleAttack(attack)}
              disabled={!target.trim() || running[attack.id]}
              style={{
                background: `linear-gradient(135deg, ${attack.color}20, ${attack.color}10)`,
                border: `2px solid ${attack.color}60`,
                borderRadius: "12px",
                padding: "20px",
                cursor: running[attack.id] ? "wait" : "pointer",
                transition: "all 0.3s ease",
                textAlign: "center",
                color: "#fff",
                opacity: !target.trim() ? 0.5 : 1
              }}
              onMouseEnter={(e) => {
                if (!running[attack.id] && target.trim()) {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = `0 8px 24px ${attack.color}40`;
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ fontSize: "32px", marginBottom: "8px" }}>
                {running[attack.id] ? "⏳" : attack.icon}
              </div>
              <div style={{
                fontSize: "16px",
                fontWeight: "bold",
                marginBottom: "4px"
              }}>
                {attack.name}
              </div>
              <div style={{
                fontSize: "12px",
                color: "#9eb3d9"
              }}>
                {attack.description}
              </div>
              {results[attack.id] && (
                <div style={{
                  marginTop: "8px",
                  fontSize: "12px",
                  color: results[attack.id].success ? "#7efcf7" : "#ff5f6d"
                }}>
                  {results[attack.id].success ? "✅ Réussi" : "❌ Échoué"}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Brute Force Attacks */}
      <div>
        <h2 style={{
          fontSize: "20px",
          marginBottom: "16px",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }}>
          🔐 Brute Force
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "12px"
        }}>
          {categories.brute.map((attack) => (
            <button
              key={attack.id}
              onClick={() => handleAttack(attack)}
              disabled={!target.trim() || running[attack.id]}
              style={{
                background: `linear-gradient(135deg, ${attack.color}20, ${attack.color}10)`,
                border: `2px solid ${attack.color}60`,
                borderRadius: "12px",
                padding: "20px",
                cursor: running[attack.id] ? "wait" : "pointer",
                transition: "all 0.3s ease",
                textAlign: "center",
                color: "#fff",
                opacity: !target.trim() ? 0.5 : 1
              }}
              onMouseEnter={(e) => {
                if (!running[attack.id] && target.trim()) {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = `0 8px 24px ${attack.color}40`;
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ fontSize: "32px", marginBottom: "8px" }}>
                {running[attack.id] ? "⏳" : attack.icon}
              </div>
              <div style={{
                fontSize: "16px",
                fontWeight: "bold",
                marginBottom: "4px"
              }}>
                {attack.name}
              </div>
              <div style={{
                fontSize: "12px",
                color: "#9eb3d9"
              }}>
                {attack.description}
              </div>
              {results[attack.id] && (
                <div style={{
                  marginTop: "8px",
                  fontSize: "12px",
                  color: results[attack.id].success ? "#7efcf7" : "#ff5f6d"
                }}>
                  {results[attack.id].success ? "✅ Réussi" : "❌ Échoué"}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

