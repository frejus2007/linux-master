import { useState } from "react";
import { usePreferencesStore } from "../state/usePreferencesStore";
import { useSessionStore } from "../state/useSessionStore";

export default function LoginScreen() {
  const profiles = usePreferencesStore((state) => state.profiles);
  const selectProfile = usePreferencesStore((state) => state.selectProfile);
  const active = usePreferencesStore((state) => state.activeProfile);
  const [passcode, setPasscode] = useState("");
  const sessionStatus = useSessionStore((state) => state.status);
  const login = useSessionStore((state) => state.login);
  const error = useSessionStore((state) => state.error);

  const unlock = async () => {
    if (!active) {
      // Afficher un message si aucun profil n'est sélectionné
      return;
    }
    if (!passcode.trim()) {
      return;
    }
    await login(active, passcode);
    // Ne pas effacer le passcode en cas d'erreur pour permettre de réessayer
    if (sessionStatus === "authenticated") {
      setPasscode("");
    }
  };
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && active && passcode.trim()) {
      unlock();
    }
  };

  const disabled = sessionStatus === "loading";

  return (
    <div className="login-screen">
      <div className="login-panel">
        <h1>🚀 Helix Nexus</h1>
        <p className="login-subtitle">Système de gestion d'opérations offensives</p>
        <p className="login-instructions">
          👤 <strong>Étape 1:</strong> Sélectionnez votre profil<br />
          🔐 <strong>Étape 2:</strong> Entrez le code mission (par défaut: <code>1337</code>)
        </p>
        <div className="profiles-grid">
          {profiles.map((profile) => (
            <button
              key={profile.id}
              className={`profile-card ${active === profile.id ? "active" : ""}`}
              onClick={() => selectProfile(profile.id)}
              disabled={disabled}
            >
              <strong>{profile.name}</strong>
              <small>Dernier accès {new Date(profile.lastLogin).toLocaleTimeString()}</small>
            </button>
          ))}
        </div>
        <div className="passcode">
          <input
            type="password"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Code mission (par défaut: 1337)"
            disabled={disabled}
            autoFocus={!!active}
          />
          <button 
            onClick={unlock} 
            disabled={disabled || !passcode.trim() || !active}
            title={!active ? "Sélectionnez d'abord un profil" : ""}
          >
            {disabled ? "Connexion..." : "Entrer"}
          </button>
        </div>
        {!active && (
          <p className="login-hint">⚠️ Veuillez sélectionner un profil ci-dessus</p>
        )}
        {error && (
          <div className="error">
            <strong>❌ Erreur:</strong> {error}
            {error.includes("serveur") && (
              <div className="error-details">
                <small>
                  💡 Assurez-vous que l'API backend est démarrée:<br />
                  <code>cd ui/api && python -m uvicorn main:app --reload</code>
                </small>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}


