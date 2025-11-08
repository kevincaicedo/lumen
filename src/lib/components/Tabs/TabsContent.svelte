<script lang="ts">
    import { getContext } from "svelte";
    import type { Writable } from "svelte/store";

    export let value: string;
    export let forceMount: boolean = false;

    interface TabsContext {
        activeTab: Writable<string>;
        setActiveTab: (value: string) => void;
    }

    const context = getContext<TabsContext>("tabs");
    const { activeTab } = context;

    $: isActive = $activeTab === value;
    $: shouldRender = forceMount || isActive;
</script>

{#if shouldRender}
    <div
        class="tabs-content"
        class:active={isActive}
        role="tabpanel"
        aria-hidden={!isActive}
        tabindex={0}
    >
        <slot />
    </div>
{/if}

<style>
    .tabs-content {
        flex: 1;
        overflow: auto;
        display: none;
        animation: fadeIn 0.15s ease-in;
    }

    .tabs-content.active {
        display: block;
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
</style>
