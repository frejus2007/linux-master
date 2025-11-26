import { useState } from "react";
import {
  usePostOpsStore,
  PersistenceMethod,
  EvidenceItem,
  ExfilJob,
} from "../../state/usePostOpsStore";
import { useNotificationsStore } from "../../state/useNotificationsStore";

export default function PostOpsWindow() {
  const persistenceMethods = usePostOpsStore((state) => state.persistenceMethods);
  const evidence = usePostOpsStore((state) => state.evidence);
  const exfilJobs = usePostOpsStore((state) => state.exfilJobs);
  const activities = usePostOpsStore((state) => state.activities);
  const selectedEvidence = usePostOpsStore((state) => state.selectedEvidence);
  const selectedExfil = usePostOpsStore((state) => state.selectedExfil);
  const updatePersistence = usePostOpsStore((state) => state.updatePersistence);
  const addEvidence = usePostOpsStore((state) => state.addEvidence);
  const removeEvidence = usePostOpsStore((state) => state.removeEvidence);
  const addExfilJob = usePostOpsStore((state) => state.addExfilJob);
  const updateExfilJob = usePostOpsStore((state) => state.updateExfilJob);
  const addActivity = usePostOpsStore((state) => state.addActivity);
  const selectEvidence = usePostOpsStore((state) => state.selectEvidence);
  const selectExfil = usePostOpsStore((state) => state.selectExfil);
  const clearActivities = usePostOpsStore((state) => state.clearActivities);
  const addNotification = useNotificationsStore((state) => state.addNotification);

  const [target, setTarget] = useState("10.10.10.100");
  const [exfilMethod, setExfilMethod] = useState<ExfilJob["method"]>("http");
  const [exfilName, setExfilName] = useState("");

  const activePersistence = persistenceMethods.filter((p) => p.status === "active").length;
  const totalEvidence = evidence.length;
  const totalSize = evidence.reduce((sum, e) => sum + e.size, 0);
  const activeExfils = exfilJobs.filter((j) => j.status === "uploading").length;

  const handleInstallPersistence = async (method: PersistenceMethod) => {
    updatePersistence(method.id, { status: "installed" });
    addActivity({
      type: "persistence",
      action: `Installing ${method.name}...`,
      target: method.target,
      status: "in_progress",
    });

    await new Promise((resolve) => setTimeout(resolve, 1500));

    const success = Math.random() > 0.1;
    if (success) {
      updatePersistence(method.id, {
        status: "active",
        installedAt: Date.now(),
      });
      addNotification({
        title: "Persistance installée",
        message: `${method.name} a été installé avec succès sur ${method.target}`,
        level: "success",
      });
      addActivity({
        type: "persistence",
        action: `✓ ${method.name} installed and active`,
        target: method.target,
        status: "success",
      });
    } else {
      updatePersistence(method.id, { status: "detected" });
      addNotification({
        title: "Persistance détectée",
        message: `${method.name} a été détecté par la sécurité`,
        level: "warning",
      });
      addActivity({
        type: "persistence",
        action: `✗ ${method.name} detected by security`,
        target: method.target,
        status: "failed",
      });
    }
  };

  const handleCollectEvidence = async (type: EvidenceItem["type"]) => {
    const names: Record<EvidenceItem["type"], string> = {
      file: "sensitive_data.txt",
      screenshot: "desktop_screenshot.png",
      keylog: "keylog_export.log",
      credential: "credentials_dump.txt",
      network: "network_capture.pcap",
    };

    const sizes: Record<EvidenceItem["type"], number> = {
      file: 1024 * 256,
      screenshot: 1024 * 512,
      keylog: 1024 * 128,
      credential: 1024 * 64,
      network: 1024 * 2048,
    };

    addActivity({
      type: "evidence",
      action: `Collecting ${type}...`,
      target: target,
      status: "in_progress",
    });

    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newEvidence: EvidenceItem = {
      id: `evid-${Date.now()}`,
      type,
      name: names[type],
      path: `/tmp/collected/${names[type]}`,
      size: sizes[type],
      collectedAt: Date.now(),
    };

    addEvidence(newEvidence);
    addNotification({
      title: "Preuve collectée",
      message: `${names[type]} (${(sizes[type] / 1024).toFixed(0)} KB) collecté avec succès`,
      level: "success",
    });
  };

  const handleCreateExfil = () => {
    if (!exfilName.trim() || evidence.length === 0) return;

    const selectedItems = selectedEvidence
      ? [selectedEvidence]
      : evidence.slice(0, 3).map((e) => e.id);

    const newJob: ExfilJob = {
      id: `exfil-${Date.now()}`,
      name: exfilName,
      items: selectedItems,
      method: exfilMethod,
      status: "uploading",
      progress: 0,
      startedAt: Date.now(),
    };

    addExfilJob(newJob);
    selectExfil(newJob.id);
    addNotification({
      title: "Job d'exfiltration créé",
      message: `Job "${exfilName}" créé avec ${selectedItems.length} élément(s)`,
      level: "success",
    });

    // Simulate upload progress
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 10;
      if (currentProgress >= 100) {
        clearInterval(interval);
        updateExfilJob(newJob.id, {
          status: "completed",
          progress: 100,
          completedAt: Date.now(),
        });
        addNotification({
          title: "Exfiltration terminée",
          message: `Job "${newJob.name}" terminé avec succès via ${newJob.method}`,
          level: "success",
        });
        addActivity({
          type: "exfil",
          action: `✓ Exfiltration completed: ${newJob.name}`,
          target: newJob.method,
          status: "success",
        });
      } else {
        updateExfilJob(newJob.id, { progress: currentProgress });
      }
    }, 500);

    setExfilName("");
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const selectedEvidenceData = evidence.find((e) => e.id === selectedEvidence);
  const selectedExfilData = exfilJobs.find((j) => j.id === selectedExfil);

  return (
    <div className="postops-window">
      <div className="window-help-banner">
        <p>
          💡 <strong>Post-Exploitation:</strong> Après avoir obtenu un accès, installez la persistance, collectez des preuves, 
          puis créez un job d'exfiltration pour transférer les données. Les activités sont enregistrées dans la timeline.
        </p>
      </div>
      <div className="postops-header">
        <div className="postops-stats">
          <div className="stat-card">
            <span className="stat-label">Persistance</span>
            <span className="stat-value">{activePersistence}</span>
          </div>
          <div className="stat-card stat-evidence">
            <span className="stat-label">Preuves</span>
            <span className="stat-value">{totalEvidence}</span>
          </div>
          <div className="stat-card stat-size">
            <span className="stat-label">Taille totale</span>
            <span className="stat-value">{formatSize(totalSize)}</span>
          </div>
          <div className="stat-card stat-exfil">
            <span className="stat-label">Exfiltration</span>
            <span className="stat-value">{activeExfils}</span>
          </div>
        </div>
      </div>

      <div className="postops-main">
        <section className="postops-persistence">
          <header>
            <h4>🔒 Persistance</h4>
            <input
              type="text"
              placeholder="Cible"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="target-input"
            />
          </header>
          <div className="persistence-grid">
            {persistenceMethods.map((method) => (
              <article
                key={method.id}
                className={`persistence-card status-${method.status}`}
              >
                <div className="persistence-header">
                  <div>
                    <strong>{method.name}</strong>
                    <span className="persistence-type">{method.type}</span>
                  </div>
                  <span className={`status-badge status-${method.status}`}>
                    {method.status}
                  </span>
                </div>
                <p className="persistence-target">🎯 {method.target}</p>
                {method.installedAt && (
                  <small className="persistence-time">
                    Installé: {new Date(method.installedAt).toLocaleTimeString()}
                  </small>
                )}
                <button
                  onClick={() => handleInstallPersistence(method)}
                  disabled={method.status === "active" || method.status === "installed"}
                  className="btn-install"
                >
                  {method.status === "active"
                    ? "✓ Actif"
                    : method.status === "installed"
                      ? "⏳ Installation..."
                      : method.status === "detected"
                        ? "✗ Détecté"
                        : "▶ Installer"}
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="postops-evidence">
          <header>
            <h4>📦 Collection de preuves</h4>
            <div className="evidence-actions">
              <button
                onClick={() => handleCollectEvidence("file")}
                className="btn-collect"
              >
                📄 Fichier
              </button>
              <button
                onClick={() => handleCollectEvidence("screenshot")}
                className="btn-collect"
              >
                📸 Screenshot
              </button>
              <button
                onClick={() => handleCollectEvidence("credential")}
                className="btn-collect"
              >
                🔑 Credentials
              </button>
            </div>
          </header>
          {evidence.length === 0 ? (
            <div className="evidence-empty">
              <p>Aucune preuve collectée</p>
              <small>Utilisez les boutons ci-dessus pour collecter</small>
            </div>
          ) : (
            <div className="evidence-list">
              {evidence.map((item) => {
                const typeIcons: Record<EvidenceItem["type"], string> = {
                  file: "📄",
                  screenshot: "📸",
                  keylog: "⌨️",
                  credential: "🔑",
                  network: "🌐",
                };
                return (
                  <article
                    key={item.id}
                    className={`evidence-card ${selectedEvidence === item.id ? "selected" : ""}`}
                    onClick={() => selectEvidence(item.id)}
                  >
                    <div className="evidence-icon">{typeIcons[item.type]}</div>
                    <div className="evidence-info">
                      <strong>{item.name}</strong>
                      <span className="evidence-path">{item.path}</span>
                      <span className="evidence-size">{formatSize(item.size)}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeEvidence(item.id);
                      }}
                      className="btn-remove"
                    >
                      ×
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>

      <div className="postops-exfil">
        <section className="exfil-controls">
          <header>
            <h4>🚀 Exfiltration</h4>
          </header>
          <div className="exfil-form">
            <input
              type="text"
              placeholder="Nom du job"
              value={exfilName}
              onChange={(e) => setExfilName(e.target.value)}
              className="exfil-name-input"
            />
            <select
              value={exfilMethod}
              onChange={(e) => setExfilMethod(e.target.value as ExfilJob["method"])}
              className="exfil-method-select"
            >
              <option value="http">HTTP</option>
              <option value="dns">DNS</option>
              <option value="icmp">ICMP</option>
              <option value="ftp">FTP</option>
              <option value="sftp">SFTP</option>
            </select>
            <button
              onClick={handleCreateExfil}
              disabled={!exfilName.trim() || evidence.length === 0}
              className="btn-create-exfil"
            >
              Créer job
            </button>
          </div>
          {exfilJobs.length > 0 && (
            <div className="exfil-jobs">
              {exfilJobs.map((job) => (
                <article
                  key={job.id}
                  className={`exfil-job-card ${selectedExfil === job.id ? "selected" : ""} status-${job.status}`}
                  onClick={() => selectExfil(job.id)}
                >
                  <div className="exfil-job-header">
                    <strong>{job.name}</strong>
                    <span className={`status-badge status-${job.status}`}>
                      {job.status}
                    </span>
                  </div>
                  <div className="exfil-job-info">
                    <span>📦 {job.items.length} items</span>
                    <span>🌐 {job.method.toUpperCase()}</span>
                  </div>
                  {job.status === "uploading" && (
                    <div className="exfil-progress">
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${job.progress}%` }}
                        />
                      </div>
                      <span>{job.progress}%</span>
                    </div>
                  )}
                  {job.completedAt && (
                    <small className="exfil-completed">
                      Complété: {new Date(job.completedAt).toLocaleTimeString()}
                    </small>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="postops-activity">
          <header>
            <h4>📊 Activités</h4>
            <button onClick={clearActivities} className="btn-clear">
              Effacer
            </button>
          </header>
          <div className="activity-list">
            {activities.length === 0 ? (
              <p className="activity-empty">Aucune activité récente</p>
            ) : (
              activities.map((activity) => (
                <div
                  key={activity.id}
                  className={`activity-item status-${activity.status}`}
                >
                  <span className="activity-time">
                    {new Date(activity.timestamp).toLocaleTimeString()}
                  </span>
                  <span className={`activity-type type-${activity.type}`}>
                    {activity.type}
                  </span>
                  <div className="activity-content">
                    <p className="activity-action">{activity.action}</p>
                    <span className="activity-target">🎯 {activity.target}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

