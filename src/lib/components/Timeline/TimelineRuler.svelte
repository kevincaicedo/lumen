<script lang="ts">
    import { useTimeline } from "$lib/contexts/timelineController";

    let { tickInterval = 10 } = $props();
    const timeline = useTimeline();

    // Virtualization Logic: Generate ticks ONLY for the visible window
    let visibleTicks = $derived.by(() => {
        const { start, end } = timeline.visibleTimeRange;

        // Snap start time to the nearest interval
        const firstTickTime = Math.floor(start / tickInterval) * tickInterval;
        const ticks = [];

        for (let t = firstTickTime; t <= end; t += tickInterval) {
            // Safety check for duration
            if (t > timeline.duration) break;

            ticks.push({
                time: t,
                // Absolute position for this specific tick
                left: t * timeline.pixelsPerSecond,
                label: formatTime(t),
            });
        }

        return ticks;
    });

    function formatTime(seconds: number): string {
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return `${m}:${s.toString().padStart(2, "0")}`;
    }
</script>

<div class="timeline-ruler" style:width="{timeline.totalWidth}px">
    {#each visibleTicks as tick (tick.time)}
        <div class="tick" style:transform="translate3d({tick.left}px, 0, 0)">
            <div class="tick-mark"></div>
            <span class="tick-label">{tick.label}</span>
        </div>
    {/each}
</div>

<!-- <div class="timeline-ruler" class:transparent style:width="{width}px">
    {#each ticks as tick (tick.time)}
        <div class="tick" style:left="{tick.position}px">
            <div class="tick-mark"></div>
            <span class="tick-label">{tick.label}</span>
        </div>
    {/each}
</div> -->

<style>
    .timeline-ruler {
        position: relative;
        height: 32px;
        background-color: var(--color-background);
        border-bottom: 1px solid var(--color-border);
        flex-shrink: 0;
        user-select: none;
    }

    /*.timeline-ruler.transparent {
        background-color: transparent;
        border-bottom: none;
    }*/

    .tick {
        position: absolute;
        top: 0;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
    }

    .tick-mark {
        width: 1px;
        height: 8px;
        background-color: var(--color-muted-foreground);
        margin-bottom: 2px;
    }

    .tick-label {
        font-size: 0.6875rem;
        color: var(--color-muted-foreground);
        white-space: nowrap;
        transform: translateX(-50%);
    }
</style>
