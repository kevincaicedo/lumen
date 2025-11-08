<script lang="ts">
    export let variant: "default" | "destructive" | "add" = "default";
    export let fullWidth: boolean = true;
    export let disabled: boolean = false;
</script>

<button
    class="action-button"
    class:full-width={fullWidth}
    class:destructive={variant === "destructive"}
    class:add={variant === "add"}
    {disabled}
    on:click
    {...$$restProps}
>
    <slot />
</button>

<style>
    .action-button {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        padding: 0.625rem 1rem;
        border: none;
        background-color: transparent;
        color: var(--color-muted-foreground);
        font-size: 0.875rem;
        font-weight: 500;
        border-radius: var(--border-radius-md);
        cursor: pointer;
        transition: all 0.15s;
    }

    .full-width {
        width: 100%;
    }

    .action-button:hover {
        background-color: var(--color-secondary);
        color: var(--color-foreground);
    }

    .action-button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    .action-button.destructive {
        color: var(--color-destructive);
    }

    .action-button.destructive:hover {
        background-color: hsl(from var(--color-destructive) h s l / 0.1);
        color: var(--color-destructive);
    }

    .action-button.add {
        border: 1px dashed var(--color-border);
    }

    .action-button.add:hover {
        border-color: var(--color-foreground);
    }
</style>
