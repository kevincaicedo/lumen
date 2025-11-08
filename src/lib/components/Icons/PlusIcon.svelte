<script lang="ts">
    export let size: number = 20;
</script>

<svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...$$restProps}
>
    <path
        d="M10 5V15M5 10H15"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
    />
</svg>
