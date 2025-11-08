<script lang="ts">
    export let columns: number = 2;
    export let gap: string = "0.75rem";
</script>

<div class="input-grid" style:grid-template-columns="repeat({columns}, 1fr)" style:gap>
    <slot />
</div>

<style>
    .input-grid {
        display: grid;
        width: 100%;
    }
</style>
