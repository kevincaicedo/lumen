/**
 * draggable.ts
 * Svelte Action for Drag and Resize operations.
 */
import type { Action } from "svelte/action";
import { AutoScroller } from "../utils/autoScroll";

export interface DragOptions {
  container: HTMLElement | null;
  enabled?: boolean;
  axis?: "x" | "y" | "both";
  leftClass?: string;
  rightClass?: string;
  minWidth?: number; // For resizing
  onDragStart?: (detail: { x: number; width: number }) => void;
  onDrag?: (detail: { x: number; dx: number; width: number }) => void;
  onDragEnd?: (detail: { x: number; width: number }) => void;
}

interface DragState {
  startX: number;
  startLeft: number;
  startWidth: number;
  mode: "drag" | "resize-l" | "resize-r" | null;
}

export const draggable: Action<HTMLElement, DragOptions> = (node, options) => {
  let { container, minWidth = 20, enabled = true } = options;
  let scroller: AutoScroller | null = null;

  const state: DragState = {
    startX: 0,
    startLeft: 0,
    startWidth: 0,
    mode: null,
  };

  // Helper to initialize scroller dynamically
  const initScroller = () => {
    if (container && !scroller) {
      scroller = new AutoScroller({ container });
    }
  };

  const handleMouseDown = (e: MouseEvent) => {
    if (!enabled) return;
    const target = e.target as HTMLElement;

    // Detect interaction mode based on class names (Resize Handles)
    if (options.leftClass && target.classList.contains(options.leftClass))
      state.mode = "resize-l";
    else if (
      options.rightClass &&
      target.classList.contains(options.rightClass)
    )
      state.mode = "resize-r";
    else state.mode = "drag";

    e.stopPropagation(); // Prevent interference with parent drag/selection

    // Capture initial state
    state.startX = e.clientX;
    const rect = node.getBoundingClientRect();
    // Note: node.offsetLeft is reliable if parent is positioned relative
    state.startLeft = node.offsetLeft;
    state.startWidth = rect.width;

    // Initialize Scrolling
    initScroller();
    scroller?.start();

    // Fire Start Callback
    options.onDragStart?.({ x: state.startLeft, width: state.startWidth });

    // Global Listeners
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    // UX
    document.body.style.userSelect = "none";
    document.body.style.cursor =
      state.mode === "drag" ? "grabbing" : "ew-resize";
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!state.mode) return;

    const currentX = e.clientX;
    const dx = currentX - state.startX;

    // Update Scroller
    scroller?.update(currentX, e.clientY);

    // Calculate visual updates
    let newLeft = state.startLeft;
    let newWidth = state.startWidth;

    if (state.mode === "drag") {
      newLeft += dx;
      // DIRECT DOM MANIPULATION (Bypass Svelte Scheduler)
      node.style.left = `${newLeft}px`;
    } else if (state.mode === "resize-r") {
      newWidth = Math.max(minWidth, state.startWidth + dx);
      node.style.width = `${newWidth}px`;
    } else if (state.mode === "resize-l") {
      const proposedWidth = state.startWidth - dx;
      if (proposedWidth >= minWidth) {
        newWidth = proposedWidth;
        newLeft = state.startLeft + dx;
        node.style.width = `${newWidth}px`;
        node.style.left = `${newLeft}px`;
      }
    }

    // Emit event for optional live-updates (e.g. tooltips)
    options.onDrag?.({ x: newLeft, dx, width: newWidth });
  };

  const handleMouseUp = () => {
    if (!state.mode) return;

    // Cleanup
    scroller?.stop();
    window.removeEventListener("mousemove", handleMouseMove);
    window.removeEventListener("mouseup", handleMouseUp);
    document.body.style.userSelect = "";
    document.body.style.cursor = "";

    // Finalize: Read DOM state one last time and emit
    const finalLeft = parseFloat(node.style.left);
    const finalWidth = parseFloat(node.style.width);

    options.onDragEnd?.({ x: finalLeft, width: finalWidth });
    state.mode = null;
  };

  node.addEventListener("mousedown", handleMouseDown);

  return {
    update(newOptions) {
      container = newOptions.container;
      enabled = newOptions.enabled ?? true;
      minWidth = newOptions.minWidth ?? 20;

      // If container changed dynamically, reset scroller
      if (scroller) {
        scroller.stop();
        scroller = null;
        initScroller();
      }
    },
    destroy() {
      node.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      scroller?.stop();
    },
  };
};
