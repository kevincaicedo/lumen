<script lang="ts">
    import { CloseIcon } from "../Icons";

    export let onClose: (() => void) | undefined = undefined;
</script>

<header class="panel-header">
    <h3 class="panel-title">
        <slot />
    </h3>
    {#if onClose}
        <button
            class="close-button"
            on:click={onClose}
            aria-label="Close panel"
        >
            <CloseIcon />
        </button>
    {/if}
</header>

<style>
    .panel-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.675rem 0.675rem 0.675rem 0.875rem;
        border-bottom: 1px solid var(--color-border);
    }

    .panel-title {
        font-size: 0.9375rem;
        font-weight: 600;
        margin: 0;
        color: var(--color-foreground);
        line-height: 1.5;
    }

    .close-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        padding: 0;
        border: none;
        background-color: transparent;
        color: var(--color-muted-foreground);
        border-radius: var(--border-radius-md);
        cursor: pointer;
        transition: all 0.15s ease;
        flex-shrink: 0;
    }

    .close-button:hover {
        background-color: var(--color-secondary);
        color: var(--color-foreground);
    }

    .close-button:active {
        transform: scale(0.95);
    }
</style>
