<script lang="ts">
    export let width: string | undefined = undefined;
    export let maxWidth: string = "400px";
</script>

<div class="panel" style:width style:max-width={maxWidth}>
    <slot />
</div>

<style>
    .panel {
        background-color: var(--color-background);
        border-radius: var(--border-radius-xl);
        box-shadow:
            0 4px 6px -1px rgb(0 0 0 / 0.1),
            0 2px 4px -2px rgb(0 0 0 / 0.1);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        min-width: 280px;
    }
</style>
