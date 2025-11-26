import { create } from "zustand";

export type AppId = "terminal" | "recon" | "exploit" | "postops" | "ai" | "settings" | "files" | "editor" | "calculator" | "processes" | "clipboard" | "dashboard" | "wizard" | "quick";

export interface DesktopWindow {
  id: string;
  appId: AppId;
  title: string;
  position: { x: number; y: number };
  size: { w: number; h: number };
  isActive: boolean;
  isMaximized?: boolean;
  isMinimized?: boolean;
  minSize?: { w: number; h: number };
  maxSize?: { w: number; h: number };
  savedSize?: { w: number; h: number };
  savedPosition?: { x: number; y: number };
}

interface DesktopState {
  windows: DesktopWindow[];
  activeId?: string;
  presets: Record<string, DesktopWindow[]>;
  openApp: (appId: AppId) => void;
  focusWindow: (id: string) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  restoreWindow: (id: string) => void;
  updateWindow: (id: string, data: Partial<DesktopWindow>) => void;
  constrainWithinBounds: (
    size: { width: number; height: number },
    position: { x: number; y: number },
    windowSize: { w: number; h: number },
  ) => { x: number; y: number };
  getWindowConstraints: (appId: AppId) => { min: { w: number; h: number }; max: { w: number; h: number } };
  loadPreset: (presetId: string) => void;
  cascadeWindows: () => void;
  tileWindows: () => void;
  bringToFront: (id: string) => void;
  sendToBack: (id: string) => void;
  snapWindow: (id: string, position: "left" | "right" | "top" | "bottom" | "center") => void;
}

// Apps permanentes qui doivent toujours être ouvertes
const permanentAppIds: AppId[] = ["terminal", "recon", "exploit", "ai"];

const generateId = (appId: AppId) =>
  `${appId}-${Math.random().toString(36).slice(2, 7)}`;

// Contraintes de taille par application
const getWindowConstraints = (appId: AppId): { min: { w: number; h: number }; max: { w: number; h: number } } => {
  const constraints: Record<AppId, { min: { w: number; h: number }; max: { w: number; h: number } }> = {
    terminal: { min: { w: 300, h: 150 }, max: { w: 1920, h: 1080 } },
    recon: { min: { w: 600, h: 400 }, max: { w: 1600, h: 1000 } },
    exploit: { min: { w: 600, h: 400 }, max: { w: 1600, h: 1000 } },
    postops: { min: { w: 600, h: 400 }, max: { w: 1600, h: 1000 } },
    ai: { min: { w: 600, h: 400 }, max: { w: 1600, h: 1000 } },
    files: { min: { w: 500, h: 300 }, max: { w: 1400, h: 900 } },
    editor: { min: { w: 500, h: 300 }, max: { w: 1400, h: 900 } },
    calculator: { min: { w: 300, h: 400 }, max: { w: 400, h: 600 } },
    processes: { min: { w: 700, h: 400 }, max: { w: 1600, h: 1000 } },
    clipboard: { min: { w: 500, h: 300 }, max: { w: 800, h: 600 } },
    settings: { min: { w: 500, h: 400 }, max: { w: 1200, h: 800 } },
    dashboard: { min: { w: 1000, h: 700 }, max: { w: 1920, h: 1080 } },
    wizard: { min: { w: 800, h: 600 }, max: { w: 1600, h: 1000 } },
    quick: { min: { w: 800, h: 600 }, max: { w: 1600, h: 1000 } },
  };
  return constraints[appId] || { min: { w: 400, h: 300 }, max: { w: 1200, h: 800 } };
};

// Titres par défaut des fenêtres
const getWindowTitle = (appId: AppId): string => {
  const titles: Record<AppId, string> = {
    terminal: "Terminal Rouge",
    recon: "Recon Orbit",
    exploit: "Exploit Lab",
    postops: "Post-Ops Window",
    ai: "AI Planner",
    settings: "Paramètres",
    files: "Gestionnaire de fichiers",
    editor: "Éditeur de texte",
    calculator: "Calculatrice",
    processes: "Gestionnaire de processus",
    clipboard: "Presse-papiers",
    dashboard: "🎯 Dashboard - Machine d'Attaque",
    wizard: "🎯 Assistant d'Attaque",
    quick: "⚡ Attaques Rapides",
  };
  return titles[appId] || appId;
};

const defaultWindows: DesktopWindow[] = [
  {
    id: "win-terminal",
    appId: "terminal",
    title: "Terminal Rouge",
    position: { x: 120, y: 80 }, // Ajusté pour respecter taskbarHeight (48px) + marge
    size: { w: 460, h: 280 },
    isActive: true,
  },
  {
    id: "win-recon",
    appId: "recon",
    title: "Recon Orbit",
    position: { x: 620, y: 60 }, // Ajusté pour respecter taskbarHeight (48px) + marge
    size: { w: 520, h: 360 },
    isActive: false,
  },
  {
    id: "win-exploit",
    appId: "exploit",
    title: "Exploit Lab",
    position: { x: 300, y: 220 }, // Ajusté pour respecter taskbarHeight (48px) + marge
    size: { w: 520, h: 360 },
    isActive: false,
  },
  {
    id: "win-ai",
    appId: "ai",
    title: "AI Planner",
    position: { x: 300, y: 340 }, // Ajusté pour respecter taskbarHeight (48px) + marge
    size: { w: 520, h: 320 },
    isActive: false,
  },
];

const presets: Record<string, DesktopWindow[]> = {
  recon: [
    { ...defaultWindows[1], position: { x: 460, y: 100 }, size: { w: 560, h: 380 } },
    { ...defaultWindows[0], position: { x: 40, y: 120 }, size: { w: 400, h: 260 } },
    { ...defaultWindows[2], position: { x: 40, y: 400 }, size: { w: 400, h: 280 } },
  ],
  exploit: [
    {
      id: "win-exploit",
      appId: "exploit",
      title: "Exploit Lab",
      position: { x: 420, y: 140 },
      size: { w: 560, h: 360 },
      isActive: true,
    },
    { ...defaultWindows[0], isActive: false },
    { ...defaultWindows[2], position: { x: 40, y: 420 }, size: { w: 520, h: 280 } },
  ],
};

const STORAGE_KEY = "helix-desktop";

const loadDesktop = (): { windows: DesktopWindow[]; activeId?: string } => {
  if (typeof localStorage === "undefined") {
    return { windows: defaultWindows, activeId: defaultWindows[0].id };
  }
  const raw = localStorage.getItem(STORAGE_KEY);
  let loadedWindows: DesktopWindow[] = defaultWindows;
  let activeId = defaultWindows[0].id;
  
  if (raw) {
  try {
    const parsed = JSON.parse(raw);
      loadedWindows = parsed.windows ?? defaultWindows;
      activeId = parsed.activeId ?? parsed.windows?.at(-1)?.id;
  } catch {
      loadedWindows = defaultWindows;
    }
  }
  
  // Retourner toutes les fenêtres chargées (y compris celles qui ont été fermées)
  return {
    windows: loadedWindows,
    activeId: activeId || loadedWindows[0]?.id,
  };
};

const persistDesktop = (state: DesktopState) => {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ windows: state.windows, activeId: state.activeId }),
  );
};

export const useDesktopStore = create<DesktopState>((set, get) => ({
  ...loadDesktop(),
  presets,
  getWindowConstraints,
  openApp: (appId) =>
    set((state) => {
      const constraints = getWindowConstraints(appId);
      const defaultSize = {
        w: Math.min(800, constraints.max.w),
        h: Math.min(600, constraints.max.h),
      };
      
      const newWindow: DesktopWindow = {
        id: generateId(appId),
        appId,
        title: getWindowTitle(appId),
        position: { x: 100 + state.windows.length * 30, y: 60 }, // Ajusté pour respecter dockWidth (90px) et taskbarHeight (48px)
        size: defaultSize,
        minSize: constraints.min,
        maxSize: constraints.max,
        isActive: true,
        isMaximized: false,
        isMinimized: false,
      };

      const updated = state.windows.map((win) => ({
        ...win,
        isActive: false,
      }));

      const nextState = {
        windows: [...updated, newWindow],
        activeId: newWindow.id,
      };
      persistDesktop(nextState);
      return nextState;
    }),
  focusWindow: (id) =>
    set((state) => {
      const next = {
        windows: state.windows.map((win) => ({
          ...win,
          isActive: win.id === id,
        })),
        activeId: id,
      };
      persistDesktop(next);
      return next;
    }),
  closeWindow: (id) =>
    set((state) => {
      // Permettre la fermeture de toutes les fenêtres
      const filtered = state.windows.filter((win) => win.id !== id);
      const next = {
        windows: filtered,
        activeId: filtered.length > 0 ? filtered.at(-1)?.id : undefined,
      };
      persistDesktop(next);
      return next;
    }),
  minimizeWindow: (id) =>
    set((state) => {
      const windows = state.windows.map((win) =>
        win.id === id ? { ...win, isMinimized: true, isMaximized: false } : win,
      );
      const next = { ...state, windows };
      persistDesktop(next);
      return next;
    }),
  maximizeWindow: (id) =>
    set((state) => {
      const win = state.windows.find((w) => w.id === id);
      if (!win) return state;
      
      // Si déjà maximisée, ne rien faire
      if (win.isMaximized) return state;
      
      const constraints = getWindowConstraints(win.appId);
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      
      // Sauvegarder la taille et position actuelles
      const savedSize = win.size;
      const savedPosition = win.position;
      
      // Calculer la taille maximisée en respectant les contraintes et les marges
      const margin = 20;
      const taskbarHeight = 48;
      const dockWidth = 90;
      const availableWidth = screenWidth - dockWidth; // Largeur disponible après le dock
      const maximizedSize = {
        w: Math.min(availableWidth - margin * 2, constraints.max.w),
        h: Math.min(screenHeight - taskbarHeight - margin * 2, constraints.max.h),
      };
      
      const windows = state.windows.map((w) =>
        w.id === id
          ? {
              ...w,
              isMaximized: true,
              isMinimized: false,
              savedSize: savedSize,
              savedPosition: savedPosition,
              size: maximizedSize,
              position: { x: dockWidth + margin, y: taskbarHeight + margin }, // Positionner après le dock
            }
          : w,
      );
      const next = { ...state, windows };
      persistDesktop(next);
      return next;
    }),
  restoreWindow: (id) =>
    set((state) => {
      const win = state.windows.find((w) => w.id === id);
      if (!win) return state;
      
      // Si pas minimisée ni maximisée, ne rien faire
      if (!win.isMinimized && !win.isMaximized) return state;
      
      const windows = state.windows.map((w) =>
        w.id === id
          ? {
              ...w,
              isMaximized: false,
              isMinimized: false,
              size: w.savedSize || w.size,
              position: w.savedPosition || w.position,
            }
          : w,
      );
      const next = { ...state, windows };
      persistDesktop(next);
      return next;
    }),
  updateWindow: (id, data) =>
    set((state) => {
      const windows = state.windows.map((win) =>
        win.id === id ? { ...win, ...data } : win,
      );
      const next = { ...state, windows };
      persistDesktop(next);
      return next;
    }),
  constrainWithinBounds: (size, position, windowSize) => {
    const taskbarHeight = 48;
    const dockWidth = 90;
    const margin = 10; // Marge minimale pour garder les fenêtres visibles
    const maxX = Math.max(0, size.width - windowSize.w - dockWidth - margin);
    const maxY = Math.max(taskbarHeight, size.height - windowSize.h - margin);
    return {
      x: Math.min(Math.max(dockWidth, position.x), maxX),
      y: Math.min(Math.max(taskbarHeight, position.y), maxY),
    };
  },
  loadPreset: (presetId) =>
    set(() => {
      const presetWindows = presets[presetId];
      if (!presetWindows) return get();
      let hasActive = presetWindows.some((w) => w.isActive);
      const windows = presetWindows.map((win, idx) => ({
        ...win,
        id: generateId(win.appId),
        isActive: win.isActive || (!hasActive && idx === 0),
      }));
      const active = windows.find((w) => w.isActive)?.id ?? windows[0]?.id;
      const next = {
        windows,
        activeId: active,
      };
      persistDesktop(next);
      return next;
    }),
  cascadeWindows: () =>
    set((state) => {
      const visibleWindows = state.windows.filter((w) => !w.isMinimized && !w.isMaximized);
      if (visibleWindows.length === 0) return state;
      
      const offset = 30;
      const dockWidth = 90;
      const startX = dockWidth + 20; // Commencer après le dock
      const startY = 20;
      const taskbarHeight = 48;
      
      const updated = state.windows.map((win) => {
        if (win.isMinimized || win.isMaximized) return win;
        const windowIndex = visibleWindows.findIndex((w) => w.id === win.id);
        if (windowIndex === -1) return win;
        
        return {
          ...win,
          position: {
            x: startX + windowIndex * offset,
            y: startY + taskbarHeight + windowIndex * offset,
          },
        };
      });
      
      persistDesktop({ windows: updated, activeId: state.activeId });
      return { ...state, windows: updated };
    }),
  tileWindows: () =>
    set((state) => {
      const visibleWindows = state.windows.filter((w) => !w.isMinimized && !w.isMaximized);
      if (visibleWindows.length === 0) return state;
      
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      const taskbarHeight = 48;
      const dockWidth = 90;
      const margin = 10;
      const availableWidth = screenWidth - dockWidth; // Largeur disponible après le dock
      const cols = Math.ceil(Math.sqrt(visibleWindows.length));
      const rows = Math.ceil(visibleWindows.length / cols);
      const tileWidth = (availableWidth - margin * (cols + 1)) / cols;
      const tileHeight = (screenHeight - taskbarHeight - margin * (rows + 1)) / rows;
      
      const updated = state.windows.map((win) => {
        if (win.isMinimized || win.isMaximized) return win;
        const windowIndex = visibleWindows.findIndex((w) => w.id === win.id);
        if (windowIndex === -1) return win;
        
        const col = windowIndex % cols;
        const row = Math.floor(windowIndex / cols);
        const constraints = getWindowConstraints(win.appId);
        
        return {
          ...win,
          position: {
            x: dockWidth + margin + col * (tileWidth + margin), // Commencer après le dock
            y: taskbarHeight + margin + row * (tileHeight + margin),
          },
          size: {
            w: Math.max(constraints.min.w, Math.min(tileWidth, constraints.max.w)),
            h: Math.max(constraints.min.h, Math.min(tileHeight, constraints.max.h)),
          },
        };
      });
      
      persistDesktop({ windows: updated, activeId: state.activeId });
      return { ...state, windows: updated };
    }),
  bringToFront: (id) =>
    set((state) => {
      const updated = state.windows.map((win) =>
        win.id === id
          ? { ...win, isActive: true }
          : { ...win, isActive: false }
      );
      persistDesktop({ windows: updated, activeId: id });
      return { ...state, windows: updated, activeId: id };
    }),
  sendToBack: (id) =>
    set((state) => {
      const updated = state.windows.map((win) =>
        win.id === id
          ? { ...win, isActive: false }
          : win
      );
      // Réactiver une autre fenêtre si celle-ci était active
      const wasActive = state.activeId === id;
      const newActiveId = wasActive 
        ? updated.find((w) => w.id !== id && !w.isMinimized)?.id || state.activeId
        : state.activeId;
      if (newActiveId && wasActive) {
        const finalUpdated = updated.map((w) => 
          w.id === newActiveId ? { ...w, isActive: true } : { ...w, isActive: false }
        );
        persistDesktop({ windows: finalUpdated, activeId: newActiveId });
        return { ...state, windows: finalUpdated, activeId: newActiveId };
      }
      persistDesktop({ windows: updated, activeId: newActiveId || state.activeId });
      return { ...state, windows: updated, activeId: newActiveId || state.activeId };
    }),
  snapWindow: (id, position) =>
    set((state) => {
      const win = state.windows.find((w) => w.id === id);
      if (!win || win.isMaximized || win.isMinimized) return state;
      
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      const taskbarHeight = 48;
      const dockWidth = 90;
      const margin = 10;
      const availableWidth = screenWidth - dockWidth; // Largeur disponible après le dock
      const constraints = getWindowConstraints(win.appId);
      
      let newPos = { ...win.position };
      let newSize = { ...win.size };
      
      switch (position) {
        case "left":
          newSize = {
            w: Math.max(constraints.min.w, Math.min((availableWidth - margin * 3) / 2, constraints.max.w)),
            h: Math.max(constraints.min.h, Math.min(screenHeight - taskbarHeight - margin * 2, constraints.max.h)),
          };
          newPos = { x: dockWidth + margin, y: taskbarHeight + margin };
          break;
        case "right":
          newSize = {
            w: Math.max(constraints.min.w, Math.min((availableWidth - margin * 3) / 2, constraints.max.w)),
            h: Math.max(constraints.min.h, Math.min(screenHeight - taskbarHeight - margin * 2, constraints.max.h)),
          };
          newPos = { x: screenWidth - newSize.w - margin, y: taskbarHeight + margin };
          break;
        case "top":
          newSize = {
            w: Math.max(constraints.min.w, Math.min(availableWidth - margin * 2, constraints.max.w)),
            h: Math.max(constraints.min.h, Math.min((screenHeight - taskbarHeight - margin * 3) / 2, constraints.max.h)),
          };
          newPos = { x: dockWidth + margin, y: taskbarHeight + margin };
          break;
        case "bottom":
          newSize = {
            w: Math.max(constraints.min.w, Math.min(availableWidth - margin * 2, constraints.max.w)),
            h: Math.max(constraints.min.h, Math.min((screenHeight - taskbarHeight - margin * 3) / 2, constraints.max.h)),
          };
          newPos = { x: dockWidth + margin, y: screenHeight - newSize.h - margin };
          break;
        case "center":
          newSize = {
            w: Math.max(constraints.min.w, Math.min(availableWidth * 0.7, constraints.max.w)),
            h: Math.max(constraints.min.h, Math.min(screenHeight * 0.7, constraints.max.h)),
          };
          newPos = {
            x: dockWidth + (availableWidth - newSize.w) / 2, // Centrer dans la zone disponible
            y: (screenHeight - newSize.h) / 2,
          };
          break;
      }
      
      const boundedPos = constrainWithinBounds(
        { width: screenWidth, height: screenHeight },
        newPos,
        newSize,
      );
      
      const updated = state.windows.map((w) =>
        w.id === id ? { ...w, position: boundedPos, size: newSize } : w
      );
      
      persistDesktop({ windows: updated, activeId: state.activeId });
      return { ...state, windows: updated };
    }),
}));

