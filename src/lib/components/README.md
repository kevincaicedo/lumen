# Component Library

Reusable UI components for Lumen.

## Atoms

### Button
Primary button component with variants.

```svelte
<Button variant="primary">Click me</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="destructive">Delete</Button>
```

**Props:** `variant`, `size`, `onClick`

### IconButton
Icon-only button.

```svelte
<IconButton on:click={handleClick}>
  <CloseIcon />
</IconButton>
```

**Props:** `active`, `onClick`

### Input
Text input field.

```svelte
<Input bind:value={text} placeholder="Enter text" />
```

**Props:** `value`, `...$$restProps`

### Switch
Toggle switch component.

```svelte
<Switch bind:checked={enabled} />
```

**Props:** `checked`

### Slider
Range slider input.

```svelte
<Slider bind:value={brightness} min={0} max={100} />
```

**Props:** `value`, `min`, `max`, `step`, `disabled`

### ColorPicker
Color input with optional opacity display.

```svelte
<ColorPicker bind:value={color} opacity={75} />
```

**Props:** `value`, `opacity`, `showOpacity`, `disabled`

## Molecules

### InputField
Labeled input field.

```svelte
<InputField label="Name" bind:value={name} type="text" />
```

**Props:** `label`, `value`, `type`, `disabled`

### InputGrid
Grid layout for multiple inputs.

```svelte
<InputGrid columns={2}>
  <InputField label="X" bind:value={x} />
  <InputField label="Y" bind:value={y} />
</InputGrid>
```

**Props:** `columns`, `gap`

### ControlRow
Row with label, control, and value display.

```svelte
<ControlRow label="Brightness" value="{brightness}%">
  <Slider bind:value={brightness} />
</ControlRow>
```

**Props:** `label`, `value`, `labelWidth`

### ToggleRow
Row with label and toggle controls.

```svelte
<ToggleRow label="Enable effect">
  <Switch bind:checked={enabled} />
  <IconButton><InfoIcon /></IconButton>
</ToggleRow>
```

**Props:** `label`

### ActionButton
Button for panel actions with variants.

```svelte
<ActionButton variant="destructive">Delete</ActionButton>
<ActionButton variant="add">Add Item</ActionButton>
```

**Props:** `variant`, `fullWidth`, `disabled`

### FormField
Form field with label and error handling.

```svelte
<FormField label="Email" error={errorMessage}>
  <Input bind:value={email} />
</FormField>
```

**Props:** `label`, `error`

## Layout Components

### Pane
Resizable container for splitting layouts.

```svelte
<Pane direction="horizontal" minSize={200} dividerSize={1} dividerVariant="default">
  <div slot="primary">Left panel</div>
  <div slot="secondary">Right panel</div>
</Pane>
```

**Props:** `direction`, `minSize`, `maxSize`, `defaultSize`, `dividerSize`, `dividerVariant`

**Features:**
- Horizontal/vertical splits
- Resizable with drag handle
- Min/max size constraints
- Customizable divider size and style
- Transparent divider variant (shows on hover)
- High performance (RAF-based)
- Nestable for complex layouts

## Panel Components

See [Panel/README.md](./Panel/README.md) for panel components:
- Panel
- PanelHeader
- PanelContent
- PanelActions
- PanelSection

## Tabs Components

See [Tabs/README.md](./Tabs/README.md) for tab components:
- Tabs
- TabsList
- TabsTrigger
- TabsContent

**Quick Example:**
```svelte
<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">First</TabsTrigger>
    <TabsTrigger value="tab2">Second</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
</Tabs>
```

## Icons

See [Icons/README.md](./Icons/README.md) for icon components:
- CloseIcon
- PlusIcon
- InfoIcon

## Usage

Import components from the library:

```svelte
<script>
  import {
    Button,
    Pane,
    Panel,
    PanelHeader,
    PanelContent,
    ControlRow,
    Slider,
    Switch,
    Tabs,
    TabsList,
    TabsTrigger,
    TabsContent,
    CloseIcon
  } from "$lib/components";
</script>
```

## Theme

All components use CSS custom properties from the theme:
- `--color-foreground`
- `--color-background`
- `--color-primary`
- `--color-secondary`
- `--color-destructive`
- `--color-border`
- `--border-radius-md`
- `--border-radius-xl`

## Timeline Components

See [Timeline/README.md](./Timeline/README.md) for timeline components:
- TimelineRuler
- TimelineTrack
- TimelineItem

**Quick Example:**
```svelte
<TimelineRuler duration={120} pixelsPerSecond={10} />
<TimelineTrack label="Video">
  <TimelineItem start={0} duration={15}>
    <VideoClip />
  </TimelineItem>
</TimelineTrack>
```

## Best Practices

1. Use compound components (ControlRow, ToggleRow) for consistent layouts
2. Wrap panel content in PanelContent for proper scrolling
3. Use ActionButton for panel actions instead of plain buttons
4. Import icons from the Icons module
5. Use InputGrid for multiple related inputs
6. Use Pane for resizable layouts
7. Use Tabs for multi-view interfaces
8. Use Timeline components for video/audio editing interfaces