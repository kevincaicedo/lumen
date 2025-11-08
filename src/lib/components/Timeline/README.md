# Timeline Components

High-performance timeline components for building video editors and sequence editors.

## Components

### TimelineRuler
Time ruler with tick marks and time labels.

```svelte
<TimelineRuler 
  duration={120} 
  pixelsPerSecond={10} 
  tickInterval={10} 
/>
```

**Props:**
- `duration: number` - Total duration in seconds (default: 120)
- `pixelsPerSecond: number` - Scale factor (default: 10)
- `tickInterval: number` - Seconds between major ticks (default: 10)

### TimelineTrack
Container for timeline items with lock/visibility controls.

```svelte
<TimelineTrack 
  label="Video Track"
  height={80}
  bind:locked
  bind:visible
>
  <!-- Timeline items go here -->
</TimelineTrack>
```

**Props:**
- `label?: string` - Track label (default: "")
- `height?: number` - Track height in pixels (default: 80)
- `locked?: boolean` - Lock track editing (default: false)
- `visible?: boolean` - Track visibility (default: true)

**Features:**
- Lock/unlock button
- Show/hide button
- Disabled state when locked
- Customizable height

### TimelineItem
Resizable, draggable timeline item.

```svelte
<TimelineItem
  bind:start
  bind:duration
  pixelsPerSecond={10}
  color="hsl(220, 80%, 55%)"
  selected={false}
>
  <VideoClip />
</TimelineItem>
```

**Props:**
- `start: number` - Start time in seconds (default: 0)
- `duration: number` - Duration in seconds (default: 10)
- `pixelsPerSecond: number` - Scale factor (default: 10)
- `minDuration?: number` - Minimum duration (default: 1)
- `color?: string` - Item color (default: "var(--color-primary)")
- `selected?: boolean` - Selection state (default: false)
- `disabled?: boolean` - Disable interaction (default: false)

**Features:**
- Drag to reposition
- Resize from left/right edges
- Min duration constraint
- Selection state
- RAF-based smooth dragging

## Usage Example

```svelte
<script>
  import { TimelineRuler, TimelineTrack, TimelineItem } from "$lib/components";
  
  let tracks = [
    {
      id: "video-1",
      label: "Video",
      items: [
        { id: "clip-1", start: 0, duration: 15, type: "video" },
        { id: "clip-2", start: 15, duration: 12, type: "video" }
      ]
    }
  ];
</script>

<div class="timeline">
  <TimelineRuler duration={120} pixelsPerSecond={10} />
  
  {#each tracks as track}
    <TimelineTrack label={track.label}>
      {#each track.items as item}
        <TimelineItem
          bind:start={item.start}
          bind:duration={item.duration}
          pixelsPerSecond={10}
        >
          <!-- Your clip content -->
        </TimelineItem>
      {/each}
    </TimelineTrack>
  {/each}
</div>
```

## Performance

- **RAF-based dragging** - 60fps smooth interaction
- **CSS containment** - Optimized rendering
- **Efficient events** - Proper cleanup, no memory leaks
- **Transform-based positioning** - Minimal reflows

## Best Practices

1. Use consistent `pixelsPerSecond` across all components
2. Bind `start` and `duration` for two-way updates
3. Set appropriate `minDuration` to prevent invalid states
4. Use `disabled` prop on locked tracks
5. Implement selection state for better UX

## Features

✅ Drag and drop repositioning
✅ Edge-based resizing
✅ Time ruler with labels
✅ Lock/unlock tracks
✅ Show/hide tracks
✅ High performance
✅ Theme integrated
✅ Accessible