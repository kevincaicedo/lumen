<script lang="ts">
  export let checked = false;

  // Generate a unique ID for label/input association
  const id = `switch-${Math.random().toString(36).substring(2, 9)}`;
</script>

<label for={id} class="switch-wrapper">
  <input type="checkbox" role="switch" class="switch-input" {id} bind:checked />
  <span class="switch-slider"></span>
</label>

<style>
  .switch-wrapper {
    position: relative;
    display: inline-flex;
    align-items: center;
    width: 40px; /* From prototype */
    height: 24px; /* From prototype */
    cursor: pointer;
  }

  .switch-input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  .switch-slider {
    position: absolute;
    inset: 0;
    background-color: var(--color-input);
    border-radius: 9999px; /* pill shape */
    transition: background-color 0.2s;
  }

  .switch-slider::before {
    content: "";
    position: absolute;
    left: 4px;
    top: 4px;
    height: 16px; /* 24px - 4px*2 */
    width: 16px; /* 24px - 4px*2 */
    border-radius: 50%;
    background-color: var(--color-muted-foreground); /* Off-state color */
    transition: all 0.2s;
  }

  .switch-input:checked + .switch-slider {
    background-color: var(--color-primary);
  }

  .switch-input:checked + .switch-slider::before {
    transform: translateX(16px); /* 40px - 16px - 4px*2 = 16px */
    background-color: var(--color-primary-foreground); /* On-state color */
  }
</style>
