<script lang="ts">
    export let duration: number = 120; // Duration in seconds
    export let pixelsPerSecond: number = 10; // Scale: pixels per second
    export let tickInterval: number = 10; // Major tick every N seconds
    export let transparent: boolean = false;

    $: width = duration * pixelsPerSecond;
    $: ticks = generateTicks(duration, tickInterval);

    function generateTicks(dur: number, interval: number) {
        const result = [];
        for (let time = 0; time <= dur; time += interval) {
            result.push({
                time,
                position: time * pixelsPerSecond,
                label: formatTime(time),
            });
        }
        return result;
    }

    function formatTime(seconds: number): string {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
</script>

<div class="timeline-ruler" class:transparent style:width="{width}px">
    {#each ticks as tick (tick.time)}
        <div class="tick" style:left="{tick.position}px">
            <div class="tick-mark"></div>
            <span class="tick-label">{tick.label}</span>
        </div>
    {/each}
</div>

<style>
    .timeline-ruler {
        position: relative;
        height: 32px;
        background-color: var(--color-background);
        border-bottom: 1px solid var(--color-border);
        flex-shrink: 0;
        user-select: none;
    }

    .timeline-ruler.transparent {
        background-color: transparent;
        border-bottom: none;
    }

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
