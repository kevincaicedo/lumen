<script lang="ts">
    export let waveformData: number[] = [];
    export let label: string = "";

    // Generate sample waveform once and memoize it
    let cachedWaveform: number[] = [];

    $: displayWaveform =
        waveformData.length > 0
            ? waveformData
            : cachedWaveform.length > 0
              ? cachedWaveform
              : (cachedWaveform = generateSampleWaveform());

    function generateSampleWaveform(): number[] {
        const points = 100;
        const waveform: number[] = [];
        const seed = Math.random(); // Use seed for consistent pattern
        for (let i = 0; i < points; i++) {
            const value =
                Math.sin(i * 0.1 + seed) * 0.5 +
                Math.sin(i * 0.05 + seed) * 0.3;
            waveform.push(Math.abs(value));
        }
        return waveform;
    }

    function generateWaveformPath(data: number[]): string {
        const width = 100;
        const height = 100;
        const step = width / (data.length - 1);

        let path = `M 0 ${height / 2}`;

        data.forEach((value, index) => {
            const x = index * step;
            const y = height / 2 - value * (height / 2);
            path += ` L ${x} ${y}`;
        });

        // Mirror for bottom half
        for (let i = data.length - 1; i >= 0; i--) {
            const x = i * step;
            const y = height / 2 + data[i] * (height / 2);
            path += ` L ${x} ${y}`;
        }

        path += " Z";
        return path;
    }

    $: waveformPath = generateWaveformPath(displayWaveform);
</script>

<div class="audio-clip">
    <svg
        class="waveform"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d={waveformPath} fill="rgba(255, 255, 255, 0.6)" />
    </svg>

    {#if label}
        <div class="clip-label">{label}</div>
    {/if}
</div>

<style>
    .audio-clip {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        background-color: rgba(0, 0, 0, 0.1);
        overflow: hidden;
    }

    .waveform {
        width: 100%;
        height: 60%;
        opacity: 0.8;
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
