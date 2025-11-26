import { MutableRefObject, useEffect } from "react";
import { DesktopWindow } from "../../state/useDesktopStore";

export default function useWindowResize(
  ref: MutableRefObject<HTMLElement | null>,
  win: DesktopWindow,
  updateWindow: (id: string, data: Partial<DesktopWindow>) => void,
  constrain: (
    size: { width: number; height: number },
    position: { x: number; y: number },
    windowSize: { w: number; h: number },
  ) => { x: number; y: number },
) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Ne pas permettre le redimensionnement si maximisée ou minimisée
    if (win.isMaximized || win.isMinimized) {
      const handle = node.querySelector(".resize-handle") as HTMLElement;
      if (handle) {
        handle.style.display = "none";
      }
      return;
    }

    // Créer les poignées de redimensionnement sur tous les bords
    const createResizeHandles = () => {
      const existingHandles = node.querySelectorAll(".resize-handle-edge");
      existingHandles.forEach(h => h.remove());
      
      const edges = [
        { class: "resize-handle-top", cursor: "ns-resize", edge: "top" },
        { class: "resize-handle-right", cursor: "ew-resize", edge: "right" },
        { class: "resize-handle-bottom", cursor: "ns-resize", edge: "bottom" },
        { class: "resize-handle-left", cursor: "ew-resize", edge: "left" },
        { class: "resize-handle-top-right", cursor: "nwse-resize", edge: "top-right" },
        { class: "resize-handle-bottom-right", cursor: "nwse-resize", edge: "bottom-right" },
        { class: "resize-handle-bottom-left", cursor: "nesw-resize", edge: "bottom-left" },
        { class: "resize-handle-top-left", cursor: "nesw-resize", edge: "top-left" },
      ];
      
      edges.forEach(({ class: className, cursor, edge }) => {
        const handle = document.createElement("div");
        handle.className = `resize-handle-edge ${className}`;
        handle.style.cursor = cursor;
        handle.setAttribute("data-edge", edge);
        node.appendChild(handle);
      });
    };
    
    createResizeHandles();
    
    const handles = node.querySelectorAll(".resize-handle-edge");
    if (handles.length === 0) return;

    let isResizing = false;
    let startWidth = 0;
    let startHeight = 0;
    let startX = 0;
    let startY = 0;
    let startPosX = 0;
    let startPosY = 0;
    let resizeEdge: string | null = null;

    const onMouseDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const edge = target.getAttribute("data-edge");
      if (!edge) return;
      
      isResizing = true;
      resizeEdge = edge;
      startWidth = win.size.w;
      startHeight = win.size.h;
      startX = event.clientX;
      startY = event.clientY;
      startPosX = win.position.x;
      startPosY = win.position.y;
      event.preventDefault();
      event.stopPropagation();
    };

    const onMouseMove = (event: MouseEvent) => {
      if (!isResizing || !resizeEdge) return;
      
      const deltaX = event.clientX - startX;
      const deltaY = event.clientY - startY;
      
      const minW = win.minSize?.w || 320;
      const minH = win.minSize?.h || 200;
      const maxW = win.maxSize?.w || window.innerWidth;
      const maxH = win.maxSize?.h || window.innerHeight;
      
      let newSize = { w: startWidth, h: startHeight };
      let newPos = { x: startPosX, y: startPosY };
      
      // Gérer chaque bord
      if (resizeEdge.includes("right")) {
        newSize.w = Math.max(minW, Math.min(maxW, startWidth + deltaX));
      }
      if (resizeEdge.includes("left")) {
        const newWidth = Math.max(minW, Math.min(maxW, startWidth - deltaX));
        newPos.x = startPosX + (startWidth - newWidth);
        newSize.w = newWidth;
      }
      if (resizeEdge.includes("bottom")) {
        newSize.h = Math.max(minH, Math.min(maxH, startHeight + deltaY));
      }
      if (resizeEdge.includes("top")) {
        const newHeight = Math.max(minH, Math.min(maxH, startHeight - deltaY));
        newPos.y = startPosY + (startHeight - newHeight);
        newSize.h = newHeight;
      }
      
      const boundedPos = constrain(
        { width: window.innerWidth, height: window.innerHeight },
        newPos,
        newSize,
      );
      updateWindow(win.id, { size: newSize, position: boundedPos });
    };

    const onMouseUp = () => {
      isResizing = false;
      resizeEdge = null;
    };

    handles.forEach(handle => {
    handle.addEventListener("mousedown", onMouseDown);
    });
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      handles.forEach(handle => {
      handle.removeEventListener("mousedown", onMouseDown);
      });
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [ref, win, updateWindow, constrain]);
}


