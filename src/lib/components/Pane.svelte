<script lang="ts">
    import { resizable } from "$lib/actions/resizable";

    export let direction: "horizontal" | "vertical" = "horizontal";
    export let minSize: number = 200;
    export let maxSize: number | undefined = undefined;
    export let defaultSize: number | undefined = undefined;
    export let dividerSize: number = 1;
    export let dividerVariant: "default" | "transparent" = "default";

    const isHorizontal = direction === "horizontal";
</script>

<div
    class="pane"
    class:horizontal={isHorizontal}
    class:vertical={!isHorizontal}
>
    <!-- Primary Pane -->
    <div
        class="pane-panel primary"
        style:flex-basis={defaultSize ? `${defaultSize}px` : undefined}
    >
        <slot name="primary" />
    </div>

    <!-- Divider -->
    <div
        class="pane-divider"
        class:transparent={dividerVariant === "transparent"}
        style:flex-basis="{dividerSize}px"
        use:resizable={{
            direction,
            panel: isHorizontal ? "left" : "top",
            minSize,
            maxSize,
        }}
    ></div>

    <!-- Secondary Pane -->
    <div class="pane-panel secondary">
        <slot name="secondary" />
    </div>

    <!-- Optional Tertiary Pane -->
    {#if $$slots.tertiary}
        <div
            class="pane-divider"
            class:transparent={dividerVariant === "transparent"}
            style:flex-basis="{dividerSize}px"
            use:resizable={{
                direction,
                panel: isHorizontal ? "left" : "top",
                minSize,
                maxSize,
            }}
        ></div>

        <div class="pane-panel tertiary">
            <slot name="tertiary" />
        </div>
    {/if}
</div>

<style>
    .pane {
        display: flex;
        width: 100%;
        height: 100%;
        overflow: hidden;
        position: relative;
        contain: layout style;
    }

    .horizontal {
        flex-direction: row;
    }

    .vertical {
        flex-direction: column;
    }

    .pane-panel {
        position: relative;
        overflow: hidden;
        min-width: 0;
        min-height: 0;
        contain: layout style paint;
    }

    .pane-panel.primary {
        flex: 0 0 384px;
    }

    .pane-panel.secondary {
        flex: 1 1 0;
    }

    .pane-panel.tertiary {
        flex: 0 0 320px;
    }

    .pane-divider {
        background-color: var(--color-border);
        position: relative;
        z-index: 10;
        transition: background-color 0.15s ease;
    }

    .pane-divider.transparent {
        background-color: transparent;
    }

    .pane-divider.transparent:hover {
        background-color: transparent;
    }

    .horizontal .pane-divider {
        cursor: col-resize;
    }

    .vertical .pane-divider {
        cursor: row-resize;
    }

    .pane-divider:hover {
        background-color: var(--color-ring);
    }

    .pane-divider::before {
        content: "";
        position: absolute;
        inset: 0;
    }

    .horizontal .pane-divider::before {
        left: -2px;
        right: -2px;
    }

    .vertical .pane-divider::before {
        top: -2px;
        bottom: -2px;
    }
</style>
