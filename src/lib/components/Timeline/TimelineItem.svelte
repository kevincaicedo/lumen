<script lang="ts">
    import { getContext } from "svelte";
    import { draggable } from "$lib/actions/draggable";

    import { SCROLL_CTX, type ScrollContext } from "./context";

    // Props (Svelte 5)
    let {
        start = $bindable(0),
        selected = $bindable(false),
        disabled = $bindable(false),
        duration = $bindable(10),
        pixelsPerSecond = 10,
        color = "blue",
        minDuration = 1,
        children,
    } = $props();

    let dragging = $state(false);
    // Context Injection (Decoupling)
    const ctx = getContext<ScrollContext>(SCROLL_CTX);
    // Reactive Container Reference
    let scrollContainer = $state<HTMLElement | null>(null);

    // Sync container availability
    $effect(() => {
        if (!ctx) return;
        scrollContainer = ctx.getContainer();
    });

    // We use $derived for the initial render and subsequent props updates
    let left = $derived(start * pixelsPerSecond);
    let width = $derived(duration * pixelsPerSecond);

    // Sync Logic: DOM -> Svelte
    // Only run this on Drag End to save resources
    function handleDragEnd(detail: { x: number; width: number }) {
        start = detail.x / pixelsPerSecond;
        duration = detail.width / pixelsPerSecond;
        dragging = false;
    }

    // Optional: Real-time feedback (e.g., snapping lines)
    function handleDragStart(detail: { x: number; width: number }) {
        dragging = true;
    }
</script>

<div
    class="timeline-item"
    class:selected
    class:disabled
    class:dragging
    role="button"
    tabindex="0"
    aria-label="Timeline Clip"
    style:left="{left}px"
    style:width="{width}px"
    style:background-color={color}
    use:draggable={{
        container: scrollContainer,
        enabled: !disabled,
        leftClass: "timeline-item-left",
        rightClass: "timeline-item-right",
        minWidth: minDuration * pixelsPerSecond,
        onDragStart: handleDragStart,
        onDragEnd: handleDragEnd,
    }}
>
    <div class="resize-handle left" aria-hidden="true"></div>
    <div class="content">
        {@render children()}
    </div>
    <div class="resize-handle right" aria-hidden="true"></div>
</div>

<style>
    .timeline-item {
        position: absolute;
        top: 4px;
        bottom: 4px;
        background-color: var(--item-color);
        border-radius: var(--border-radius-md);
        cursor: grab;
        user-select: none;
        transition: box-shadow 0.15s ease;
        contain: layout style paint;
        overflow: hidden;
    }

    .timeline-item:hover {
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    .timeline-item.selected {
        outline: 2px solid var(--color-ring);
        outline-offset: -2px;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);
    }

    .timeline-item.dragging {
        cursor: grabbing;
        z-index: 100;
    }

    .timeline-item.disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    .content {
        width: 100%;
        height: 100%;
        pointer-events: none;
        overflow: hidden;
    }

    .resize-handle {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 8px;
        cursor: ew-resize;
        z-index: 10;
        transition: background-color 0.15s ease;
    }

    .resize-handle:hover,
    .timeline-item:hover .resize-handle {
        background-color: rgba(255, 255, 255, 0.2);
    }

    .resize-handle.left {
        left: 0;
        border-top-left-radius: var(--border-radius-md);
        border-bottom-left-radius: var(--border-radius-md);
    }

    .resize-handle.right {
        right: 0;
        border-top-right-radius: var(--border-radius-md);
        border-bottom-right-radius: var(--border-radius-md);
    }
</style>
