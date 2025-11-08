# Tabs

Pill/segmented control tab navigation component for switching between different views.

## Components

### Tabs
Root container that manages tab state.

```svelte
<Tabs defaultValue="tab1">
  <TabsList>...</TabsList>
  <TabsContent value="tab1">...</TabsContent>
</Tabs>
```

**Props:**
- `value?: string` - Controlled active tab value
- `defaultValue?: string` - Default active tab (uncontrolled mode)

### TabsList
Container for tab triggers.

```svelte
<TabsList>
  <TabsTrigger value="tab1">Tab 1</TabsTrigger>
  <TabsTrigger value="tab2">Tab 2</TabsTrigger>
</TabsList>
```

### TabsTrigger
Individual tab button.

```svelte
<TabsTrigger value="overview" disabled={false}>
  Overview
</TabsTrigger>
```

**Props:**
- `value: string` - Unique tab identifier (required)
- `disabled?: boolean` - Disable the tab

### TabsContent
Tab panel content.

```svelte
<TabsContent value="overview" forceMount={false}>
  <p>Overview content</p>
</TabsContent>
```

**Props:**
- `value: string` - Tab identifier matching TabsTrigger (required)
- `forceMount?: boolean` - Keep content mounted when inactive

## Usage

### Basic Tabs (Pill Style)

```svelte
<script>
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "$lib/components";
</script>

<Tabs defaultValue="properties">
  <TabsList>
    <TabsTrigger value="properties">Clip Properties</TabsTrigger>
    <TabsTrigger value="chat">AI Chat</TabsTrigger>
  </TabsList>

  <TabsContent value="properties">
    <div style="padding: 1rem;">
      <h2>Clip Properties</h2>
      <p>Edit clip properties here.</p>
    </div>
  </TabsContent>

  <TabsContent value="chat">
    <div style="padding: 1rem;">
      <h2>AI Chat</h2>
      <p>Chat with AI assistant.</p>
    </div>
  </TabsContent>
</Tabs>
```

### Controlled Tabs

```svelte
<script>
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "$lib/components";
  
  let activeTab = "overview";
</script>

<Tabs bind:value={activeTab}>
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="settings">Settings</TabsTrigger>
  </TabsList>

  <TabsContent value="overview">
    <div style="padding: 1rem;">Overview content</div>
  </TabsContent>
  <TabsContent value="settings">
    <div style="padding: 1rem;">Settings content</div>
  </TabsContent>
</Tabs>

<p>Current tab: {activeTab}</p>
```

## Design

The tabs use a **pill/segmented control** design:
- Rounded pill-shaped container
- Active tab has background with subtle shadow
- Inactive tabs are transparent with muted text
- Hover state on inactive tabs
- Compact, modern appearance
- No content padding by default (add your own wrapper)

## Features

- **Controlled/Uncontrolled** - Use `value` prop for controlled, `defaultValue` for uncontrolled
- **Keyboard Navigation** - Enter/Space to activate tabs
- **Accessible** - Proper ARIA attributes and roles
- **Smooth Transitions** - Fade-in animation when switching tabs
- **Force Mount** - Keep inactive content mounted with `forceMount`
- **Pill Style** - Modern segmented control design
