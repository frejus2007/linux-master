/**
 * Mode mock pour Helix Nexus
 * Permet de tester l'interface sans backend API
 */

// Activer le mode mock si l'API n'est pas disponible
// Changez cette valeur à false pour utiliser l'API réelle avec de VRAIES attaques
// ⚠️ ATTENTION: Mettre à false activera de VRAIES attaques avec de VRAIS outils (nmap, hydra, metasploit, etc.)
// ⚠️ Utilisez UNIQUEMENT dans des environnements de test autorisés
export const MOCK_MODE = false;  // ⚠️ MODE RÉEL ACTIVÉ - Vraies attaques avec vrais outils

// Types pour les mocks
import type { Plan, PlanLog, PlanStep } from "./ai";
import type { LoginResponse, CommandResponse } from "./commands";

// ============================================
// Mock Authentication
// ============================================

export function mockLogin(profileId: string, passcode: string): Promise<LoginResponse> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (passcode === "1337") {
        resolve({
          token: `mock-token-${Date.now()}`,
          profile_id: profileId,
          expires_in: 3600,
        });
      } else {
        reject(new Error("Code invalide"));
      }
    }, 300);
  });
}

export function mockVerifyToken(token: string): Promise<boolean> {
  return Promise.resolve(token.startsWith("mock-token-"));
}

// ============================================
// Mock Commands
// ============================================

export function mockExecuteCommand(command: string): Promise<CommandResponse> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        output: `[mock] ${command}\nmission_id=${Math.floor(Math.random() * 9000) + 1000}`,
        status: "ok",
        mission_id: String(Math.floor(Math.random() * 9000) + 1000),
      });
    }, 200);
  });
}

// ============================================
// Mock AI Plans
// ============================================

let mockPlans: Plan[] = [];
let planUpdateCallbacks: ((plan: Plan) => void)[] = [];

export function onPlanUpdate(callback: (plan: Plan) => void): void {
  planUpdateCallbacks.push(callback);
}

function notifyPlanUpdate(plan: Plan): void {
  planUpdateCallbacks.forEach((cb) => cb(plan));
}

function generateMockPlan(scope: string, objective?: string): Plan {
  const planId = `plan-${Date.now()}`;
  const now = Date.now() / 1000;
  
  const steps: PlanStep[] = [
    {
      id: "recon",
      phase: "Reconnaissance",
      action: `Scanner ${scope} (nmap -sV)`,
      tool: "nmap",
      status: "pending",
    },
    {
      id: "exploit",
      phase: "Exploitation",
      action: "Exploiter service vulnérable",
      tool: "metasploit",
      status: "pending",
    },
    {
      id: "post",
      phase: "Post-Exploitation",
      action: "Collecte preuves + persistance",
      tool: "impacket",
      status: "pending",
    },
  ];

  return {
    plan_id: planId,
    scope,
    objective,
    steps,
    status: "draft",
    created_at: now,
    updated_at: now,
    logs: [],
  };
}

export function mockFetchPlans(): Promise<Plan[]> {
  return Promise.resolve([...mockPlans]);
}

export function mockFetchPlan(planId: string): Promise<Plan> {
  const plan = mockPlans.find((p) => p.plan_id === planId);
  if (plan) {
    return Promise.resolve({ ...plan });
  }
  // Créer un plan par défaut si non trouvé
  const defaultPlan = generateMockPlan("unknown", "Plan introuvable");
  return Promise.resolve(defaultPlan);
}

export function mockFetchPlanLogs(planId: string): Promise<PlanLog[]> {
  const plan = mockPlans.find((p) => p.plan_id === planId);
  return Promise.resolve(plan?.logs || []);
}

export function mockCreatePlan(scope: string, objective?: string): Promise<Plan> {
  const plan = generateMockPlan(scope, objective);
  mockPlans.push(plan);
  notifyPlanUpdate(plan);
  return Promise.resolve(plan);
}

export function mockRunPlan(planId: string): Promise<Plan> {
  return new Promise((resolve) => {
    const plan = mockPlans.find((p) => p.plan_id === planId);
    if (!plan) {
      resolve(generateMockPlan("unknown"));
      return;
    }

    // Simuler l'exécution du plan
    plan.status = "running";
    plan.updated_at = Date.now() / 1000;
    
    const log: PlanLog = {
      timestamp: Date.now() / 1000,
      message: `Démarrage du plan ${planId} sur ${plan.scope}`,
      level: "info",
    };
    plan.logs = [...(plan.logs || []), log];
    plan.last_log = log;
    
    notifyPlanUpdate({ ...plan });

    // Simuler l'exécution des étapes
    let stepIndex = 0;
    const executeSteps = () => {
      if (stepIndex < plan.steps.length) {
        const step = plan.steps[stepIndex];
        step.status = "running";
        plan.updated_at = Date.now() / 1000;
        
        const stepLog: PlanLog = {
          timestamp: Date.now() / 1000,
          message: `[${step.phase}] Lancement de ${step.action} via ${step.tool}`,
          level: "info",
        };
        plan.logs = [...(plan.logs || []), stepLog];
        plan.last_log = stepLog;
        notifyPlanUpdate({ ...plan });

        setTimeout(() => {
          step.status = "done";
          stepIndex++;
          executeSteps();
        }, 1500);
      } else {
        plan.status = "completed";
        plan.updated_at = Date.now() / 1000;
        const completeLog: PlanLog = {
          timestamp: Date.now() / 1000,
          message: `Plan ${planId} terminé`,
          level: "success",
        };
        plan.logs = [...(plan.logs || []), completeLog];
        plan.last_log = completeLog;
        notifyPlanUpdate({ ...plan });
        resolve({ ...plan });
      }
    };

    setTimeout(executeSteps, 500);
  });
}

export function mockDeletePlan(planId: string): Promise<void> {
  mockPlans = mockPlans.filter((p) => p.plan_id !== planId);
  return Promise.resolve();
}

export function mockStopPlan(planId: string): Promise<Plan> {
  const plan = mockPlans.find((p) => p.plan_id === planId);
  if (plan) {
    plan.status = "stopped";
    plan.updated_at = Date.now() / 1000;
    notifyPlanUpdate({ ...plan });
    return Promise.resolve({ ...plan });
  }
  return Promise.resolve(generateMockPlan("unknown"));
}

export function mockDuplicatePlan(planId: string): Promise<Plan> {
  const plan = mockPlans.find((p) => p.plan_id === planId);
  if (plan) {
    const duplicated = generateMockPlan(plan.scope, plan.objective);
    duplicated.steps = plan.steps.map((s) => ({ ...s, status: "pending" }));
    duplicated.objective = plan.objective;
    mockPlans.push(duplicated);
    notifyPlanUpdate(duplicated);
    return Promise.resolve(duplicated);
  }
  return Promise.resolve(generateMockPlan("unknown"));
}
