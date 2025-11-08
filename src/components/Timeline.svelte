<script lang="ts">
    import {
        TimelineRuler,
        TimelineTrack,
        TimelineItem,
    } from "$lib/components/Timeline";
    import {
        createAutoScroller,
        type AutoScroller,
    } from "$lib/utils/autoScroll";

    export let duration: number = 120; // Total duration in seconds
    export let pixelsPerSecond: number = 10;
    export let tracks: TimelineTrack[] = [];
    export let playheadPosition: number = 0; // Current playhead position in seconds
    export let transparent: boolean = true;

    interface TimelineTrack {
        id: string;
        label: string;
        height?: number;
        locked?: boolean;
        visible?: boolean;
        items: TimelineItemData[];
    }

    interface TimelineItemData {
        id: string;
        start: number;
        duration: number;
        type: "video" | "audio" | "text";
        color?: string;
        data?: any;
    }

    let scrollContainer: HTMLElement;
    let tracksContainer: HTMLElement;
    let timelineContainer: HTMLElement;
    let selectedItemId: string | null = null;
    let isDraggingPlayhead = false;
    let scrollLeft: number = 0;
    let playheadAutoScroller: AutoScroller | null = null;
    let playheadDragStartScrollLeft = 0;
    let playheadRafId: number | null = null;
    let currentPlayheadMouseX = 0;

    // Auto-extend duration based on clips
    $: maxEndTime = tracks.reduce((max, track) => {
        const trackMax = track.items.reduce(
            (tMax, item) => Math.max(tMax, item.start + item.duration),
            0,
        );
        return Math.max(max, trackMax);
    }, 0);

    $: effectiveDuration = Math.max(duration, maxEndTime + 10); // Add 10s buffer

    function handleItemSelect(itemId: string) {
        selectedItemId = itemId;
    }

    function getItemColor(type: string): string {
        switch (type) {
            case "video":
                return "hsl(220, 80%, 55%)";
            case "audio":
                return "hsl(150, 60%, 50%)";
            case "text":
                return "hsl(280, 70%, 60%)";
            default:
                return "var(--color-primary)";
        }
    }

    // Sync scrolling between ruler and tracks
    function handleRulerScroll(e: Event) {
        const target = e.target as HTMLElement;
        scrollLeft = target.scrollLeft;
        if (tracksContainer) {
            tracksContainer.scrollLeft = target.scrollLeft;
        }
    }

    function handleTracksScroll(e: Event) {
        const target = e.target as HTMLElement;
        scrollLeft = target.scrollLeft;
        if (scrollContainer) {
            scrollContainer.scrollLeft = target.scrollLeft;
        }
    }

    // Playhead dragging
    function handlePlayheadMouseDown(e: MouseEvent) {
        e.preventDefault();
        e.stopPropagation();
        isDraggingPlayhead = true;
        playheadDragStartScrollLeft = scrollLeft;
        currentPlayheadMouseX = e.clientX;

        // Initialize auto-scroller for playhead
        if (scrollContainer) {
            playheadAutoScroller = createAutoScroller({
                container: scrollContainer,
                edgeThreshold: 50,
                maxScrollSpeed: 15,
                onScroll: (newScrollLeft) => {
                    scrollLeft = newScrollLeft;
                    // Sync tracks container
                    if (tracksContainer) {
                        tracksContainer.scrollLeft = newScrollLeft;
                    }
                },
            });
        }

        document.body.style.cursor = "ew-resize";
        window.addEventListener("mousemove", handlePlayheadMouseMove);
        window.addEventListener("mouseup", handlePlayheadMouseUp);

        // Start continuous RAF loop
        playheadRafId = requestAnimationFrame(updatePlayheadLoop);
    }

    function handlePlayheadMouseMove(e: MouseEvent) {
        if (!isDraggingPlayhead) return;

        // Store current mouse position
        currentPlayheadMouseX = e.clientX;

        // Update auto-scroller
        if (playheadAutoScroller) {
            playheadAutoScroller.update(e.clientX);
        }
    }

    function updatePlayheadLoop() {
        if (!isDraggingPlayhead) {
            playheadRafId = null;
            return;
        }

        if (scrollContainer) {
            const rect = scrollContainer.getBoundingClientRect();
            const currentScrollLeft = scrollContainer.scrollLeft;
            const x = currentPlayheadMouseX - rect.left + currentScrollLeft;
            playheadPosition = Math.max(
                0,
                Math.min(x / pixelsPerSecond, effectiveDuration),
            );
        }

        // Continue loop
        playheadRafId = requestAnimationFrame(updatePlayheadLoop);
    }

    function handlePlayheadMouseUp() {
        isDraggingPlayhead = false;

        // Stop auto-scrolling
        if (playheadAutoScroller) {
            playheadAutoScroller.stop();
            playheadAutoScroller = null;
        }

        // Cancel RAF loop
        if (playheadRafId !== null) {
            cancelAnimationFrame(playheadRafId);
            playheadRafId = null;
        }

        document.body.style.cursor = "";
        window.removeEventListener("mousemove", handlePlayheadMouseMove);
        window.removeEventListener("mouseup", handlePlayheadMouseUp);
    }

    function handleTimelineClick(e: MouseEvent) {
        if (isDraggingPlayhead) return;
        const target = e.target as HTMLElement;
        // Only update playhead if clicking on the timeline background, not on items
        if (target.closest(".timeline-item")) return;

        // Update playhead position from click
        // Use scrollContainer (ruler wrapper) for accurate positioning
        if (scrollContainer) {
            const rect = scrollContainer.getBoundingClientRect();
            const x = e.clientX - rect.left + scrollContainer.scrollLeft;
            playheadPosition = Math.max(
                0,
                Math.min(x / pixelsPerSecond, effectiveDuration),
            );
        }
    }
</script>

<div class="timeline" class:transparent bind:this={timelineContainer}>
    <div class="timeline-header">
        <div class="timeline-corner"></div>
        <div
            class="timeline-ruler-wrapper"
            bind:this={scrollContainer}
            on:scroll={handleRulerScroll}
        >
            <div class="ruler-content">
                <TimelineRuler
                    duration={effectiveDuration}
                    {pixelsPerSecond}
                    tickInterval={10}
                />
            </div>
        </div>
    </div>

    <!-- svelte-ignore a11y-click-events-have-key-events -->
    <!-- svelte-ignore a11y-no-static-element-interactions -->
    <div
        class="timeline-body"
        bind:this={tracksContainer}
        on:scroll={handleTracksScroll}
        on:click={handleTimelineClick}
    >
        <div
            class="timeline-tracks-wrapper"
            style:min-width="{effectiveDuration * pixelsPerSecond}px"
        >
            {#each tracks as track (track.id)}
                <TimelineTrack
                    height={track.height || 80}
                    bind:locked={track.locked}
                    bind:visible={track.visible}
                >
                    {#each track.items as item (item.id)}
                        <TimelineItem
                            bind:start={item.start}
                            bind:duration={item.duration}
                            {pixelsPerSecond}
                            color={item.color || getItemColor(item.type)}
                            selected={selectedItemId === item.id}
                            on:mousedown={() => handleItemSelect(item.id)}
                        >
                            <slot name="item" {item}>
                                <div class="default-item-content">
                                    <span class="item-label">{item.type}</span>
                                </div>
                            </slot>
                        </TimelineItem>
                    {/each}
                </TimelineTrack>
            {/each}
        </div>
    </div>

    <!-- Playhead spans across ruler and all tracks -->
    {#if playheadPosition >= 0}
        <div
            class="playhead"
            style:left="calc(60px + {playheadPosition * pixelsPerSecond -
                scrollLeft}px)"
        >
            <div
                class="playhead-handle"
                on:mousedown={handlePlayheadMouseDown}
                role="slider"
                tabindex="0"
                aria-label="Playhead position"
                aria-valuemin="0"
                aria-valuemax={effectiveDuration}
                aria-valuenow={playheadPosition}
            ></div>
            <div class="playhead-line"></div>
        </div>
    {/if}
</div>

<style>
    .timeline {
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 100%;
        background-color: var(--color-background);
        overflow: hidden;
        border: 1px solid var(--color-border);
        border-radius: var(--border-radius-lg);
        position: relative;
    }

    .timeline.transparent {
        background-color: transparent;
        border: none;
    }

    .timeline-header {
        display: flex;
        flex-shrink: 0;
        border-bottom: 1px solid var(--color-border);
        position: relative;
        z-index: 20;
    }

    .timeline.transparent .timeline-header {
        border-bottom-color: transparent;
    }

    .timeline-corner {
        width: 60px;
        height: 32px;
        background-color: var(--color-secondary);
        border-right: 1px solid var(--color-border);
        flex-shrink: 0;
    }

    .timeline.transparent .timeline-corner {
        background-color: transparent;
        border-right-color: transparent;
    }

    .timeline-ruler-wrapper {
        flex: 1;
        overflow-x: auto;
        overflow-y: hidden;
        position: relative;
    }

    /* Hide scrollbar for ruler wrapper */
    .timeline-ruler-wrapper::-webkit-scrollbar {
        height: 0;
        display: none;
    }

    .timeline-ruler-wrapper {
        scrollbar-width: none;
    }

    .ruler-content {
        position: relative;
    }

    .timeline-body {
        flex: 1;
        overflow: auto;
        position: relative;
    }

    .timeline-tracks-wrapper {
        min-width: fit-content;
        position: relative;
    }

    .default-item-content {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        padding: 0.5rem;
    }

    .item-label {
        font-size: 0.75rem;
        font-weight: 600;
        color: white;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        text-transform: uppercase;
    }

    .playhead {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 2px;
        z-index: 100;
        pointer-events: none;
    }

    .playhead-handle {
        position: absolute;
        top: 6px;
        left: 50%;
        transform: translateX(-50%);
        width: 14px;
        height: 14px;
        background-color: var(--color-foreground);
        border: 2px solid var(--color-background);
        border-radius: 50% 50% 50% 0;
        transform-origin: center;
        transform: translateX(-50%) rotate(45deg);
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
        cursor: ew-resize;
        pointer-events: auto;
        z-index: 102;
        transition: transform 0.1s ease;
    }

    .playhead-line {
        position: absolute;
        top: 0;
        left: 0;
        width: 2px;
        height: 100%;
        background-color: var(--color-foreground);
        box-shadow: 0 0 4px rgba(0, 0, 0, 0.3);
        pointer-events: none;
        z-index: 101;
    }

    .playhead-handle:hover {
        transform: translateX(-50%) rotate(45deg) scale(1.15);
    }

    .playhead-handle:active {
        transform: translateX(-50%) rotate(45deg) scale(1.05);
    }
</style>
