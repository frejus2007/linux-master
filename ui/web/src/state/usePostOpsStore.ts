import { create } from "zustand";

export interface PersistenceMethod {
  id: string;
  name: string;
  type: "service" | "scheduled_task" | "registry" | "startup" | "backdoor";
  target: string;
  status: "pending" | "installed" | "active" | "detected";
  installedAt?: number;
}

export interface EvidenceItem {
  id: string;
  type: "file" | "screenshot" | "keylog" | "credential" | "network";
  name: string;
  path: string;
  size: number;
  collectedAt: number;
  sessionId?: string;
}

export interface ExfilJob {
  id: string;
  name: string;
  items: string[];
  method: "http" | "dns" | "icmp" | "ftp" | "sftp";
  status: "pending" | "uploading" | "completed" | "failed";
  progress: number;
  startedAt?: number;
  completedAt?: number;
}

export interface PostOpsActivity {
  id: string;
  timestamp: number;
  type: "persistence" | "evidence" | "exfil" | "lateral";
  action: string;
  target: string;
  status: "success" | "failed" | "in_progress";
}

interface PostOpsState {
  persistenceMethods: PersistenceMethod[];
  evidence: EvidenceItem[];
  exfilJobs: ExfilJob[];
  activities: PostOpsActivity[];
  selectedEvidence?: string;
  selectedExfil?: string;
  addPersistence: (method: PersistenceMethod) => void;
  updatePersistence: (id: string, data: Partial<PersistenceMethod>) => void;
  addEvidence: (item: EvidenceItem) => void;
  removeEvidence: (id: string) => void;
  addExfilJob: (job: ExfilJob) => void;
  updateExfilJob: (id: string, data: Partial<ExfilJob>) => void;
  addActivity: (activity: Omit<PostOpsActivity, "id" | "timestamp">) => void;
  selectEvidence: (id?: string) => void;
  selectExfil: (id?: string) => void;
  clearActivities: () => void;
}

const defaultPersistence: PersistenceMethod[] = [
  {
    id: "persist-001",
    name: "Windows Service",
    type: "service",
    target: "SYSTEM",
    status: "pending",
  },
  {
    id: "persist-002",
    name: "Scheduled Task",
    type: "scheduled_task",
    target: "Current User",
    status: "pending",
  },
  {
    id: "persist-003",
    name: "Registry Run Key",
    type: "registry",
    target: "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run",
    status: "pending",
  },
];

export const usePostOpsStore = create<PostOpsState>((set) => ({
  persistenceMethods: defaultPersistence,
  evidence: [],
  exfilJobs: [],
  activities: [],
  selectedEvidence: undefined,
  selectedExfil: undefined,
  addPersistence: (method) =>
    set((state) => ({
      persistenceMethods: [...state.persistenceMethods, method],
      activities: [
        {
          id: `act-${Date.now()}`,
          timestamp: Date.now(),
          type: "persistence",
          action: `Added persistence method: ${method.name}`,
          target: method.target,
          status: "success",
        },
        ...state.activities,
      ],
    })),
  updatePersistence: (id, data) =>
    set((state) => ({
      persistenceMethods: state.persistenceMethods.map((m) =>
        m.id === id ? { ...m, ...data } : m,
      ),
    })),
  addEvidence: (item) =>
    set((state) => ({
      evidence: [item, ...state.evidence],
      activities: [
        {
          id: `act-${Date.now()}`,
          timestamp: Date.now(),
          type: "evidence",
          action: `Collected evidence: ${item.name}`,
          target: item.path,
          status: "success",
        },
        ...state.activities,
      ],
    })),
  removeEvidence: (id) =>
    set((state) => ({
      evidence: state.evidence.filter((e) => e.id !== id),
    })),
  addExfilJob: (job) =>
    set((state) => ({
      exfilJobs: [...state.exfilJobs, job],
      activities: [
        {
          id: `act-${Date.now()}`,
          timestamp: Date.now(),
          type: "exfil",
          action: `Created exfiltration job: ${job.name}`,
          target: job.method,
          status: "in_progress",
        },
        ...state.activities,
      ],
    })),
  updateExfilJob: (id, data) =>
    set((state) => ({
      exfilJobs: state.exfilJobs.map((j) => (j.id === id ? { ...j, ...data } : j)),
    })),
  addActivity: (activity) =>
    set((state) => ({
      activities: [
        {
          ...activity,
          id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          timestamp: Date.now(),
        },
        ...state.activities,
      ].slice(0, 100),
    })),
  selectEvidence: (id) => set({ selectedEvidence: id }),
  selectExfil: (id) => set({ selectedExfil: id }),
  clearActivities: () => set({ activities: [] }),
}));

