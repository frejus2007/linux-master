import { useEffect } from "react";
import { useDesktopStore } from "../state/useDesktopStore";
import { useNotificationsStore } from "../state/useNotificationsStore";
import { useSessionStore } from "../state/useSessionStore";
import { useOverlayStore } from "../state/useOverlayStore";

export function useKeyboardShortcuts() {
  const openApp = useDesktopStore((state) => state.openApp);
  const focusWindow = useDesktopStore((state) => state.focusWindow);
  const windows = useDesktopStore((state) => state.windows);
  const activeId = useDesktopStore((state) => state.activeId);
  const minimizeWindow = useDesktopStore((state) => state.minimizeWindow);
  const maximizeWindow = useDesktopStore((state) => state.maximizeWindow);
  const restoreWindow = useDesktopStore((state) => state.restoreWindow);
  const closeWindow = useDesktopStore((state) => state.closeWindow);
  const cascadeWindows = useDesktopStore((state) => state.cascadeWindows);
  const tileWindows = useDesktopStore((state) => state.tileWindows);
  const bringToFront = useDesktopStore((state) => state.bringToFront);
  const sendToBack = useDesktopStore((state) => state.sendToBack);
  const snapWindow = useDesktopStore((state) => state.snapWindow);
  const toggleNotifications = useNotificationsStore((state) => state.toggle);
  const logout = useSessionStore((state) => state.logout);
  const toggleCommandPalette = useOverlayStore((state) => state.toggleCommandPalette);
  const toggleGlobalSearch = useOverlayStore((state) => state.toggleGlobalSearch);
  const closeAll = useOverlayStore((state) => state.closeAll);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ne pas intercepter si on est dans un input/textarea
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
        // Permettre Escape même dans les inputs
        if (e.key === "Escape") {
          closeAll();
        }
        return;
      }

      // Ctrl/Cmd + K: Command palette
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        toggleCommandPalette();
        return;
      }

      // Windows/Meta key: Global search (comme Windows)
      // Détection de la touche Windows seule (sans autres modificateurs)
      // Note: Sur Mac, Meta = Cmd, sur Windows/Linux = Windows key
      if (e.key === "Meta" && !e.ctrlKey && !e.altKey && !e.shiftKey) {
        // Utiliser un timeout pour éviter les conflits avec les raccourcis système
        e.preventDefault();
        setTimeout(() => {
          toggleGlobalSearch();
        }, 0);
        return;
      }

      // Ctrl/Cmd + P: Global search
      if ((e.ctrlKey || e.metaKey) && e.key === "p") {
        e.preventDefault();
        toggleGlobalSearch();
        return;
      }

      // Alt + Tab: Cycle through windows
      if (e.altKey && e.key === "Tab") {
        e.preventDefault();
        const visibleWindows = windows.filter((w) => !w.isMinimized);
        if (visibleWindows.length === 0) return;
        
        const currentIndex = activeId 
          ? visibleWindows.findIndex((w) => w.id === activeId)
          : -1;
        const nextIndex = (currentIndex + 1) % visibleWindows.length;
        focusWindow(visibleWindows[nextIndex].id);
        return;
      }

      // Alt + Shift + Tab: Cycle backwards
      if (e.altKey && e.shiftKey && e.key === "Tab") {
        e.preventDefault();
        const visibleWindows = windows.filter((w) => !w.isMinimized);
        if (visibleWindows.length === 0) return;
        
        const currentIndex = activeId 
          ? visibleWindows.findIndex((w) => w.id === activeId)
          : -1;
        const nextIndex = currentIndex <= 0 
          ? visibleWindows.length - 1 
          : currentIndex - 1;
        focusWindow(visibleWindows[nextIndex].id);
        return;
      }

      // Alt + F4: Close active window
      if (e.altKey && e.key === "F4") {
        e.preventDefault();
        if (activeId) {
          closeWindow(activeId);
        }
        return;
      }

      // Alt + F9: Minimize active window
      if (e.altKey && e.key === "F9") {
        e.preventDefault();
        if (activeId) {
          const win = windows.find((w) => w.id === activeId);
          if (win?.isMinimized) {
            restoreWindow(activeId);
          } else {
            minimizeWindow(activeId);
          }
        }
        return;
      }

      // Alt + F10: Maximize/Restore active window
      if (e.altKey && e.key === "F10") {
        e.preventDefault();
        if (activeId) {
          const win = windows.find((w) => w.id === activeId);
          if (win?.isMaximized) {
            restoreWindow(activeId);
          } else {
            maximizeWindow(activeId);
          }
        }
        return;
      }

      // Windows + Flèches: Snap window
      if (e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey) {
        if (activeId) {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            snapWindow(activeId, "left");
            return;
          }
          if (e.key === "ArrowRight") {
            e.preventDefault();
            snapWindow(activeId, "right");
            return;
          }
          if (e.key === "ArrowUp") {
            e.preventDefault();
            snapWindow(activeId, "top");
            return;
          }
          if (e.key === "ArrowDown") {
            e.preventDefault();
            snapWindow(activeId, "bottom");
            return;
          }
        }
      }

      // Ctrl + Alt + C: Cascade windows
      if (e.ctrlKey && e.altKey && e.key === "c") {
        e.preventDefault();
        cascadeWindows();
        return;
      }

      // Ctrl + Alt + T: Tile windows
      if (e.ctrlKey && e.altKey && e.key === "t") {
        e.preventDefault();
        tileWindows();
        return;
      }

      // Ctrl + Alt + F: Bring window to front
      if (e.ctrlKey && e.altKey && e.key === "f") {
        e.preventDefault();
        if (activeId) {
          bringToFront(activeId);
        }
        return;
      }

      // Ctrl + Alt + B: Send window to back
      if (e.ctrlKey && e.altKey && e.key === "b") {
        e.preventDefault();
        if (activeId) {
          sendToBack(activeId);
        }
        return;
      }

      // Ctrl + Alt + M: Center window
      if (e.ctrlKey && e.altKey && e.key === "m") {
        e.preventDefault();
        if (activeId) {
          snapWindow(activeId, "center");
        }
        return;
      }

      // Ctrl/Cmd + 1-9: Open apps
      if ((e.ctrlKey || e.metaKey) && e.key >= "1" && e.key <= "9") {
        e.preventDefault();
        const apps: Array<Parameters<typeof openApp>[0]> = [
          "terminal",
          "recon",
          "exploit",
          "postops",
          "ai",
          "files",
          "editor",
          "calculator",
          "processes",
        ];
        const index = parseInt(e.key) - 1;
        if (apps[index]) {
          openApp(apps[index]);
        }
        return;
      }

      // Ctrl/Cmd + N: Toggle notifications
      if ((e.ctrlKey || e.metaKey) && e.key === "n") {
        e.preventDefault();
        toggleNotifications();
        return;
      }

      // Ctrl/Cmd + L: Lock screen
      if ((e.ctrlKey || e.metaKey) && e.key === "l") {
        e.preventDefault();
        logout();
        return;
      }

      // Escape: Close modals/panels
      if (e.key === "Escape") {
        closeAll();
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    openApp,
    focusWindow,
    windows,
    activeId,
    minimizeWindow,
    maximizeWindow,
    restoreWindow,
    closeWindow,
    cascadeWindows,
    tileWindows,
    bringToFront,
    sendToBack,
    snapWindow,
    toggleNotifications,
    logout,
    toggleCommandPalette,
    toggleGlobalSearch,
    closeAll,
  ]);
}

