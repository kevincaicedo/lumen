<script lang="ts">
    export let label: string;
    export let value: string | number = "";
    export let type: string = "text";
    export let disabled: boolean = false;

    const id = `input-${Math.random().toString(36).substring(2, 9)}`;
</script>

<div class="input-field">
    <label class="input-label" for={id}>{label}</label>
    <input
        {id}
        class="input-control"
        {type}
        bind:value
        {disabled}
        {...$$restProps}
    />
</div>

<style>
    .input-field {
        display: flex;
        flex-direction: column;
        gap: 0.375rem;
    }

    .input-label {
        font-size: 0.8125rem;
        color: var(--color-foreground);
        font-weight: 500;
    }

    .input-control {
        padding: 0.5rem 0.75rem;
        background-color: var(--color-secondary);
        border: 1px solid var(--color-border);
        border-radius: var(--border-radius-md);
        color: var(--color-foreground);
        font-size: 0.875rem;
        outline: none;
        transition: all 0.15s;
    }

    .input-control:focus {
        border-color: var(--color-ring);
        background-color: var(--color-background);
    }

    .input-control:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
</style>
