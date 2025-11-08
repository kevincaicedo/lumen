<script lang="ts">
  export let value: string | number = "";
</script>

<input class="input" bind:value {...$$restProps} />

<style>
  .input {
    width: 100%;
    background-color: var(--color-input);
    border: 1px solid var(--color-border);
    border-radius: var(--border-radius-md);
    padding: 0.375rem 0.5rem; /* 6px 8px */
    font-size: 0.875rem; /* 14px */
    color: var(--color-foreground);
  }

  .input:focus-visible {
    outline: 2px solid var(--color-ring);
    outline-offset: -1px;
    border-color: var(--color-ring);
  }
</style>
