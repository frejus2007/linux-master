import { MutableRefObject, useEffect } from "react";
import { DesktopWindow } from "../../state/useDesktopStore";

const SNAP_THRESHOLD = 20; // Distance en pixels pour déclencher le snap

export default function useWindowDrag(
  ref: MutableRefObject<HTMLElement | null>,
  win: DesktopWindow,
  updateWindow: (id: string, data: Partial<DesktopWindow>) => void,
  constrain: (
    size: { width: number; height: number },
    position: { x: number; y: number },
    windowSize: { w: number; h: number },
  ) => { x: number; y: number },
  maximizeWindow: (id: string) => void,
  restoreWindow: (id: string) => void,
  snapWindow: (id: string, position: "left" | "right" | "top" | "bottom" | "center") => void,
  getWindowConstraints: (appId: string) => { min: { w: number; h: number }; max: { w: number; h: number } },
) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let lastClickTime = 0;
    let clickCount = 0;

    const header = node.querySelector(".window-header");
    if (!header) return;

    const getSnapPosition = (x: number, y: number): { x: number; y: number; snap?: string } => {
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      const taskbarHeight = 48;
      const margin = 10;

      // Snap à gauche (quand on approche du bord gauche)
      if (x <= SNAP_THRESHOLD && y > taskbarHeight && y < screenHeight - taskbarHeight) {
        return { x: margin, y: taskbarHeight + margin, snap: "left" };
      }
      // Snap à droite (quand on approche du bord droit)
      if (x >= screenWidth - win.size.w - SNAP_THRESHOLD && y > taskbarHeight && y < screenHeight - taskbarHeight) {
        return { x: screenWidth - win.size.w - margin, y: taskbarHeight + margin, snap: "right" };
      }
      // Snap en haut (quand on approche du haut de l'écran)
      if (y <= taskbarHeight + SNAP_THRESHOLD && x > margin && x < screenWidth - margin) {
        return { x: margin, y: taskbarHeight + margin, snap: "top" };
      }
      // Snap en bas (quand on approche du bas de l'écran)
      if (y >= screenHeight - win.size.h - SNAP_THRESHOLD && x > margin && x < screenWidth - margin) {
        return { x: margin, y: screenHeight - win.size.h - margin, snap: "bottom" };
      }

      return { x, y };
    };

    const onMouseDown = (event: MouseEvent) => {
      // Ne pas commencer le drag si on clique sur les boutons de contrôle ou le menu contextuel
      const target = event.target as HTMLElement;
      if (target.closest(".window-actions")) return;
      if (target.closest(".window-context-menu")) return;
      if (target.closest(".resize-handle-edge")) return;

      // Double-clic sur la barre de titre pour maximiser/restaurer (comme Windows)
      const now = Date.now();
      if (now - lastClickTime < 300) {
        clickCount++;
        if (clickCount === 2) {
          clickCount = 0;
          if (win.isMaximized) {
            restoreWindow(win.id);
          } else {
            maximizeWindow(win.id);
          }
          return;
        }
      } else {
        clickCount = 1;
      }
      lastClickTime = now;

      // Si maximisée, restaurer d'abord puis commencer le drag
      if (win.isMaximized) {
        restoreWindow(win.id);
        // Attendre un peu pour que la restauration se fasse
        setTimeout(() => {
          startX = event.clientX - (win.savedPosition?.x || win.position.x);
          startY = event.clientY - (win.savedPosition?.y || win.position.y);
          isDragging = true;
        }, 10);
        return;
      }

      // Ne pas permettre le drag si minimisée
      if (win.isMinimized) return;

      isDragging = true;
      startX = event.clientX - win.position.x;
      startY = event.clientY - win.position.y;
      event.preventDefault();
    };

    const onMouseMove = (event: MouseEvent) => {
      if (!isDragging) return;

      const newPos = {
        x: event.clientX - startX,
        y: event.clientY - startY,
      };

      // Aero Snap : détecter si on approche des bords
      const snapResult = getSnapPosition(newPos.x, newPos.y);
      
      // Si on est dans une zone de snap, appliquer le snap automatique
      if (snapResult.snap) {
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        const taskbarHeight = 48;
        const margin = 10;
        const constraints = getWindowConstraints(win.appId);

        switch (snapResult.snap) {
          case "left": {
            const snapWidth = Math.max(constraints.min.w, Math.min((screenWidth - margin * 3) / 2, constraints.max.w));
            const snapHeight = Math.max(constraints.min.h, Math.min(screenHeight - taskbarHeight - margin * 2, constraints.max.h));
            updateWindow(win.id, {
              position: { x: margin, y: taskbarHeight + margin },
              size: { w: snapWidth, h: snapHeight },
            });
            return;
          }
          case "right": {
            const snapWidth = Math.max(constraints.min.w, Math.min((screenWidth - margin * 3) / 2, constraints.max.w));
            const snapHeight = Math.max(constraints.min.h, Math.min(screenHeight - taskbarHeight - margin * 2, constraints.max.h));
            updateWindow(win.id, {
              position: { x: screenWidth - snapWidth - margin, y: taskbarHeight + margin },
              size: { w: snapWidth, h: snapHeight },
            });
            return;
          }
          case "top": {
            const snapWidth = Math.max(constraints.min.w, Math.min(screenWidth - margin * 2, constraints.max.w));
            const snapHeight = Math.max(constraints.min.h, Math.min((screenHeight - taskbarHeight - margin * 3) / 2, constraints.max.h));
            updateWindow(win.id, {
              position: { x: margin, y: taskbarHeight + margin },
              size: { w: snapWidth, h: snapHeight },
            });
            return;
          }
          case "bottom": {
            const snapWidth = Math.max(constraints.min.w, Math.min(screenWidth - margin * 2, constraints.max.w));
            const snapHeight = Math.max(constraints.min.h, Math.min((screenHeight - taskbarHeight - margin * 3) / 2, constraints.max.h));
            updateWindow(win.id, {
              position: { x: margin, y: screenHeight - snapHeight - margin },
              size: { w: snapWidth, h: snapHeight },
            });
            return;
          }
        }
      }

      // Sinon, déplacement normal avec contraintes
      const bounds = constrain(
        {
          width: window.innerWidth,
          height: window.innerHeight,
        },
        newPos,
        win.size,
      );
      updateWindow(win.id, {
        position: bounds,
      });
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    header.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      header.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [ref, win, updateWindow, constrain, maximizeWindow, restoreWindow, snapWindow, getWindowConstraints]);
}


