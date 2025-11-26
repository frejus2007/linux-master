import { useState } from "react";
import { useExploitStore } from "../../state/useExploitStore";
import { executeRealScan, executeRealExploit } from "../../api/real";
import { useNotificationsStore } from "../../state/useNotificationsStore";

type AttackStep = "target" | "scan" | "exploit" | "results";

interface AttackPreset {
  id: string;
  name: string;
  icon: string;
  description: string;
  steps: {
    scan: string;
    exploit: string[];
  };
  color: string;
}

const ATTACK_PRESETS: AttackPreset[] = [
  {
    id: "quick-win",
    name: "Victoire Rapide",
    icon: "⚡",
    description: "Scan rapide + exploitation automatique",
    steps: {
      scan: "recon-001",
      exploit: ["msf-001", "brute-001"]
    },
    color: "#ff6b35"
  },
  {
    id: "web-app",
    name: "Application Web",
    icon: "🌐",
    description: "Attaque complète d'une application web",
    steps: {
      scan: "recon-003",
      exploit: ["custom-001", "web-001", "web-002"]
    },
    color: "#4ecdc4"
  },
  {
    id: "network",
    name: "Réseau Complet",
    icon: "🕸️",
    description: "Scan réseau complet + exploitation",
    steps: {
      scan: "recon-002",
      exploit: ["msf-001", "msf-002", "brute-001"]
    },
    color: "#95e1d3"
  },
  {
    id: "stealth",
    name: "Mode Furtif",
    icon: "🥷",
    description: "Attaque discrète et progressive",
    steps: {
      scan: "recon-001",
      exploit: ["msf-003", "custom-001"]
    },
    color: "#a8e6cf"
  }
];

export default function AttackWizardWindow() {
  const [step, setStep] = useState<AttackStep>("target");
  const [target, setTarget] = useState("");
  const [selectedPreset, setSelectedPreset] = useState<AttackPreset | null>(null);
  const [scanResults, setScanResults] = useState<any>(null);
  const [exploitResults, setExploitResults] = useState<any[]>([]);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const addNotification = useNotificationsStore((state) => state.addNotification);
  const updateModule = useExploitStore((state) => state.updateModule);

  const handlePresetSelect = (preset: AttackPreset) => {
    setSelectedPreset(preset);
    setStep("target");
  };

  const handleStartAttack = async () => {
    if (!target.trim() || !selectedPreset) return;
    
    setRunning(true);
    setStep("scan");
    setProgress(10);

    try {
      // Étape 1: Scan
      addNotification({
        type: "info",
        title: "🔍 Scan en cours...",
        message: `Analyse de ${target}`
      });

      const scanType = selectedPreset.steps.scan === "recon-002" ? "full" : "quick";
      const scanResult = await executeRealScan({
        target: target.trim(),
        scan_type: scanType
      });

      setScanResults(scanResult);
      setProgress(50);
      
      if (scanResult.success) {
        addNotification({
          type: "success",
          title: "✅ Scan réussi!",
          message: `${scanResult.open_ports?.length || 0} ports ouverts découverts`
        });
      }

      // Étape 2: Exploitation
      setStep("exploit");
      setProgress(60);

      const results: any[] = [];
      for (let i = 0; i < selectedPreset.steps.exploit.length; i++) {
        const moduleId = selectedPreset.steps.exploit[i];
        setProgress(60 + (i * 30 / selectedPreset.steps.exploit.length));

        addNotification({
          type: "info",
          title: `🚀 Exploitation ${i + 1}/${selectedPreset.steps.exploit.length}`,
          message: `Module: ${moduleId}`
        });

        const exploitResult = await executeRealExploit({
          module_id: moduleId,
          target: target.trim(),
          lhost: "10.10.10.5",
          lport: 4444
        });

        results.push({
          module: moduleId,
          ...exploitResult
        });

        if (exploitResult.success) {
          addNotification({
            type: "success",
            title: "✅ Exploitation réussie!",
            message: `Module ${moduleId} a réussi`
          });
        } else {
          addNotification({
            type: "warning",
            title: "⚠️ Exploitation échouée",
            message: `Module ${moduleId} a échoué`
          });
        }

        // Mettre à jour le module dans le store
        updateModule(moduleId, {
          status: exploitResult.success ? "success" : "failed"
        });
      }

      setExploitResults(results);
      setProgress(100);
      setStep("results");

      addNotification({
        type: "success",
        title: "🎉 Attaque terminée!",
        message: `${results.filter(r => r.success).length}/${results.length} exploitations réussies`
      });

    } catch (error: any) {
      addNotification({
        type: "error",
        title: "❌ Erreur",
        message: error.message || "Une erreur est survenue"
      });
    } finally {
      setRunning(false);
    }
  };

  const handleReset = () => {
    setStep("target");
    setTarget("");
    setSelectedPreset(null);
    setScanResults(null);
    setExploitResults([]);
    setProgress(0);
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
      <div style={{
        marginBottom: "32px",
        textAlign: "center"
      }}>
        <h1 style={{
          fontSize: "32px",
          fontWeight: "bold",
          marginBottom: "8px",
          background: "linear-gradient(90deg, #ff6b35, #f7931e)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          🎯 Assistant d'Attaque
        </h1>
        <p style={{ color: "#9eb3d9", fontSize: "14px" }}>
          Choisissez un template et lancez votre attaque en 3 clics
        </p>
      </div>

      {/* Progress Bar */}
      {running && (
        <div style={{
          marginBottom: "24px",
          background: "#1a1f3a",
          borderRadius: "12px",
          padding: "16px",
          border: "1px solid #2a2f4a"
        }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "8px",
            fontSize: "14px",
            color: "#9eb3d9"
          }}>
            <span>
              {step === "scan" && "🔍 Scan en cours..."}
              {step === "exploit" && "🚀 Exploitation en cours..."}
              {step === "results" && "✅ Terminé!"}
            </span>
            <span>{progress}%</span>
          </div>
          <div style={{
            width: "100%",
            height: "8px",
            background: "#2a2f4a",
            borderRadius: "4px",
            overflow: "hidden"
          }}>
            <div style={{
              width: `${progress}%`,
              height: "100%",
              background: "linear-gradient(90deg, #ff6b35, #f7931e)",
              transition: "width 0.3s ease"
            }} />
          </div>
        </div>
      )}

      {/* Step 1: Preset Selection */}
      {step === "target" && !selectedPreset && (
        <div>
          <h2 style={{
            fontSize: "20px",
            marginBottom: "20px",
            color: "#fff"
          }}>
            📋 Choisissez un type d'attaque
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "16px"
          }}>
            {ATTACK_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => handlePresetSelect(preset)}
                style={{
                  background: `linear-gradient(135deg, ${preset.color}15, ${preset.color}05)`,
                  border: `2px solid ${preset.color}40`,
                  borderRadius: "16px",
                  padding: "24px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  textAlign: "left",
                  color: "#fff"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.borderColor = preset.color;
                  e.currentTarget.style.boxShadow = `0 8px 24px ${preset.color}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = `${preset.color}40`;
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{
                  fontSize: "32px",
                  marginBottom: "12px"
                }}>
                  {preset.icon}
                </div>
                <h3 style={{
                  fontSize: "18px",
                  fontWeight: "bold",
                  marginBottom: "8px",
                  color: "#fff"
                }}>
                  {preset.name}
                </h3>
                <p style={{
                  fontSize: "14px",
                  color: "#9eb3d9",
                  lineHeight: "1.5"
                }}>
                  {preset.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Target Input */}
      {step === "target" && selectedPreset && (
        <div>
          <h2 style={{
            fontSize: "20px",
            marginBottom: "20px",
            color: "#fff"
          }}>
            🎯 Entrez la cible
          </h2>
          
          <div style={{
            background: "#1a1f3a",
            borderRadius: "12px",
            padding: "24px",
            border: "1px solid #2a2f4a",
            marginBottom: "20px"
          }}>
            <label style={{
              display: "block",
              marginBottom: "12px",
              fontSize: "14px",
              color: "#9eb3d9"
            }}>
              Adresse IP ou URL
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
              onKeyPress={(e) => {
                if (e.key === "Enter" && target.trim()) {
                  handleStartAttack();
                }
              }}
            />
          </div>

          <div style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center"
          }}>
            <button
              onClick={handleReset}
              style={{
                padding: "12px 24px",
                background: "#2a2f4a",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
                cursor: "pointer",
                fontSize: "14px"
              }}
            >
              ← Retour
            </button>
            <button
              onClick={handleStartAttack}
              disabled={!target.trim() || running}
              style={{
                padding: "12px 32px",
                background: running ? "#2a2f4a" : "linear-gradient(90deg, #ff6b35, #f7931e)",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
                cursor: running ? "not-allowed" : "pointer",
                fontSize: "16px",
                fontWeight: "bold",
                opacity: !target.trim() ? 0.5 : 1
              }}
            >
              {running ? "⏳ En cours..." : "🚀 Lancer l'attaque"}
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Results */}
      {step === "results" && (
        <div>
          <h2 style={{
            fontSize: "20px",
            marginBottom: "20px",
            color: "#fff"
          }}>
            📊 Résultats de l'attaque
          </h2>

          {/* Scan Results */}
          {scanResults && (
            <div style={{
              background: "#1a1f3a",
              borderRadius: "12px",
              padding: "20px",
              border: "1px solid #2a2f4a",
              marginBottom: "20px"
            }}>
              <h3 style={{
                fontSize: "16px",
                marginBottom: "12px",
                color: "#fff"
              }}>
                🔍 Résultats du Scan
              </h3>
              {scanResults.success ? (
                <div>
                  <p style={{ color: "#9eb3d9", marginBottom: "8px" }}>
                    ✅ <strong>{scanResults.open_ports?.length || 0}</strong> ports ouverts
                  </p>
                  {scanResults.open_ports && scanResults.open_ports.length > 0 && (
                    <div style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginTop: "12px"
                    }}>
                      {scanResults.open_ports.map((port: string, i: number) => (
                        <span
                          key={i}
                          style={{
                            padding: "6px 12px",
                            background: "#2a2f4a",
                            borderRadius: "6px",
                            fontSize: "12px",
                            color: "#fff"
                          }}
                        >
                          {port}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <p style={{ color: "#ff5f6d" }}>❌ Scan échoué</p>
              )}
            </div>
          )}

          {/* Exploit Results */}
          <div style={{
            background: "#1a1f3a",
            borderRadius: "12px",
            padding: "20px",
            border: "1px solid #2a2f4a",
            marginBottom: "20px"
          }}>
            <h3 style={{
              fontSize: "16px",
              marginBottom: "12px",
              color: "#fff"
            }}>
              🚀 Résultats des Exploitations
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {exploitResults.map((result, i) => (
                <div
                  key={i}
                  style={{
                    padding: "12px",
                    background: result.success ? "#2a4a2a" : "#4a2a2a",
                    borderRadius: "8px",
                    border: `1px solid ${result.success ? "#4a6a4a" : "#6a4a4a"}`
                  }}
                >
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}>
                    <span style={{ color: "#fff", fontWeight: "bold" }}>
                      {result.success ? "✅" : "❌"} {result.module}
                    </span>
                    <span style={{
                      color: result.success ? "#7efcf7" : "#ff5f6d",
                      fontSize: "12px"
                    }}>
                      {result.success ? "RÉUSSI" : "ÉCHOUÉ"}
                    </span>
                  </div>
                  {result.session_id && (
                    <p style={{
                      color: "#9eb3d9",
                      fontSize: "12px",
                      marginTop: "8px"
                    }}>
                      Session: {result.session_id}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleReset}
            style={{
              width: "100%",
              padding: "16px",
              background: "linear-gradient(90deg, #ff6b35, #f7931e)",
              border: "none",
              borderRadius: "8px",
              color: "#fff",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold"
            }}
          >
            🎯 Nouvelle attaque
          </button>
        </div>
      )}
    </div>
  );
}

