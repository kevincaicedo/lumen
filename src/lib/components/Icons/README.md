# Icons

Reusable SVG icon components.

## Components

### CloseIcon
X icon for close buttons.

```svelte
<script>
  import { CloseIcon } from "$lib/components";
</script>

<CloseIcon size={20} />
```

### PlusIcon
Plus icon for add actions.

```svelte
<PlusIcon size={20} />
```

### InfoIcon
Information icon with circle.

```svelte
<InfoIcon size={20} />
```

## Props

All icons support:
- `size?: number` - Icon size (default: 20)
- `...$$restProps` - Any additional SVG attributes (class, style, aria-label, etc.)

## Usage

Icons inherit color from `currentColor`:

```svelte
<div style="color: red;">
  <CloseIcon size={24} />
</div>

<CloseIcon class="text-blue-500" />
```

## With IconButton

```svelte
<script>
  import { IconButton, CloseIcon } from "$lib/components";
</script>

<IconButton on:click={handleClose}>
  <CloseIcon />
</IconButton>
```
