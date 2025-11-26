import { create } from "zustand";
import type { Plan, PlanLog } from "../api/ai";
import type { NexusEvent } from "./useNexusStore";
import { MOCK_MODE, onPlanUpdate } from "../api/mock";

interface AIPlansState {
  plans: Record<string, Plan>;
  order: string[];
  logs: Record<string, PlanLog[]>;
  selectedPlanId?: string;
  setPlans: (plans: Plan[]) => void;
  upsertPlan: (plan: Plan) => void;
  removePlan: (planId: string) => void;
  selectPlan: (planId?: string) => void;
  appendLog: (planId: string, log: PlanLog) => void;
  handleEvent: (event: NexusEvent) => void;
}

const sortPlans = (plans: Plan[]) =>
  [...plans].sort((a, b) => (b.updated_at ?? 0) - (a.updated_at ?? 0));

export const useAIPlansStore = create<AIPlansState>((set, get) => {
  // En mode mock, écouter les mises à jour de plans
  if (MOCK_MODE && typeof window !== "undefined") {
    setTimeout(() => {
      onPlanUpdate((updatedPlan) => {
        const state = get();
        if (state.plans[updatedPlan.plan_id]) {
          state.upsertPlan(updatedPlan);
        }
      });
    }, 100);
  }
  
  return {
    plans: {},
    order: [],
    logs: {},
    selectedPlanId: undefined,
    setPlans: (plans) =>
    set(() => {
      const sorted = sortPlans(plans);
      const dict: Record<string, Plan> = {};
      const logMap: Record<string, PlanLog[]> = {};
      sorted.forEach((plan) => {
        dict[plan.plan_id] = plan;
        logMap[plan.plan_id] = plan.logs ?? [];
      });
      return {
        plans: dict,
        order: sorted.map((p) => p.plan_id),
        logs: logMap,
        selectedPlanId: sorted[0]?.plan_id,
      };
    }),
  upsertPlan: (plan) =>
    set((state) => {
      const plans = { ...state.plans, [plan.plan_id]: plan };
      const order = [plan.plan_id, ...state.order.filter((id) => id !== plan.plan_id)];
      const logs =
        plan.logs && plan.logs.length
          ? { ...state.logs, [plan.plan_id]: plan.logs }
          : state.logs;
      return {
        plans,
        order,
        logs,
      };
    }),
  removePlan: (planId) =>
    set((state) => {
      const { [planId]: removedPlan, ...plans } = state.plans;
      const { [planId]: removedLogs, ...logs } = state.logs;
      const order = state.order.filter((id) => id !== planId);
      const selectedPlanId = state.selectedPlanId === planId 
        ? (order.length > 0 ? order[0] : undefined)
        : state.selectedPlanId;
      return {
        plans,
        order,
        logs,
        selectedPlanId,
      };
    }),
  selectPlan: (planId) => set(() => ({ selectedPlanId: planId })),
  appendLog: (planId, log) =>
    set((state) => {
      const current = state.logs[planId] ?? [];
      const plan = state.plans[planId];
      return {
        logs: {
          ...state.logs,
          [planId]: [log, ...current].slice(0, 100),
        },
        plans: plan
          ? {
              ...state.plans,
              [planId]: { ...plan, last_log: log },
            }
          : state.plans,
      };
    }),
  handleEvent: (event) => {
    const planId = String(event.payload?.plan_id ?? "");
    if (!planId) return;
    const state = get();
    const plan = state.plans[planId];
    if (!plan) return;
    const updated = { ...plan, updated_at: Date.now() / 1000 };
    switch (event.kind) {
      case "plan-status":
        updated.status = String(event.payload?.status ?? plan.status);
        set((prev) => ({
          plans: { ...prev.plans, [planId]: updated },
          order: [planId, ...prev.order.filter((id) => id !== planId)],
        }));
        break;
      case "plan-step": {
        const stepId = String(event.payload?.step ?? "");
        updated.steps = plan.steps.map((step) =>
          step.id === stepId
            ? { ...step, status: String(event.payload?.status ?? "running") }
            : step,
        );
        set((prev) => ({
          plans: { ...prev.plans, [planId]: updated },
        }));
        break;
      }
      case "plan-complete":
        updated.status = "completed";
        set((prev) => ({
          plans: { ...prev.plans, [planId]: updated },
        }));
        break;
      case "plan-log": {
        const log: PlanLog = {
          timestamp: Number(event.payload?.timestamp ?? Date.now()),
          message: String(event.payload?.message ?? ""),
          level: String(event.payload?.level ?? "info"),
        };
        get().appendLog(planId, log);
        break;
      }
      default:
        break;
    }
  },
  };
});

