# Right Edge Resize Scroll Compensation Fix

## Problem

When resizing a clip's right edge (extending duration) near the viewport edge with auto-scroll active:
1. Auto-scroll starts correctly
2. Cursor appears to "drift away" from the clip's right edge
3. Clip stops extending even though cursor is still moving
4. Auto-scroll continues but clip is "stuck"

**Example scenario**:
- User grabs right edge of clip at 30s
- Drags toward right edge of viewport at 60s
- Auto-scroll activates at ~58s
- As viewport scrolls right, clip stops growing
- Cursor moves away from clip edge visually
- User confused why clip won't extend further

## Root Cause

The resize calculation didn't account for viewport scroll:

```typescript
// BEFORE (incorrect)
const newWidth = startWidth + deltaX;
```

### Why This Failed

1. **Initial state**: 
   - Clip width: 100px
   - Mouse at screen X: 1000px
   - Viewport scroll: 0px

2. **After scrolling 50px right**:
   - Mouse still at screen X: 1000px
   - deltaX = 1000 - startX = 0 (no mouse movement in screen space)
   - Viewport scroll: 50px
   - Clip's left edge visually shifted left by 50px
   - Right edge should extend 50px to stay under cursor
   - **But calculation gives**: newWidth = 100 + 0 = 100px (unchanged!)

The issue: When viewport scrolls, the clip's anchor point (left edge) maintains its position in **content space** but moves in **screen space**. For the right edge to stay under the cursor, the width must grow by the scroll delta.

## Solution

Account for scroll delta in right edge resize:

```typescript
// AFTER (correct)
const scrollDelta = currentScrollLeft - startScrollLeft;
const newWidth = startWidth + deltaX + scrollDelta;
```

### Why This Works

Using the same scenario:

1. **Initial state**: 
   - Clip width: 100px
   - Mouse at screen X: 1000px
   - startScrollLeft: 0px

2. **After scrolling 50px right**:
   - Mouse still at screen X: 1000px
   - deltaX = 0 (no mouse movement)
   - scrollDelta = 50 - 0 = 50px
   - **New calculation**: newWidth = 100 + 0 + 50 = 150px ✅
   - Right edge stays under cursor!

## Implementation

### Before (Broken)

```typescript
else if (isResizingRight) {
    // No scroll compensation needed for right edge resize
    const newWidth = startWidth + deltaX;
    const newDuration = newWidth / pixelsPerSecond;
    
    if (newDuration >= minDuration) {
        duration = newDuration;
    }
}
```

### After (Fixed)

```typescript
else if (isResizingRight) {
    // Account for scroll delta to keep right edge under cursor
    const scrollDelta = currentScrollLeft - startScrollLeft;
    const newWidth = startWidth + deltaX + scrollDelta;
    const newDuration = newWidth / pixelsPerSecond;
    
    if (newDuration >= minDuration) {
        duration = newDuration;
    }
}
```

## All Resize Scenarios

Now all three operations correctly compensate for scroll:

### 1. Dragging (Moving Position)
```typescript
const newLeft = startLeft + deltaX + scrollDelta;
```
- Left anchor moves with scroll
- Clip follows cursor

### 2. Resize Left Edge (Trimming Start)
```typescript
const newLeft = startLeft + deltaX + scrollDelta;
const newWidth = startWidth - deltaX - scrollDelta;
```
- Left edge follows cursor
- Right edge stays anchored
- Width adjusts accordingly

### 3. Resize Right Edge (Extending Duration)
```typescript
const newWidth = startWidth + deltaX + scrollDelta;
```
- Left edge stays anchored
- Right edge follows cursor
- Width grows with both mouse movement and scroll

## Coordinate Spaces

Understanding the fix requires distinguishing two coordinate spaces:

### Screen Space (Viewport)
- Mouse X position: `e.clientX`
- Fixed to your monitor
- Doesn't change when content scrolls

### Content Space (Timeline)
- Clip positions: `start`, `duration`, `width`
- Scrolls with the timeline
- Changes relative to viewport when scrolling

**The Key**: When viewport scrolls, mouse stays in same screen position but moves in content space. Resize calculations must account for this transform.

## Testing

### Resize Right Edge + Auto-Scroll
- [x] Start resize at 30s
- [x] Drag toward right edge
- [x] Auto-scroll activates
- [x] Clip continues extending smoothly
- [x] Right edge stays "glued" to cursor
- [x] No drift or separation
- [x] Works at any zoom level
- [x] Works with fast/slow scroll speeds

### All Operations Still Work
- [x] Drag clip + auto-scroll → follows cursor
- [x] Resize left + auto-scroll → follows cursor
- [x] Resize right + auto-scroll → follows cursor ✅ FIXED
- [x] Resize right without scroll → works normally
- [x] Multiple rapid resizes → stable

## Performance

**Zero performance impact** - This is a simple addition in existing RAF loop:
- Same number of calculations per frame
- One extra variable read: `scrollDelta`
- No additional DOM queries
- No extra RAF loops

Still runs at smooth 60fps.

## Files Modified

- `src/lib/components/Timeline/TimelineItem.svelte` - Added scroll compensation to right edge resize

## Related Fixes

This completes the scroll compensation trio:
1. ✅ Drag (move position) - Compensates for scroll
2. ✅ Resize left edge - Compensates for scroll
3. ✅ Resize right edge - **NOW** compensates for scroll

All three operations now maintain perfect cursor tracking during auto-scroll.

## Technical Note

The original comment "No scroll compensation needed for right edge resize" was based on a misunderstanding. While the left edge (anchor point) doesn't move in content space during right edge resize, the viewport movement still affects the relationship between screen coordinates (mouse) and content coordinates (clip edge). Thus, scroll compensation is indeed necessary.

**Rule of thumb**: If the cursor needs to stay aligned with a clip feature during scroll, that feature needs scroll compensation in its calculation.

## Result

Resizing clips now feels buttery smooth at viewport edges. The cursor and clip edge stay perfectly synchronized throughout the entire resize operation, even during aggressive auto-scrolling. Professional video editor quality achieved! ✨