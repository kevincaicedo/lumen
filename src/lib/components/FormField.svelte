<div class="form-field">
  {#if $$slots.label}
    <label class="form-label">
      <slot name="label" />
    </label>
  {/if}

  <div class="form-controls">
    <slot />
  </div>
</div>

<style>
  .form-field {
    display: flex;
    align-items: center;
    font-size: 0.875rem; /* 14px */
  }

  .form-label {
    width: 6rem; /* 96px */
    color: var(--color-muted-foreground);
    flex-shrink: 0;
  }

  .form-controls {
    flex: 1;
    display: grid;
    /* This grid logic is from the prototype */
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.5rem; /* 8px */
  }

  /* 
    If there is only one child, don't use grid.
    This allows the "Scale" and "Rotation" fields to work.
  */
  .form-controls:has(:first-child:last-child) {
    display: block;
  }
</style>
