<script lang="ts">
    import { getContext } from "svelte";
    import type { Writable } from "svelte/store";

    export let value: string;
    export let disabled: boolean = false;

    interface TabsContext {
        activeTab: Writable<string>;
        setActiveTab: (value: string) => void;
    }

    const context = getContext<TabsContext>("tabs");
    const { activeTab, setActiveTab } = context;

    $: isActive = $activeTab === value;

    function handleClick() {
        if (!disabled) {
            setActiveTab(value);
        }
    }

    function handleKeydown(event: KeyboardEvent) {
        if (disabled) return;

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setActiveTab(value);
        }
    }
</script>

<button
    class="tabs-trigger"
    class:active={isActive}
    role="tab"
    aria-selected={isActive}
    aria-disabled={disabled}
    tabindex={isActive ? 0 : -1}
    {disabled}
    on:click={handleClick}
    on:keydown={handleKeydown}
    {...$$restProps}
>
    <slot />
</button>

<style>
    .tabs-trigger {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0.5rem 1.25rem;
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--color-muted-foreground);
        background: transparent;
        border: none;
        border-radius: var(--border-radius-md);
        cursor: pointer;
        transition: all 0.2s ease;
        white-space: nowrap;
        user-select: none;
        min-width: 120px;
    }

    .tabs-trigger:hover:not(:disabled):not(.active) {
        color: var(--color-foreground);
        background-color: hsl(from var(--color-secondary) h s calc(l - 3%));
    }

    .tabs-trigger.active {
        color: var(--color-foreground);
        background-color: var(--color-background);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    .tabs-trigger:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    .tabs-trigger:focus-visible {
        outline: 2px solid var(--color-ring);
        outline-offset: 2px;
    }
</style>
