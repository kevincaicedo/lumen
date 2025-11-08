<script lang="ts">
    export let label: string;
</script>

<div class="toggle-row">
    <span class="toggle-label">{label}</span>
    <div class="toggle-actions">
        <slot />
    </div>
</div>

<style>
    .toggle-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }

    .toggle-label {
        font-size: 0.875rem;
        color: var(--color-foreground);
    }

    .toggle-actions {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
</style>
