interface ResizableOptions {
  panel: "left" | "right" | "top" | "bottom";
  direction: "horizontal" | "vertical";
  minSize?: number;
  maxSize?: number;
}

export function resizable(node: HTMLElement, options: ResizableOptions) {
  let isDragging = false;
  let startPos: number;
  let startSize: number;
  let rafId: number | null = null;

  const targetPanel = node.previousElementSibling as HTMLElement;

  if (!targetPanel) {
    console.error("Resizable divider must have a previous sibling element.");
    return;
  }

  const isHorizontal = options.direction === "horizontal";
  const minSize = options.minSize ?? 200;
  const maxSize = options.maxSize ?? Infinity;

  function onMouseDown(event: MouseEvent) {
    event.preventDefault();
    isDragging = true;
    startPos = isHorizontal ? event.clientX : event.clientY;
    const style = window.getComputedStyle(targetPanel);
    const currentSize = isHorizontal ? style.width : style.height;
    startSize = parseInt(currentSize, 10);

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp, { once: true });
    document.body.style.cursor = isHorizontal ? "ew-resize" : "ns-resize";
    document.body.style.userSelect = "none";
  }

  function onMouseMove(event: MouseEvent) {
    if (!isDragging) return;

    // Cancel any pending RAF
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
    }

    // Use RAF for smooth, performant resizing
    rafId = requestAnimationFrame(() => {
      const currentPos = isHorizontal ? event.clientX : event.clientY;
      const delta = currentPos - startPos;

      const isPanelDelta = options.panel === "left" || options.panel === "top";
      const sizeDelta = isPanelDelta ? delta : -delta;
      let newSize = startSize + sizeDelta;

      // Apply constraints
      newSize = Math.max(minSize, Math.min(maxSize, newSize));

      // Apply new size - use CSS custom property for better performance
      targetPanel.style.flexBasis = `${newSize}px`;
      targetPanel.style.flexGrow = "0";
      targetPanel.style.flexShrink = "0";

      rafId = null;
    });
  }

  function onMouseUp() {
    isDragging = false;
    document.removeEventListener("mousemove", onMouseMove);
    document.body.style.cursor = "";
    document.body.style.userSelect = "";

    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  node.addEventListener("mousedown", onMouseDown);

  return {
    destroy() {
      node.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);

      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }

      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    },
  };
}
