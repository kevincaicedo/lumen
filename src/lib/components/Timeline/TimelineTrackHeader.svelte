<script lang="ts">
    import EyeIcon from "../Icons/EyeIcon.svelte";
    import HideEyeIcon from "../Icons/HideEyeIcon.svelte";
    import LockIcon from "../Icons/LockIcon.svelte";
    import UnlockIcon from "../Icons/UnlockIcon.svelte";

    // Svelte 5 Props
    let {
        locked = $bindable(false),
        visible = $bindable(true),
        height = 80,
    } = $props();
</script>

<div class="track-controls" style:height>
    <button
        class="control-btn"
        class:active={locked}
        onclick={() => (locked = !locked)}
        aria-label={locked ? "Unlock track" : "Lock track"}
    >
        {#if locked}
            <LockIcon />
        {:else}
            <UnlockIcon />
        {/if}
    </button>

    <button
        class="control-btn"
        class:active={visible}
        onclick={() => (visible = !visible)}
        aria-label={visible ? "Hide track" : "Show track"}
    >
        {#if visible}
            <EyeIcon />
        {:else}
            <HideEyeIcon />
        {/if}
    </button>
</div>

<style>
    .track-controls {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        padding: 0.5rem;
        background-color: var(--color-secondary);
        border-right: 1px solid var(--color-border);
        flex-shrink: 0;
        width: 60px;
    }

    .control-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        background: transparent;
        border: none;
        border-radius: var(--border-radius-md);
        color: var(--color-muted-foreground);
        cursor: pointer;
        transition: all 0.15s;
    }

    .control-btn:hover {
        background-color: var(--color-background);
        color: var(--color-foreground);
    }

    .control-btn.active {
        color: var(--color-foreground);
        background-color: var(--color-background);
    }
</style>
