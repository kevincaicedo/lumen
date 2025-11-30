<script lang="ts">
    import { useTimeline } from "$lib/contexts/timelineController";
    import TimelineItem from "./TimelineItem.svelte";

    // Svelte 5 Props
    let {
        track,
        locked = $bindable(false),
        visible = $bindable(true),
        height = 80,
    } = $props();

    const timeline = useTimeline();

    // Filter items based on intersection with the visible viewport window.
    // This reduces DOM nodes from N (thousands) to K (visible ~20).
    let visibleItems = $derived.by(() => {
        const { start, end } = timeline.visibleTimeRange;

        return track.items.filter((item: any) => {
            const itemEnd = item.start + item.duration;
            // Intersection Logic:
            // Item starts before window ends AND Item ends after window starts
            return item.start < end && itemEnd > start;
        });
    });
</script>

<div
    class="track-lane"
    style:height="{height}px"
    class:locked
    class:hidden={!visible}
    style:width="{timeline.totalWidth}px"
>
    {#each visibleItems as item (item.id)}
        <TimelineItem
            bind:start={item.start}
            bind:duration={item.duration}
            pixelsPerSecond={timeline.pixelsPerSecond}
            color={item.color}
            disabled={locked}
        >
            <span class="clip-label">{item.type}</span>
        </TimelineItem>
    {/each}
</div>

<style>
    .track-lane {
        flex: 1;
        position: relative;
        background-color: hsl(from var(--color-background) h s calc(l - 2%));
        overflow: visible;
    }

    .track-lane.locked {
        pointer-events: none;
        opacity: 0.6;
    }

    .track-lane.hidden {
        opacity: 0.3;
    }
</style>
