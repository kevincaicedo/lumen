<script lang="ts">
  export let active = false;
  export let onClick: (event: MouseEvent) => void = () => {};
</script>

<button class="icon-btn" class:active on:click={onClick} {...$$restProps}>
  <slot />
</button>

<style>
  .icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 40px;
    width: 40px;
    border-radius: var(--border-radius-md);
    background-color: transparent;
    color: var(--color-muted-foreground);
    border: none;
    cursor: pointer;
    transition: all 0.2s;
  }

  .icon-btn:hover {
    background-color: var(--color-accent);
    color: var(--color-accent-foreground);
  }

  .icon-btn.active {
    background-color: var(--color-accent);
    color: var(--color-accent-foreground);
  }
</style>
