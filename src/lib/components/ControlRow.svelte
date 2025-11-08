<script lang="ts">
    export let label: string;
    export let value: string | number | undefined = undefined;
    export let labelWidth: string = "100px";
</script>

<div class="control-row">
    <span class="control-label" style:min-width={labelWidth}>
        {label}
    </span>
    <div class="control-input">
        <slot />
    </div>
    {#if value !== undefined}
        <span class="control-value">{value}</span>
    {/if}
</div>

<style>
    .control-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }

    .control-label {
        font-size: 0.875rem;
        color: var(--color-foreground);
        flex-shrink: 0;
    }

    .control-input {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        flex: 1;
    }

    .control-value {
        font-size: 0.8125rem;
        color: var(--color-muted-foreground);
        min-width: 45px;
        text-align: right;
        flex-shrink: 0;
    }
</style>
