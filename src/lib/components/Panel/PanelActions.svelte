<script lang="ts">
    export let padding: string = "1rem";
</script>

<footer class="panel-actions" style:padding>
    <slot />
</footer>

<style>
    .panel-actions {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        border-top: 1px solid var(--color-border);
        background-color: var(--color-background);
    }
</style>
