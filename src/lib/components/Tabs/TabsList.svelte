<script lang="ts">
    import { getContext } from "svelte";
    import type { Writable } from "svelte/store";

    interface TabsContext {
        activeTab: Writable<string>;
        setActiveTab: (value: string) => void;
    }

    const context = getContext<TabsContext>("tabs");
</script>

<div class="tabs-list" role="tablist">
    <slot />
</div>

<style>
    .tabs-list {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        background-color: var(--color-secondary);
        border-radius: var(--border-radius-lg);
        padding: 0.25rem;
        flex-shrink: 0;
    }
</style>
