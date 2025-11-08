<script lang="ts">
    export let value: string = "#000000";
    export let opacity: number = 100;
    export let showOpacity: boolean = true;
    export let disabled: boolean = false;
</script>

<div class="color-picker">
    <input
        type="color"
        class="color-input"
        bind:value
        {disabled}
        {...$$restProps}
    />
    {#if showOpacity}
        <span class="opacity-value">{opacity}%</span>
    {/if}
</div>

<style>
    .color-picker {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }

    .color-input {
        width: 40px;
        height: 40px;
        border: 1px solid var(--color-border);
        border-radius: var(--border-radius-md);
        cursor: pointer;
        background: transparent;
        padding: 0;
    }

    .color-input:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    .color-input::-webkit-color-swatch-wrapper {
        padding: 4px;
    }

    .color-input::-webkit-color-swatch {
        border: none;
        border-radius: 4px;
    }

    .color-input::-moz-color-swatch {
        border: none;
        border-radius: 4px;
    }

    .opacity-value {
        font-size: 0.8125rem;
        color: var(--color-muted-foreground);
        min-width: 45px;
    }
</style>
