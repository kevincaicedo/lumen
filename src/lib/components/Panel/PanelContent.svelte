<script lang="ts">
    export let padding: string = "1rem";
</script>

<div class="panel-content" style:padding>
    <slot />
</div>

<style>
    .panel-content {
        flex: 1;
        overflow-y: auto;
        overflow-x: hidden;
    }

    /* Ensure smooth scrolling */
    .panel-content {
        scroll-behavior: smooth;
    }
</style>
