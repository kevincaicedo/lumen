<script lang="ts">
    export let value: number = 0;
    export let min: number = 0;
    export let max: number = 100;
    export let step: number = 1;
    export let disabled: boolean = false;
</script>

<input
    type="range"
    class="slider"
    bind:value
    {min}
    {max}
    {step}
    {disabled}
    {...$$restProps}
/>

<style>
    .slider {
        flex: 1;
        height: 4px;
        -webkit-appearance: none;
        appearance: none;
        background: var(--color-secondary);
        border-radius: 2px;
        outline: none;
        cursor: pointer;
    }

    .slider:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    .slider::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 16px;
        height: 16px;
        background: var(--color-foreground);
        border-radius: 50%;
        cursor: pointer;
        border: 2px solid var(--color-background);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
        transition: all 0.15s;
    }

    .slider::-webkit-slider-thumb:hover {
        transform: scale(1.1);
    }

    .slider:disabled::-webkit-slider-thumb {
        cursor: not-allowed;
        transform: none;
    }

    .slider::-moz-range-thumb {
        width: 16px;
        height: 16px;
        background: var(--color-foreground);
        border-radius: 50%;
        cursor: pointer;
        border: 2px solid var(--color-background);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
        transition: all 0.15s;
    }

    .slider::-moz-range-thumb:hover {
        transform: scale(1.1);
    }

    .slider:disabled::-moz-range-thumb {
        cursor: not-allowed;
        transform: none;
    }
</style>
