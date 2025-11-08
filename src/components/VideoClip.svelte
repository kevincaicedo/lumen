<script lang="ts">
    export let thumbnailUrl: string = "";
    export let label: string = "";
    export let index: number = 0;
</script>

<div class="video-clip">
    {#if thumbnailUrl}
        <img src={thumbnailUrl} alt={label} class="thumbnail" />
    {:else}
        <div class="thumbnail-placeholder">
            <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M4 4H20V20H4V4Z"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                />
                <circle cx="9" cy="9" r="2" fill="currentColor" />
                <path
                    d="M4 16L8 12L12 16L16 12L20 16"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
        </div>
    {/if}

    {#if index > 0}
        <div class="clip-index">{index}</div>
    {/if}

    {#if label}
        <div class="clip-label">{label}</div>
    {/if}
</div>

<style>
    .video-clip {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: rgba(0, 0, 0, 0.2);
        overflow: hidden;
    }

    .thumbnail {
        width: 100%;
        height: 100%;
        object-fit: cover;
        pointer-events: none;
    }

    .thumbnail-placeholder {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        color: rgba(255, 255, 255, 0.5);
    }

    .clip-index {
        position: absolute;
        top: 4px;
        left: 4px;
        background-color: rgba(0, 0, 0, 0.7);
        color: white;
        font-size: 0.75rem;
        font-weight: 600;
        padding: 0.25rem 0.5rem;
        border-radius: var(--border-radius-md);
        line-height: 1;
    }

    .clip-label {
        position: absolute;
        bottom: 4px;
        left: 4px;
        right: 4px;
        background-color: rgba(0, 0, 0, 0.7);
        color: white;
        font-size: 0.625rem;
        font-weight: 500;
        padding: 0.25rem 0.5rem;
        border-radius: var(--border-radius-sm);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
</style>
