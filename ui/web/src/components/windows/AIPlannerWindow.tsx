import { useEffect, useMemo, useState } from "react";
import { createPlan, fetchPlans, runPlan, deletePlan, stopPlan, duplicatePlan } from "../../api/ai";
import { useAIPlansStore } from "../../state/useAIPlansStore";
import { useNotificationsStore } from "../../state/useNotificationsStore";

export default function AIPlannerWindow() {
  const [scope, setScope] = useState("10.10.0.0/24");
  const [objective, setObjective] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const planOrder = useAIPlansStore((state) => state.order);
  const plans = useAIPlansStore((state) => state.plans);
  const selectedPlanId = useAIPlansStore((state) => state.selectedPlanId);
  const setPlans = useAIPlansStore((state) => state.setPlans);
  const upsertPlan = useAIPlansStore((state) => state.upsertPlan);
  const removePlan = useAIPlansStore((state) => state.removePlan);
  const selectPlan = useAIPlansStore((state) => state.selectPlan);
  const logs = useAIPlansStore((state) =>
    selectedPlanId ? state.logs[selectedPlanId] ?? [] : [],
  );
  const addNotification = useNotificationsStore((state) => state.addNotification);

  const planList = useMemo(
    () => planOrder.map((id) => plans[id]).filter(Boolean),
    [planOrder, plans],
  );

  const filteredPlanList = useMemo(() => {
    let filtered = planList;
    
    // Filtre par statut
    if (statusFilter !== "all") {
      filtered = filtered.filter(plan => plan.status === statusFilter);
    }
    
    // Filtre par recherche
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(plan => 
        plan.plan_id.toLowerCase().includes(query) ||
        plan.scope.toLowerCase().includes(query) ||
        (plan.objective && plan.objective.toLowerCase().includes(query))
      );
    }
    
    return filtered;
  }, [planList, statusFilter, searchQuery]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchPlans();
        setPlans(data);
      } catch (err) {
        setError(String(err));
      }
    };
    load();
  }, [setPlans]);

  useEffect(() => {
    if (!selectedPlanId && planList.length) {
      selectPlan(planList[0].plan_id);
    }
  }, [planList, selectedPlanId, selectPlan]);

  const handleCreate = async () => {
    if (!scope.trim()) {
      setError("Le scope est requis");
      addNotification({
        title: "Erreur de validation",
        message: "Veuillez entrer un scope (ex: 10.10.0.0/24)",
        level: "error",
      });
      return;
    }
    
    // Validation du format CIDR basique
    const cidrPattern = /^(\d{1,3}\.){3}\d{1,3}\/\d{1,2}$/;
    if (!cidrPattern.test(scope.trim())) {
      setError("Format de scope invalide. Utilisez le format CIDR (ex: 10.10.0.0/24)");
      addNotification({
        title: "Erreur de validation",
        message: "Format de scope invalide. Utilisez le format CIDR (ex: 10.10.0.0/24)",
        level: "error",
      });
      return;
    }
    
    setLoading(true);
    setError("");
    try {
      const plan = await createPlan(scope.trim(), objective.trim() || undefined);
      upsertPlan(plan);
      selectPlan(plan.plan_id);
      addNotification({
        title: "Plan créé",
        message: `Plan ${plan.plan_id} créé avec succès pour ${scope.trim()}`,
        level: "success",
      });
    } catch (err) {
      const errorMsg = String(err);
      setError(errorMsg);
      addNotification({
        title: "Erreur de création",
        message: errorMsg,
        level: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRun = async (planId: string) => {
    setLoading(true);
    try {
      const plan = await runPlan(planId);
      upsertPlan(plan);
      addNotification({
        title: "Plan lancé",
        message: `Plan ${planId} a été lancé avec succès`,
        level: "success",
      });
    } catch (err) {
      const errorMsg = String(err);
      setError(errorMsg);
      addNotification({
        title: "Erreur d'exécution",
        message: errorMsg,
        level: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleStop = async (planId: string) => {
    setLoading(true);
    try {
      const plan = await stopPlan(planId);
      upsertPlan(plan);
      addNotification({
        title: "Plan arrêté",
        message: `Plan ${planId} a été arrêté`,
        level: "warning",
      });
    } catch (err) {
      const errorMsg = String(err);
      setError(errorMsg);
      addNotification({
        title: "Erreur d'arrêt",
        message: errorMsg,
        level: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (planId: string) => {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer le plan ${planId} ?`)) {
      return;
    }
    
    setLoading(true);
    try {
      await deletePlan(planId);
      removePlan(planId);
      if (selectedPlanId === planId) {
        const remainingPlans = planList.filter(p => p.plan_id !== planId);
        selectPlan(remainingPlans.length > 0 ? remainingPlans[0].plan_id : undefined);
      }
      addNotification({
        title: "Plan supprimé",
        message: `Plan ${planId} a été supprimé`,
        level: "info",
      });
    } catch (err) {
      const errorMsg = String(err);
      setError(errorMsg);
      addNotification({
        title: "Erreur de suppression",
        message: errorMsg,
        level: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDuplicate = async (planId: string) => {
    setLoading(true);
    try {
      const duplicatedPlan = await duplicatePlan(planId);
      upsertPlan(duplicatedPlan);
      selectPlan(duplicatedPlan.plan_id);
      addNotification({
        title: "Plan dupliqué",
        message: `Plan ${planId} a été dupliqué en ${duplicatedPlan.plan_id}`,
        level: "success",
      });
    } catch (err) {
      const errorMsg = String(err);
      setError(errorMsg);
      addNotification({
        title: "Erreur de duplication",
        message: errorMsg,
        level: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const focusedPlan = selectedPlanId
    ? plans[selectedPlanId]
    : planList.length
    ? planList[0]
    : undefined;

  const progress = focusedPlan
    ? (focusedPlan.steps.filter((s) => s.status === "done").length / focusedPlan.steps.length) * 100
    : 0;

  return (
    <div className="ai-planner">
      <div className="window-help-banner">
        <p>
          💡 <strong>Comment utiliser:</strong> Entrez un scope (ex: lab.example.com, 10.10.0.0/24) et un objectif. 
          L'IA générera un plan d'attaque automatisé adapté à votre cible (réseaux sociaux, applications web, infrastructure). 
          <strong>⚠️ Uniquement pour environnements de laboratoire contrôlés et tests d'intrusion autorisés.</strong>
        </p>
      </div>
      <section className="ai-form">
        <div className="section-header">
          <h4>✨ Nouveau plan IA</h4>
          <small>Créez un plan d'attaque automatisé pour une cible</small>
        </div>
        <div className="form-group">
          <label>Scope de la mission</label>
          <input
            value={scope}
            onChange={(e) => setScope(e.target.value)}
            placeholder="Ex: 10.10.0.0/24 ou example.com"
          />
          <small>Indiquez la plage IP ou le domaine à cibler</small>
        </div>
        <div className="form-group">
          <label>Objectif (optionnel)</label>
          <input
            value={objective}
            onChange={(e) => setObjective(e.target.value)}
            placeholder="Ex: Test d'intrusion réseau social / Web app / Infrastructure"
            list="objective-suggestions"
          />
          <datalist id="objective-suggestions">
            <option value="Test d'intrusion réseau social (Facebook/Twitter/Instagram) - Lab contrôlé" />
            <option value="Test d'intrusion application web - Lab contrôlé" />
            <option value="Test d'intrusion infrastructure réseau - Lab contrôlé" />
            <option value="OSINT et reconnaissance réseau social - Lab contrôlé" />
            <option value="Account Takeover Testing - Lab contrôlé" />
            <option value="API Security Testing - Lab contrôlé" />
          </datalist>
          <small>Décrivez l'objectif de la mission (environnement de laboratoire contrôlé uniquement)</small>
        </div>
        <button onClick={handleCreate} disabled={loading} className="btn-primary">
          {loading ? "⏳ Génération..." : "🚀 Générer le plan"}
        </button>
        {error && <p className="error">{error}</p>}
      </section>

      <div className="ai-main">
        <section className="ai-plans">
          <header>
            <h4>📋 Plans disponibles ({filteredPlanList.length}/{planList.length})</h4>
            {focusedPlan && (
              <span className={`status-badge status-${focusedPlan.status}`}>
                {focusedPlan.status}
              </span>
            )}
          </header>
          <div className="plan-filters">
            <input
              type="text"
              placeholder="🔍 Rechercher un plan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="status-filter"
            >
              <option value="all">Tous les statuts</option>
              <option value="draft">Brouillon</option>
              <option value="running">En cours</option>
              <option value="completed">Terminé</option>
              <option value="stopped">Arrêté</option>
            </select>
          </div>
          <div className="plans-grid">
            {filteredPlanList.length === 0 ? (
              <div className="no-plans">
                <p>🔍 Aucun plan trouvé</p>
                <small>
                  {searchQuery || statusFilter !== "all"
                    ? "Essayez de modifier vos critères de recherche"
                    : "Créez votre premier plan ci-dessus"}
                </small>
              </div>
            ) : (
              filteredPlanList.map((plan) => {
              const planProgress =
                (plan.steps.filter((s) => s.status === "done").length / plan.steps.length) * 100;
              return (
                <article
                  key={plan.plan_id}
                  className={`plan-card ${selectedPlanId === plan.plan_id ? "active" : ""}`}
                  onClick={() => selectPlan(plan.plan_id)}
                >
                  <header>
                    <strong>{plan.plan_id}</strong>
                    <span className={`status-badge status-${plan.status}`}>{plan.status}</span>
                  </header>
                  <p className="plan-scope">🎯 {plan.scope}</p>
                  {plan.objective && <p className="plan-objective">📌 {plan.objective}</p>}
                  <div className="plan-progress">
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${planProgress}%` }}
                      />
                    </div>
                    <small>{Math.round(planProgress)}%</small>
                  </div>
                  <div className="plan-steps">
                    {plan.steps.map((step) => (
                      <div key={step.id} className={`step-item step-${step.status}`}>
                        <span className="step-phase">{step.phase}</span>
                        <span className="step-tool">{step.tool}</span>
                        <span className={`step-status status-${step.status}`}>
                          {step.status === "done" ? "✓" : step.status === "running" ? "⟳" : "○"}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="plan-card-actions">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRun(plan.plan_id);
                    }}
                    disabled={loading || plan.status === "running"}
                    className="btn-run"
                  >
                    {plan.status === "running" ? "⏳ En cours..." : "▶ Lancer"}
                  </button>
                    {plan.status === "running" && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleStop(plan.plan_id);
                        }}
                        disabled={loading}
                        className="btn-stop"
                        title="Arrêter"
                      >
                        ⏸
                      </button>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDuplicate(plan.plan_id);
                      }}
                      disabled={loading}
                      className="btn-duplicate"
                      title="Dupliquer"
                    >
                      📋
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(plan.plan_id);
                      }}
                      disabled={loading || plan.status === "running"}
                      className="btn-delete"
                      title="Supprimer"
                    >
                      🗑
                    </button>
                  </div>
                </article>
              );
            }))}
          </div>
        </section>

        {focusedPlan && (
          <section className="ai-detail">
            <header>
              <h4>📊 Plan {focusedPlan.plan_id}</h4>
              <div className="plan-actions">
                <button
                  onClick={() => handleDuplicate(focusedPlan.plan_id)}
                  disabled={loading}
                  className="btn-secondary"
                  title="Dupliquer le plan"
                >
                  📋 Dupliquer
                </button>
                {focusedPlan.status === "running" && (
                  <button
                    onClick={() => handleStop(focusedPlan.plan_id)}
                    disabled={loading}
                    className="btn-warning"
                    title="Arrêter le plan"
                  >
                    ⏸ Arrêter
                  </button>
                )}
                <button
                  onClick={() => handleDelete(focusedPlan.plan_id)}
                  disabled={loading || focusedPlan.status === "running"}
                  className="btn-danger"
                  title="Supprimer le plan"
                >
                  🗑 Supprimer
                </button>
              </div>
              <div className="plan-progress-large">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
                <span>{Math.round(progress)}% complété</span>
              </div>
            </header>
            <div className="timeline">
              {focusedPlan.steps.map((step, idx) => (
                <div key={step.id} className={`timeline-item step-${step.status}`}>
                  <div className="timeline-marker" />
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <strong>{step.phase}</strong>
                      <span className={`status-badge status-${step.status}`}>{step.status}</span>
                    </div>
                    <p className="timeline-tool">🔧 {step.tool}</p>
                    <p className="timeline-action">{step.action}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="ai-logs">
              <h5>📝 Logs en temps réel</h5>
              <div className="logs-container">
                {logs.length === 0 ? (
                  <p className="logs-empty">Aucun événement pour l'instant.</p>
                ) : (
                  logs.map((log, idx) => (
                    <div key={idx} className={`log-entry log-${log.level}`}>
                      <span className="log-time">
                        {new Date(log.timestamp * 1000).toLocaleTimeString()}
                      </span>
                      <span className={`log-level level-${log.level}`}>
                        {log.level.toUpperCase()}
                      </span>
                      <p className="log-message">{log.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}