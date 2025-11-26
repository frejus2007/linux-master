import { useState } from "react";
import { usePreferencesStore } from "../../state/usePreferencesStore";
import { useModalStore } from "../../state/useModalStore";
import { useDesktopStore } from "../../state/useDesktopStore";

const themes = [
  { id: "neon", label: "Neon Ops" },
  { id: "stealth", label: "Stealth" },
] as const;

const opsecLevels = [
  { id: "stealth", label: "Stealth" },
  { id: "balanced", label: "Balanced" },
  { id: "aggressive", label: "Aggressive" },
] as const;

export default function SettingsWindow() {
  const theme = usePreferencesStore((state) => state.theme);
  const opsec = usePreferencesStore((state) => state.opsecLevel);
  const setTheme = usePreferencesStore((state) => state.setTheme);
  const setOpsec = usePreferencesStore((state) => state.setOpsecLevel);
  const profiles = usePreferencesStore((state) => state.profiles);
  const activeProfile = usePreferencesStore((state) => state.activeProfile);
  const selectProfile = usePreferencesStore((state) => state.selectProfile);
  const addProfile = usePreferencesStore((state) => state.addProfile);
  const confirm = useModalStore((state) => state.confirm);
  const alert = useModalStore((state) => state.alert);
  const loadPreset = useDesktopStore((state) => state.loadPreset);
  const [newProfile, setNewProfile] = useState("");
  const [autoLock, setAutoLock] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const handleLoadPreset = async (presetId: string) => {
    const confirmed = await confirm(
      "Charger un preset",
      `Voulez-vous charger le preset ${presetId} ? Cela remplacera votre disposition actuelle.`
    );
    if (confirmed) {
      loadPreset(presetId);
      await alert("Preset chargé", `Le preset ${presetId} a été chargé avec succès.`);
    }
  };

  return (
    <div className="settings-window">
      <div className="settings-grid">
        <section className="settings-section">
          <h4>🎨 Apparence</h4>
          <div className="setting-options">
            {themes.map((option) => (
              <label key={option.id} className={theme === option.id ? "active" : ""}>
                <input
                  type="radio"
                  name="theme"
                  value={option.id}
                  checked={theme === option.id}
                  onChange={() => setTheme(option.id)}
                />
                {option.label}
              </label>
            ))}
          </div>
        </section>

        <section className="settings-section">
          <h4>🔒 Profil OPSEC</h4>
          <div className="setting-options">
            {opsecLevels.map((option) => (
              <label key={option.id} className={opsec === option.id ? "active" : ""}>
                <input
                  type="radio"
                  name="opsec"
                  value={option.id}
                  checked={opsec === option.id}
                  onChange={() => setOpsec(option.id)}
                />
                {option.label}
              </label>
            ))}
          </div>
          <div className="setting-description">
            <small>
              {opsec === "stealth" && "Mode furtif : activité minimale, délais aléatoires"}
              {opsec === "balanced" && "Mode équilibré : compromis entre vitesse et discrétion"}
              {opsec === "aggressive" && "Mode agressif : vitesse maximale, risque de détection"}
            </small>
          </div>
        </section>

        <section className="settings-section">
          <h4>⚙️ Préférences système</h4>
          <div className="setting-switches">
            <label className="switch-item">
              <input
                type="checkbox"
                checked={autoLock}
                onChange={(e) => setAutoLock(e.target.checked)}
              />
              <span>Verrouillage automatique (1h)</span>
            </label>
            <label className="switch-item">
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
              />
              <span>Notifications actives</span>
            </label>
          </div>
        </section>

        <section className="settings-section">
          <h4>📐 Dispositions</h4>
          <div className="preset-buttons">
            <button
              className="preset-btn"
              onClick={() => handleLoadPreset("recon")}
            >
              🛰️ Charger Preset Recon
            </button>
            <button
              className="preset-btn"
              onClick={() => handleLoadPreset("exploit")}
            >
              ⚡ Charger Preset Exploit
            </button>
          </div>
        </section>

        <section className="settings-section settings-section-wide">
          <h4>👤 Profils utilisateur</h4>
          <div className="profiles-grid">
            {profiles.map((profile) => (
              <button
                key={profile.id}
                className={activeProfile === profile.id ? "profile-card active" : "profile-card"}
                onClick={() => selectProfile(profile.id)}
              >
                <strong>{profile.name}</strong>
                <small>
                  Dernière connexion : {new Date(profile.lastLogin).toLocaleString()}
                </small>
              </button>
            ))}
          </div>
          <div className="profile-form">
            <input
              type="text"
              placeholder="Nouveau profil"
              value={newProfile}
              onChange={(e) => setNewProfile(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && newProfile.trim()) {
                  addProfile(newProfile.trim());
                  setNewProfile("");
                }
              }}
            />
            <button
              onClick={() => {
                if (newProfile.trim()) {
                  addProfile(newProfile.trim());
                  setNewProfile("");
                }
              }}
              disabled={!newProfile.trim()}
            >
              Ajouter
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

