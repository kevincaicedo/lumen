<script lang="ts">
    export let locked: boolean = false;
    export let visible: boolean = true;
    export let height: number = 80;
</script>

<div class="timeline-track" style:height="{height}px">
    <div class="track-controls">
        <button
            class="control-btn"
            class:active={locked}
            on:click={() => (locked = !locked)}
            aria-label={locked ? "Unlock track" : "Lock track"}
        >
            {#if locked}
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M4 7V5C4 2.79086 5.79086 1 8 1C10.2091 1 12 2.79086 12 5V7M3 7H13C13.5523 7 14 7.44772 14 8V14C14 14.5523 13.5523 15 13 15H3C2.44772 15 2 14.5523 2 14V8C2 7.44772 2.44772 7 3 7Z"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                    />
                </svg>
            {:else}
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M4 7V5C4 2.79086 5.79086 1 8 1C10.2091 1 12 2.79086 12 5V5.5M3 7H13C13.5523 7 14 7.44772 14 8V14C14 14.5523 13.5523 15 13 15H3C2.44772 15 2 14.5523 2 14V8C2 7.44772 2.44772 7 3 7Z"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                    />
                </svg>
            {/if}
        </button>

        <button
            class="control-btn"
            class:active={visible}
            on:click={() => (visible = !visible)}
            aria-label={visible ? "Hide track" : "Show track"}
        >
            {#if visible}
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M1 8C1 8 3 3 8 3C13 3 15 8 15 8C15 8 13 13 8 13C3 13 1 8 1 8Z"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                    />
                    <circle
                        cx="8"
                        cy="8"
                        r="2"
                        stroke="currentColor"
                        stroke-width="1.5"
                    />
                </svg>
            {:else}
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M1 1L15 15M6 6C5.5 6.5 5 7.2 5 8C5 9.65685 6.34315 11 8 11C8.8 11 9.5 10.5 10 10M3 3C2 4 1 6 1 8C1 8 3 13 8 13C10 13 11.5 12 13 11"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                    />
                </svg>
            {/if}
        </button>
    </div>

    <div class="track-content" class:locked class:hidden={!visible}>
        <slot />
    </div>
</div>

<style>
    .timeline-track {
        display: flex;
        border-bottom: 1px solid var(--color-border);
        position: relative;
        flex-shrink: 0;
    }

    .track-controls {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        padding: 0.5rem;
        background-color: var(--color-secondary);
        border-right: 1px solid var(--color-border);
        flex-shrink: 0;
        width: 60px;
    }

    .control-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        background: transparent;
        border: none;
        border-radius: var(--border-radius-md);
        color: var(--color-muted-foreground);
        cursor: pointer;
        transition: all 0.15s;
    }

    .control-btn:hover {
        background-color: var(--color-background);
        color: var(--color-foreground);
    }

    .control-btn.active {
        color: var(--color-foreground);
        background-color: var(--color-background);
    }

    .track-content {
        flex: 1;
        position: relative;
        background-color: hsl(from var(--color-background) h s calc(l - 2%));
        overflow: visible;
    }

    .track-content.locked {
        pointer-events: none;
        opacity: 0.6;
    }

    .track-content.hidden {
        opacity: 0.3;
    }
</style>
