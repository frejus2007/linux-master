import { useEffect, useState } from "react";
import DesktopShell from "./components/DesktopShell";
import LoginScreen from "./components/LoginScreen";
import CommandPalette from "./components/CommandPalette";
import Modal from "./components/Modal";
import GlobalSearch from "./components/GlobalSearch";
import { useNexusStore } from "./state/useNexusStore";
import { useAIPlansStore } from "./state/useAIPlansStore";
import { useNotificationsStore } from "./state/useNotificationsStore";
import { useSessionStore } from "./state/useSessionStore";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";
import { API_URL } from "./config";
import { MOCK_MODE } from "./api/mock";

export default function App() {
  useKeyboardShortcuts();
  const [apiStatus, setApiStatus] = useState<"checking" | "online" | "offline">("checking");
  const pushEvent = useNexusStore((state) => state.pushEvent);
  const handlePlanEvent = useAIPlansStore((state) => state.handleEvent);
  const addNotification = useNotificationsStore((state) => state.addFromEvent);
  const sessionStatus = useSessionStore((state) => state.status);
  const logout = useSessionStore((state) => state.logout);
  const touchSession = useSessionStore((state) => state.touch);

  // Vérifier la santé de l'API au démarrage (seulement si pas en mode mock)
  useEffect(() => {
    if (MOCK_MODE) {
      setApiStatus("online"); // En mode mock, on considère que tout fonctionne
      return;
    }
    
    const checkApiHealth = async () => {
      try {
        const res = await fetch(`${API_URL}/healthz`, {
          method: "GET",
          signal: AbortSignal.timeout(3000), // Timeout de 3 secondes
        });
        if (res.ok) {
          setApiStatus("online");
        } else {
          setApiStatus("offline");
        }
      } catch (err) {
        console.warn("API backend non disponible:", err);
        setApiStatus("offline");
      }
    };

    checkApiHealth();
    // Vérifier toutes les 10 secondes
    const interval = setInterval(checkApiHealth, 10000);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    if (sessionStatus !== "authenticated") return;
    
    // ⚠️ MODE SIMULATION DÉSACTIVÉ - Seulement les événements réels via WebSocket
    if (false) { // MOCK_MODE désactivé - ne jamais entrer ici
      // Code de simulation supprimé
    } else {
      // Mode normal avec WebSocket
      const wsUrl = `${API_URL.replace("http", "ws")}/ws/nexus`;
      const ws = new WebSocket(wsUrl);
      
      ws.onopen = () => {
        console.log("✅ WebSocket connecté");
      };
      
      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          const enriched = { ...data, timestamp: Date.now() };
          pushEvent(enriched);
          handlePlanEvent(enriched);
          addNotification(enriched);
          touchSession();
        } catch (err) {
          console.error("Erreur parsing WebSocket:", err);
        }
      };
      
      ws.onerror = (err) => {
        console.error("❌ Erreur WebSocket:", err);
        console.warn("💡 Assurez-vous que l'API backend est démarrée sur", API_URL);
      };
      
      ws.onclose = () => {
        console.log("WebSocket fermé");
      };
      
      return () => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.close();
        }
      };
    }
  }, [pushEvent, handlePlanEvent, addNotification, touchSession, sessionStatus]);

  useEffect(() => {
    if (sessionStatus !== "authenticated") return;
    const timer = setTimeout(() => {
      logout();
    }, 60 * 60 * 1000); // auto-lock in 1h
    return () => clearTimeout(timer);
  }, [sessionStatus, logout]);

  return (
    <>
      {apiStatus === "offline" && !MOCK_MODE && (
        <div className="api-status-banner">
          <div className="api-status-content">
            <strong>⚠️ API Backend non disponible</strong>
            <p>L'API backend n'est pas accessible sur {API_URL}</p>
            <div className="api-status-instructions">
              <p><strong>Pour démarrer l'API:</strong></p>
              <div className="api-commands">
                <div className="api-command">
                  <strong>Windows:</strong>
                  <code>cd ui/api && python -m uvicorn main:app --reload --port 8000</code>
                </div>
                <div className="api-command">
                  <strong>Linux/Mac:</strong>
                  <code>cd ui/api && python3 -m uvicorn main:app --reload --port 8000</code>
                </div>
                <div className="api-command">
                  <strong>Ou utilisez le script:</strong>
                  <code>cd ui/api && ./run.sh</code> (Linux/Mac)
                  <code>cd ui/api && run.bat</code> (Windows)
                </div>
              </div>
              <p className="api-note">
                💡 L'API sera accessible sur <code>http://localhost:8000</code>
                <br />
                📚 Documentation: <a href={`${API_URL}/docs`} target="_blank" rel="noopener noreferrer">{API_URL}/docs</a>
              </p>
            </div>
          </div>
        </div>
      )}
      {sessionStatus === "authenticated" ? <DesktopShell /> : <LoginScreen />}
      <CommandPalette />
      <GlobalSearch />
      <Modal />
    </>
  );
}


