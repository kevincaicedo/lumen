<script lang="ts">
    type Variant = "primary" | "secondary" | "ghost" | "destructive";
    export let variant: Variant = "primary";
    export let size: "default" | "sm" | "icon" = "default";

    export let onClick: (event: MouseEvent) => void = () => {};
</script>

<button class="btn {variant} {size}" on:click={onClick} {...$$restProps}>
    <slot />
</button>

<style>
    .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: var(--border-radius-md);
        font-weight: 500;
        transition: background-color 0.2s;
        border: none;
        cursor: pointer;
    }

    /* Variants */
    .primary {
        background-color: var(--color-primary);
        color: var(--color-primary-foreground);
    }

    .primary:hover {
        background-color: var(--color-primary-hover);
        color: var(--color-primary-foreground-hover);
    }

    /* Sizes */
    .default {
        height: 32px;
        padding: 0 1rem;
        font-size: 0.875rem; /* 14px */
    }

    .sm {
        height: 28px;
        padding: 0 0.75rem;
        font-size: 0.875rem;
    }

    .icon {
        height: 32px;
        width: 32px;
    }
</style>
