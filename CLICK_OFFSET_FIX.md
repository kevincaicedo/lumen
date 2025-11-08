# Click Offset and Jump Fixes

## Problems Fixed

### 1. Playhead Click Offset
**Issue**: Clicking on the timeline at position X placed the playhead at position X+5 seconds (offset)

**Root Cause**: 
- Used `tracksContainer.getBoundingClientRect()` which includes the 60px track controls on the left
- Calculation: `x = e.clientX - rect.left + scrollLeft`
- This didn't account for the 60px offset, causing ~5 second error at 10 pixels/second scale

**Solution**:
Use `scrollContainer` (ruler wrapper) instead of `tracksContainer` for click calculations:

```typescript
// BEFORE (wrong)
const rect = tracksContainer.getBoundingClientRect();
const x = e.clientX - rect.left + tracksContainer.scrollLeft;

// AFTER (correct)
const rect = scrollContainer.getBoundingClientRect();
const x = e.clientX - rect.left + scrollContainer.scrollLeft;
```

**Why this works**:
- `scrollContainer` is the ruler wrapper, which doesn't include track controls
- Its left edge aligns with the timeline content area (0px = 0 seconds)
- No manual offset subtraction needed

### 2. Clip Jumps on Click (Without Movement)
**Issue**: Clicking a clip (mousedown without mousemove) caused the clip to shift position

**Root Cause**:
`currentMouseX` was initialized to `0`, so even without mouse movement:
```typescript
const deltaX = currentMouseX - startX; // 0 - e.clientX = negative value
const newLeft = startLeft + deltaX;   // Clip jumps left
```

**Solution**:
Initialize `currentMouseX` to `startX` when drag begins:

```typescript
function handleMouseDown(e: MouseEvent) {
    isDragging = true;
    startX = e.clientX;
    currentMouseX = e.clientX; // Initialize to current position
    // ...
}
```

**Result**:
- If user clicks without moving: `deltaX = 0`, clip stays in place
- If user moves mouse: `deltaX = actualMovement`, clip follows cursor

## Implementation

### Timeline.svelte (Playhead Click)

```typescript
function handleTimelineClick(e: MouseEvent) {
    if (isDraggingPlayhead) return;
    const target = e.target as HTMLElement;
    if (target.closest(".timeline-item")) return;
    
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
```

### TimelineItem.svelte (Clip Click)

```typescript
function handleMouseDown(e: MouseEvent) {
    if (disabled) return;
    e.stopPropagation();
    
    isDragging = true;
    startX = e.clientX;
    currentMouseX = e.clientX; // Prevent jump
    startLeft = left;
    startScrollLeft = scrollContainer?.scrollLeft || 0;
    
    // ... rest of setup
}
```

Applied to all three drag handlers:
- `handleMouseDown` (clip position drag)
- `handleResizeLeftStart` (left edge resize)
- `handleResizeRightStart` (right edge resize)

## Testing

### Playhead Click
- [x] Click at 10s → playhead at 10s (not 15s)
- [x] Click at 30s → playhead at 30s (not 35s)
- [x] Click near left edge → accurate
- [x] Click near right edge → accurate
- [x] Click after scrolling → still accurate

### Clip Click
- [x] Click clip without moving → stays in place
- [x] Click and drag immediately → follows cursor from start
- [x] Click left resize handle → no jump
- [x] Click right resize handle → no jump
- [x] Multiple rapid clicks → no accumulating offset

## Edge Cases Handled

1. **Scrolled timeline**: Uses `scrollLeft` in calculation to maintain accuracy
2. **Different scales**: Works at any `pixelsPerSecond` value
3. **Boundary clicks**: Clamped to `[0, effectiveDuration]`
4. **Click on items**: Properly ignored, doesn't move playhead
5. **During drag**: Click handler exits early if already dragging

## Performance Impact

**Zero performance impact** - These are initialization fixes:
- One-time calculations on click/mousedown
- No additional RAF loops
- No extra DOM queries
- Pure mathematical corrections

## Files Modified

- `src/components/Timeline.svelte` - Playhead click calculation
- `src/lib/components/Timeline/TimelineItem.svelte` - Clip jump prevention

## Visual Result

**Before**:
- Click at 30s → playhead jumps to 35s ❌
- Click clip → clip shifts position ❌

**After**:
- Click at 30s → playhead at exactly 30s ✅
- Click clip → clip stays perfectly in place ✅

## Related Issues

This completes the drag-scroll-click interaction suite:
1. ✅ Auto-scroll when near edges
2. ✅ Smooth synchronization during scroll
3. ✅ Accurate click positioning
4. ✅ No jump on click

The timeline now behaves exactly like professional video editors (Premiere, Final Cut, DaVinci, CapCut).