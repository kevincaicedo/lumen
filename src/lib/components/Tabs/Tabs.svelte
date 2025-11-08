<script lang="ts">
    import { setContext } from "svelte";
    import { writable } from "svelte/store";

    export let value: string | undefined = undefined;
    export let defaultValue: string | undefined = undefined;

    // Internal state
    const activeTab = writable(value ?? defaultValue ?? "");

    // Update store when prop changes (controlled mode)
    $: if (value !== undefined) {
        activeTab.set(value);
    }

    // Provide context for child components
    setContext("tabs", {
        activeTab,
        setActiveTab: (newValue: string) => {
            activeTab.set(newValue);
            value = newValue;
        },
    });
</script>

<div class="tabs">
    <slot />
</div>

<style>
    .tabs {
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 100%;
        overflow: hidden;
        gap: 1rem;
    }
</style>
