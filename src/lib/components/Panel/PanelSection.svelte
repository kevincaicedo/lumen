<script lang="ts">
    export let title: string | undefined = undefined;
    export let spacing: string = "1rem";
</script>

<div class="panel-section" style:margin-bottom={spacing}>
    {#if title}
        <h4 class="section-title">{title}</h4>
    {/if}
    <div class="section-content">
        <slot />
    </div>
</div>

<style>
    .panel-section {
        display: flex;
        flex-direction: column;
    }

    .section-title {
        font-size: 0.8125rem;
        font-weight: 600;
        color: var(--color-muted-foreground);
        margin: 0 0 0.75rem 0;
        text-transform: capitalize;
    }

    .section-content {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
    }
</style>
