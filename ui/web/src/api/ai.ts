import { API_URL } from "../config";
import { 
  MOCK_MODE, 
  mockFetchPlans, 
  mockFetchPlan, 
  mockFetchPlanLogs, 
  mockCreatePlan, 
  mockRunPlan,
  mockDeletePlan,
  mockStopPlan,
  mockDuplicatePlan
} from "./mock";

export interface PlanStep {
  id: string;
  phase: string;
  action: string;
  tool: string;
  status: string;
}

export interface PlanLog {
  timestamp: number;
  message: string;
  level: string;
}

export interface Plan {
  plan_id: string;
  scope: string;
  objective?: string;
  status: string;
  steps: PlanStep[];
  created_at: number;
  updated_at: number;
  last_log?: PlanLog;
  logs?: PlanLog[];
}

export async function fetchPlans(): Promise<Plan[]> {
  if (MOCK_MODE) {
    return mockFetchPlans();
  }
  
  try {
    const res = await fetch(`${API_URL}/ai/plans`);
    if (!res.ok) throw new Error("Impossible de récupérer les plans");
    return res.json();
  } catch {
    return mockFetchPlans();
  }
}

export async function fetchPlan(planId: string): Promise<Plan> {
  if (MOCK_MODE) {
    return mockFetchPlan(planId);
  }
  
  try {
    const res = await fetch(`${API_URL}/ai/plans/${planId}`);
    if (!res.ok) throw new Error("Plan introuvable");
    return res.json();
  } catch {
    return mockFetchPlan(planId);
  }
}

export async function fetchPlanLogs(planId: string): Promise<PlanLog[]> {
  if (MOCK_MODE) {
    return mockFetchPlanLogs(planId);
  }
  
  try {
    const res = await fetch(`${API_URL}/ai/plans/${planId}/logs`);
    if (!res.ok) throw new Error("Impossible de charger les logs");
    return res.json();
  } catch {
    return mockFetchPlanLogs(planId);
  }
}

export async function createPlan(scope: string, objective?: string): Promise<Plan> {
  if (MOCK_MODE) {
    return mockCreatePlan(scope, objective);
  }
  
  try {
    const res = await fetch(`${API_URL}/ai/plan`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ scope, objective }),
    });
    if (!res.ok) throw new Error("Impossible de créer le plan");
    return res.json();
  } catch {
    return mockCreatePlan(scope, objective);
  }
}

export async function runPlan(planId: string): Promise<Plan> {
  if (MOCK_MODE) {
    return mockRunPlan(planId);
  }
  
  try {
    const res = await fetch(`${API_URL}/ai/plans/${planId}/run`, { method: "POST" });
    if (!res.ok) throw new Error("Impossible de lancer le plan");
    return res.json();
  } catch {
    return mockRunPlan(planId);
  }
}

export async function deletePlan(planId: string): Promise<void> {
  if (MOCK_MODE) {
    return mockDeletePlan(planId);
  }
  
  try {
    const res = await fetch(`${API_URL}/ai/plans/${planId}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Impossible de supprimer le plan");
  } catch {
    return mockDeletePlan(planId);
  }
}

export async function stopPlan(planId: string): Promise<Plan> {
  if (MOCK_MODE) {
    return mockStopPlan(planId);
  }
  
  try {
    const res = await fetch(`${API_URL}/ai/plans/${planId}/stop`, { method: "POST" });
    if (!res.ok) throw new Error("Impossible d'arrêter le plan");
    return res.json();
  } catch {
    return mockStopPlan(planId);
  }
}

export async function duplicatePlan(planId: string): Promise<Plan> {
  if (MOCK_MODE) {
    return mockDuplicatePlan(planId);
  }
  
  try {
    const res = await fetch(`${API_URL}/ai/plans/${planId}/duplicate`, { method: "POST" });
    if (!res.ok) throw new Error("Impossible de dupliquer le plan");
    return res.json();
  } catch {
    return mockDuplicatePlan(planId);
  }
}
