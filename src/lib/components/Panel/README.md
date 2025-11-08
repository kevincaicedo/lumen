# Panel Components

Reusable panel components for dialogs, property inspectors, and settings panels.

## Components

### Panel
Main container with shadow and rounded corners.

```svelte
<Panel maxWidth="380px">
  <PanelHeader>Title</PanelHeader>
  <PanelContent>Content</PanelContent>
</Panel>
```

**Props:**
- `width?: string` - Custom width
- `maxWidth?: string` - Maximum width (default: "400px")

### PanelHeader
Header with title and optional close button.

```svelte
<PanelHeader onClose={() => show = false}>
  Panel Title
</PanelHeader>
```

**Props:**
- `onClose?: () => void` - Shows close button if provided

### PanelContent
Scrollable content area.

```svelte
<PanelContent padding="1.5rem">
  <p>Content here</p>
</PanelContent>
```

**Props:**
- `padding?: string` - Custom padding (default: "1rem")

### PanelActions
Footer for action buttons.

```svelte
<PanelActions>
  <ActionButton variant="destructive">Remove</ActionButton>
</PanelActions>
```

**Props:**
- `padding?: string` - Custom padding (default: "1rem")

### PanelSection
Content grouping with optional title.

```svelte
<PanelSection title="Settings">
  <ControlRow label="Brightness">
    <Slider bind:value={brightness} />
  </ControlRow>
</PanelSection>
```

**Props:**
- `title?: string` - Section title
- `spacing?: string` - Bottom margin (default: "1rem")

## Complete Example

```svelte
<script>
  import { 
    Panel, PanelHeader, PanelContent, PanelSection, PanelActions,
    ControlRow, Slider, ActionButton, CloseIcon
  } from "$lib/components";
  
  let exposure = 50;
  let show = true;
</script>

{#if show}
  <Panel maxWidth="380px">
    <PanelHeader onClose={() => show = false}>
      Color Adjustments
    </PanelHeader>
    
    <PanelContent>
      <PanelSection>
        <ControlRow label="Exposure" value="{exposure}%">
          <Slider bind:value={exposure} />
        </ControlRow>
      </PanelSection>
    </PanelContent>
    
    <PanelActions>
      <ActionButton variant="destructive">
        <CloseIcon size={16} />
        <span>Remove effect</span>
      </ActionButton>
    </PanelActions>
  </Panel>
{/if}
```
