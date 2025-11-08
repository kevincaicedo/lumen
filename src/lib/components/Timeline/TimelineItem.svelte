<script lang="ts">
    import {
        createAutoScroller,
        type AutoScroller,
    } from "$lib/utils/autoScroll";
    import { onMount } from "svelte";

    export let start: number = 0; // Start time in seconds
    export let duration: number = 10; // Duration in seconds
    export let pixelsPerSecond: number = 10;
    export let minDuration: number = 1; // Minimum duration in seconds
    export let color: string = "var(--color-primary)";
    export let selected: boolean = false;
    export let disabled: boolean = false;

    $: left = start * pixelsPerSecond;
    $: width = duration * pixelsPerSecond;

    let isDragging = false;
    let isResizingLeft = false;
    let isResizingRight = false;
    let startX = 0;
    let startLeft = 0;
    let startWidth = 0;
    let rafId: number | null = null;
    let autoScroller: AutoScroller | null = null;
    let scrollContainer: HTMLElement | null = null;
    let startScrollLeft = 0;
    let currentMouseX = 0;

    // Find the scrollable timeline container on mount
    onMount(() => {
        const itemElement = document.querySelector(".timeline-item");
        if (itemElement) {
            // Find the timeline-body container (scrollable parent)
            scrollContainer = itemElement.closest(
                ".timeline-body",
            ) as HTMLElement;
        }
    });

    function handleMouseDown(e: MouseEvent) {
        if (disabled) return;
        e.stopPropagation();

        isDragging = true;
        startX = e.clientX;
        currentMouseX = e.clientX; // Initialize to prevent jump
        startLeft = left;
        startScrollLeft = scrollContainer?.scrollLeft || 0;

        initAutoScroller();

        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);
        document.body.style.userSelect = "none";
        document.body.style.cursor = "grabbing";

        // Start continuous RAF loop
        rafId = requestAnimationFrame(updateLoop);
    }

    function handleResizeLeftStart(e: MouseEvent) {
        if (disabled) return;
        e.stopPropagation();

        isResizingLeft = true;
        startX = e.clientX;
        currentMouseX = e.clientX; // Initialize to prevent jump
        startLeft = left;
        startWidth = width;
        startScrollLeft = scrollContainer?.scrollLeft || 0;

        initAutoScroller();

        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);
        document.body.style.userSelect = "none";
        document.body.style.cursor = "ew-resize";

        // Start continuous RAF loop
        rafId = requestAnimationFrame(updateLoop);
    }

    function handleResizeRightStart(e: MouseEvent) {
        if (disabled) return;
        e.stopPropagation();

        isResizingRight = true;
        startX = e.clientX;
        currentMouseX = e.clientX; // Initialize to prevent jump
        startWidth = width;
        startScrollLeft = scrollContainer?.scrollLeft || 0;

        initAutoScroller();

        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);
        document.body.style.userSelect = "none";
        document.body.style.cursor = "ew-resize";

        // Start continuous RAF loop
        rafId = requestAnimationFrame(updateLoop);
    }

    function initAutoScroller() {
        if (scrollContainer && !autoScroller) {
            autoScroller = createAutoScroller({
                container: scrollContainer,
                edgeThreshold: 50,
                maxScrollSpeed: 15,
            });
        }
    }

    function handleMouseMove(e: MouseEvent) {
        if (!isDragging && !isResizingLeft && !isResizingRight) return;

        // Store current mouse position
        currentMouseX = e.clientX;

        // Update auto-scroller with current mouse position
        if (autoScroller) {
            autoScroller.update(e.clientX);
        }
    }

    function updateLoop() {
        if (!isDragging && !isResizingLeft && !isResizingRight) {
            rafId = null;
            return;
        }

        const deltaX = currentMouseX - startX;
        const currentScrollLeft = scrollContainer?.scrollLeft || 0;
        const scrollDelta = currentScrollLeft - startScrollLeft;

        if (isDragging) {
            // Account for scroll delta to keep position in sync
            const newLeft = startLeft + deltaX + scrollDelta;
            start = Math.max(0, newLeft / pixelsPerSecond);
        } else if (isResizingLeft) {
            // Account for scroll delta when resizing left edge
            const newLeft = startLeft + deltaX + scrollDelta;
            const newWidth = startWidth - deltaX - scrollDelta;
            const newDuration = newWidth / pixelsPerSecond;

            if (newDuration >= minDuration) {
                start = newLeft / pixelsPerSecond;
                duration = newDuration;
            }
        } else if (isResizingRight) {
            // Account for scroll delta to keep right edge under cursor
            const newWidth = startWidth + deltaX + scrollDelta;
            const newDuration = newWidth / pixelsPerSecond;

            if (newDuration >= minDuration) {
                duration = newDuration;
            }
        }

        // Continue loop
        rafId = requestAnimationFrame(updateLoop);
    }

    function handleMouseUp() {
        isDragging = false;
        isResizingLeft = false;
        isResizingRight = false;

        // Stop auto-scrolling
        if (autoScroller) {
            autoScroller.stop();
            autoScroller = null;
        }

        // Cancel RAF loop
        if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }

        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
        document.body.style.userSelect = "";
        document.body.style.cursor = "";
    }
</script>

<div
    class="timeline-item"
    class:selected
    class:disabled
    class:dragging={isDragging}
    style:left="{left}px"
    style:width="{width}px"
    style:--item-color={color}
    role="button"
    tabindex={disabled ? -1 : 0}
    on:mousedown={handleMouseDown}
>
    <div
        class="resize-handle left"
        on:mousedown={handleResizeLeftStart}
        role="button"
        tabindex="-1"
        aria-label="Resize left"
    ></div>

    <div class="item-content">
        <slot />
    </div>

    <div
        class="resize-handle right"
        on:mousedown={handleResizeRightStart}
        role="button"
        tabindex="-1"
        aria-label="Resize right"
    ></div>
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

    .item-content {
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
