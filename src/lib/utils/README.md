# Timeline Utilities

Performance-optimized utilities for timeline interactions in the video editor.

## Auto-Scroll

The `autoScroll.ts` utility provides smooth, edge-triggered scrolling during drag operations. This improves usability by automatically scrolling the timeline when dragging clips or the playhead near viewport edges.

### Features

- **Performance optimized**: Uses `requestAnimationFrame` for smooth 60fps scrolling
- **Configurable thresholds**: Customize edge detection zones and scroll speeds
- **Proximity-based speed**: Scroll speed increases as cursor approaches edge
- **Zero memory leaks**: Proper cleanup and RAF cancellation
- **Reusable**: Works with any scrollable container

### Usage

```typescript
import { createAutoScroller } from "$lib/utils/autoScroll";

// Create auto-scroller instance
const autoScroller = createAutoScroller({
    container: scrollableElement,
    edgeThreshold: 50,        // Activate within 50px of edges
    maxScrollSpeed: 15,       // Max 15px per frame
    onScroll: (scrollLeft) => {
        // Optional callback when scrolling occurs
        console.log("Scrolled to:", scrollLeft);
    }
});

// During drag operations, update mouse position
function handleMouseMove(e: MouseEvent) {
    autoScroller.update(e.clientX);
}

// Stop auto-scrolling when drag ends
function handleMouseUp() {
    autoScroller.stop();
}

// Clean up when component unmounts
function cleanup() {
    autoScroller.destroy();
}
```

### How It Works

1. **Edge Detection**: Monitors mouse position relative to container edges
2. **Proximity Calculation**: Computes how close the cursor is to the threshold
3. **Speed Interpolation**: Scroll speed = proximity × maxScrollSpeed
4. **RAF Loop**: Runs continuously during drag, applies scroll each frame
5. **Bounds Checking**: Prevents scrolling beyond content limits

### Performance Considerations

- Single RAF loop per instance (no duplicate loops)
- Minimal DOM queries (cached container reference)
- No event listeners on scroll (passive updates)
- Efficient cleanup prevents memory leaks
- Used in both clip dragging/resizing and playhead scrubbing

### Integration

Currently integrated in:
- `TimelineItem.svelte` - Auto-scroll when dragging or resizing clips
- `Timeline.svelte` - Auto-scroll when dragging playhead

Both implementations ensure the cursor never leaves the visible timeline area during drag operations, providing a professional video editor UX.