<script lang="ts">
    import "$lib/theme/global.css";
    import {
        Button,
        Panel,
        PanelHeader,
        PanelContent,
        PanelActions,
        PanelSection,
        Switch,
        IconButton,
        Slider,
        ColorPicker,
        ControlRow,
        ToggleRow,
        InputField,
        InputGrid,
        ActionButton,
        Pane,
        Tabs,
        TabsList,
        TabsTrigger,
        TabsContent,
        CloseIcon,
        PlusIcon,
        InfoIcon,
    } from "$lib/components";

    import Timeline from "../components/Timeline.svelte";
    import VideoClip from "../components/VideoClip.svelte";
    import AudioClip from "../components/AudioClip.svelte";

    let showColorPanel = true;
    let showShadowPanel = true;

    // Color adjustments state
    let exposure = 6;
    let contrast = 5;
    let highlights = 0;
    let shadows = 5;
    let saturation = 0;
    let temperature = 6600;

    // Shadow state
    let shadowX = 0;
    let shadowY = 0;
    let shadowBlur = 8;
    let shadowOpacity = 25;
    let shadowColor = "#000000";

    // Toggle states
    let studioSound = false;
    let lowerAudio = false;
    let shadowEnabled = true;
    let greenScreen = false;
    let colorAdjustmentsEnabled = true;

    // Timeline data
    let playheadPosition = 5;
    let useStressTest = false;

    // Helper function to generate stress test data
    function generateStressTestData() {
        const tracks = [];
        const colors = {
            video: [
                "hsl(220, 80%, 55%)",
                "hsl(200, 70%, 50%)",
                "hsl(240, 75%, 60%)",
                "hsl(190, 80%, 55%)",
            ],
            audio: [
                "hsl(150, 60%, 50%)",
                "hsl(160, 65%, 48%)",
                "hsl(140, 55%, 52%)",
            ],
        };

        // Generate 4 video tracks
        for (let trackNum = 1; trackNum <= 4; trackNum++) {
            const items = [];
            let currentTime = 0;

            // Generate 15-20 clips per track
            const clipCount = 15 + Math.floor(Math.random() * 6);
            for (let i = 0; i < clipCount; i++) {
                const duration = 8 + Math.random() * 12; // 8-20 seconds
                const gap = Math.random() < 0.3 ? Math.random() * 3 : 0; // 30% chance of gap

                items.push({
                    id: `video-${trackNum}-${i + 1}`,
                    start: currentTime + gap,
                    duration: duration,
                    type: "video" as const,
                    color: colors.video[trackNum % colors.video.length],
                    data: { thumbnail: "", index: i + 1 },
                });

                currentTime += duration + gap;
            }

            tracks.push({
                id: `video-track-${trackNum}`,
                label: `Video ${trackNum}`,
                height: 80,
                locked: false,
                visible: true,
                items,
            });
        }

        // Generate 3 audio tracks
        for (let trackNum = 1; trackNum <= 3; trackNum++) {
            const items = [];
            let currentTime = 0;

            // Generate 10-15 audio clips per track
            const clipCount = 10 + Math.floor(Math.random() * 6);
            for (let i = 0; i < clipCount; i++) {
                const duration = 15 + Math.random() * 25; // 15-40 seconds
                const gap = Math.random() < 0.2 ? Math.random() * 5 : 0; // 20% chance of gap

                items.push({
                    id: `audio-${trackNum}-${i + 1}`,
                    start: currentTime + gap,
                    duration: duration,
                    type: "audio" as const,
                    color: colors.audio[trackNum % colors.audio.length],
                    data: { waveform: [] },
                });

                currentTime += duration + gap;
            }

            tracks.push({
                id: `audio-track-${trackNum}`,
                label: `Audio ${trackNum}`,
                height: 60,
                locked: false,
                visible: true,
                items,
            });
        }

        return tracks;
    }

    // Simple timeline data
    const simpleTimelineTracks = [
        {
            id: "track-1",
            label: "Video",
            height: 80,
            locked: false,
            visible: true,
            items: [
                {
                    id: "video-1",
                    start: 0,
                    duration: 15,
                    type: "video" as const,
                    color: "hsl(220, 80%, 55%)",
                    data: { thumbnail: "", index: 1 },
                },
                {
                    id: "video-2",
                    start: 15,
                    duration: 12,
                    type: "video" as const,
                    color: "hsl(220, 80%, 55%)",
                    data: { thumbnail: "", index: 2 },
                },
                {
                    id: "video-3",
                    start: 27,
                    duration: 18,
                    type: "video" as const,
                    color: "hsl(220, 80%, 55%)",
                    data: { thumbnail: "", index: 3 },
                },
            ],
        },
        {
            id: "track-2",
            label: "Audio",
            height: 60,
            locked: false,
            visible: true,
            items: [
                {
                    id: "audio-1",
                    start: 0,
                    duration: 45,
                    type: "audio" as const,
                    color: "hsl(150, 60%, 50%)",
                    data: { waveform: [] },
                },
            ],
        },
    ];

    // Reactive timeline tracks based on stress test mode
    $: timelineTracks = useStressTest
        ? generateStressTestData()
        : simpleTimelineTracks;

    // Calculate stats for display
    $: totalClips = timelineTracks.reduce(
        (sum, track) => sum + track.items.length,
        0,
    );
    $: totalTracks = timelineTracks.length;
    $: timelineDuration = Math.max(
        ...timelineTracks.flatMap((track) =>
            track.items.map((item) => item.start + item.duration),
        ),
    );
</script>

<div class="demo-container">
    <div class="demo-header">
        <h1>Component Library Demo</h1>
        <p>Reusable components matching the design system</p>
    </div>

    <Tabs defaultValue="panels">
        <TabsList>
            <TabsTrigger value="panels">Clip Properties</TabsTrigger>
            <TabsTrigger value="layout">Layout</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="panels">
            <div class="content-wrapper">
                <div class="button-group">
                    <Button
                        variant="primary"
                        on:click={() => (showColorPanel = !showColorPanel)}
                    >
                        Toggle Color Panel
                    </Button>
                    <Button
                        variant="secondary"
                        on:click={() => (showShadowPanel = !showShadowPanel)}
                    >
                        Toggle Shadow Panel
                    </Button>
                </div>

                <div class="panels-grid">
                    <!-- Color Adjustments Panel -->
                    {#if showColorPanel}
                        <Panel maxWidth="380px">
                            <PanelHeader
                                onClose={() => (showColorPanel = false)}
                            >
                                Color adjustments
                            </PanelHeader>

                            <PanelContent>
                                <PanelSection>
                                    <ControlRow
                                        label="Exposure"
                                        value="{exposure}%"
                                    >
                                        <Slider
                                            bind:value={exposure}
                                            min={0}
                                            max={100}
                                        />
                                    </ControlRow>

                                    <ControlRow
                                        label="Contrast"
                                        value="{contrast}%"
                                    >
                                        <Slider
                                            bind:value={contrast}
                                            min={0}
                                            max={100}
                                        />
                                    </ControlRow>

                                    <ControlRow
                                        label="Highlights"
                                        value="{highlights}%"
                                    >
                                        <Slider
                                            bind:value={highlights}
                                            min={0}
                                            max={100}
                                        />
                                    </ControlRow>

                                    <ControlRow
                                        label="Shadows"
                                        value="{shadows}%"
                                    >
                                        <Slider
                                            bind:value={shadows}
                                            min={0}
                                            max={100}
                                        />
                                    </ControlRow>

                                    <ControlRow
                                        label="Saturation"
                                        value="{saturation}%"
                                    >
                                        <Slider
                                            bind:value={saturation}
                                            min={0}
                                            max={100}
                                        />
                                    </ControlRow>

                                    <ControlRow
                                        label="Temperature"
                                        value="{temperature}K"
                                    >
                                        <Slider
                                            bind:value={temperature}
                                            min={2000}
                                            max={10000}
                                            step={100}
                                        />
                                    </ControlRow>
                                </PanelSection>
                            </PanelContent>

                            <PanelActions>
                                <ActionButton variant="destructive">
                                    <CloseIcon size={16} />
                                    <span>Remove effect</span>
                                </ActionButton>
                            </PanelActions>
                        </Panel>
                    {/if}

                    <!-- Shadow Panel -->
                    {#if showShadowPanel}
                        <Panel maxWidth="380px">
                            <PanelHeader
                                onClose={() => (showShadowPanel = false)}
                            >
                                Shadow
                            </PanelHeader>

                            <PanelContent>
                                <PanelSection title="Position">
                                    <InputGrid columns={2}>
                                        <InputField
                                            label="X"
                                            bind:value={shadowX}
                                            type="number"
                                        />
                                        <InputField
                                            label="Y"
                                            bind:value={shadowY}
                                            type="number"
                                        />
                                    </InputGrid>
                                </PanelSection>

                                <PanelSection>
                                    <ControlRow label="Blur">
                                        <InputField
                                            label=""
                                            bind:value={shadowBlur}
                                            type="number"
                                            min="0"
                                            max="100"
                                        />
                                    </ControlRow>

                                    <ControlRow label="Color">
                                        <ColorPicker
                                            bind:value={shadowColor}
                                            opacity={shadowOpacity}
                                        />
                                    </ControlRow>
                                </PanelSection>
                            </PanelContent>

                            <PanelActions>
                                <ActionButton variant="destructive">
                                    <CloseIcon size={16} />
                                    <span>Remove effect</span>
                                </ActionButton>
                            </PanelActions>
                        </Panel>
                    {/if}

                    <!-- Effects Panel -->
                    <Panel maxWidth="380px">
                        <PanelHeader>Visual effects</PanelHeader>

                        <PanelContent>
                            <PanelSection title="Audio effects">
                                <ToggleRow label="Studio Sound">
                                    <Switch bind:checked={studioSound} />
                                </ToggleRow>

                                <ToggleRow label="Lower audio of other layers">
                                    <Switch bind:checked={lowerAudio} />
                                </ToggleRow>
                            </PanelSection>

                            <PanelSection title="Visual effects">
                                <ToggleRow label="Shadow">
                                    <Switch bind:checked={shadowEnabled} />
                                    <IconButton>
                                        <InfoIcon />
                                    </IconButton>
                                </ToggleRow>

                                <ToggleRow label="Green screen">
                                    <Switch bind:checked={greenScreen} />
                                    <IconButton>
                                        <CloseIcon />
                                    </IconButton>
                                </ToggleRow>

                                <ToggleRow label="Color adjustments">
                                    <Switch
                                        bind:checked={colorAdjustmentsEnabled}
                                    />
                                    <IconButton>
                                        <InfoIcon />
                                    </IconButton>
                                </ToggleRow>
                            </PanelSection>

                            <PanelSection title="Animation">
                                <ActionButton variant="add">
                                    <PlusIcon />
                                    <span>Add animation</span>
                                </ActionButton>
                            </PanelSection>
                        </PanelContent>
                    </Panel>

                    <!-- Component Showcase Panel -->
                    <Panel maxWidth="380px">
                        <PanelHeader>Component Showcase</PanelHeader>

                        <PanelContent>
                            <PanelSection title="Buttons">
                                <div class="showcase-group">
                                    <Button variant="primary">Primary</Button>
                                    <Button variant="secondary"
                                        >Secondary</Button
                                    >
                                    <IconButton>
                                        <CloseIcon />
                                    </IconButton>
                                </div>
                            </PanelSection>

                            <PanelSection title="Inputs">
                                <InputGrid columns={2}>
                                    <InputField
                                        label="Width"
                                        value="1920"
                                        type="number"
                                    />
                                    <InputField
                                        label="Height"
                                        value="1080"
                                        type="number"
                                    />
                                </InputGrid>
                            </PanelSection>

                            <PanelSection title="Sliders">
                                <ControlRow label="Opacity" value="75%">
                                    <Slider value={75} min={0} max={100} />
                                </ControlRow>
                            </PanelSection>

                            <PanelSection title="Color">
                                <ControlRow label="Background">
                                    <ColorPicker
                                        value="#FF5733"
                                        opacity={100}
                                    />
                                </ControlRow>
                            </PanelSection>

                            <PanelSection title="Icons">
                                <div class="showcase-group">
                                    <CloseIcon size={24} />
                                    <PlusIcon size={24} />
                                    <InfoIcon size={24} />
                                </div>
                            </PanelSection>
                        </PanelContent>

                        <PanelActions padding="0.4rem">
                            <ActionButton>
                                <span>Reset to defaults</span>
                            </ActionButton>
                        </PanelActions>
                    </Panel>
                </div>
            </div>
        </TabsContent>

        <TabsContent value="layout">
            <div class="content-wrapper">
                <div class="layout-demo">
                    <h2>Pane Component Demo</h2>
                    <p>Resizable layout panels</p>

                    <div class="pane-demo-container">
                        <Pane
                            direction="horizontal"
                            minSize={200}
                            defaultSize={300}
                            dividerSize={1}
                            dividerVariant="default"
                        >
                            <div slot="primary" class="demo-pane">
                                <h3>Default Divider (1px)</h3>
                                <p>Standard visible divider →</p>
                            </div>

                            <div slot="secondary" class="demo-pane">
                                <Pane
                                    direction="vertical"
                                    minSize={150}
                                    dividerSize={5}
                                    dividerVariant="transparent"
                                >
                                    <div
                                        slot="primary"
                                        class="demo-pane nested"
                                    >
                                        <h3>Transparent Divider (5px)</h3>
                                        <p>
                                            Invisible divider with larger hit
                                            area. Drag ↓
                                        </p>
                                    </div>

                                    <div
                                        slot="secondary"
                                        class="demo-pane nested"
                                    >
                                        <h3>Hover to see divider</h3>
                                        <p>
                                            Transparent dividers appear on hover
                                        </p>
                                    </div>
                                </Pane>
                            </div>
                        </Pane>
                    </div>

                    <div class="pane-demo-info">
                        <h3>Divider Options</h3>
                        <ul>
                            <li>
                                <code>dividerSize</code> - Width/height in pixels
                                (default: 1)
                            </li>
                            <li>
                                <code>dividerVariant</code> - "default" or "transparent"
                            </li>
                            <li>
                                Transparent dividers show on hover for better UX
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </TabsContent>

        <TabsContent value="timeline">
            <div class="content-wrapper">
                <div class="timeline-demo">
                    <div class="timeline-controls">
                        <div class="timeline-header-row">
                            <h2>Timeline Component</h2>
                            <div class="stress-test-toggle">
                                <label>
                                    <input
                                        type="checkbox"
                                        bind:checked={useStressTest}
                                    />
                                    <span>Stress Test Mode</span>
                                </label>
                                {#if useStressTest}
                                    <div class="stats-display">
                                        <span class="stat"
                                            >{totalTracks} tracks</span
                                        >
                                        <span class="stat"
                                            >{totalClips} clips</span
                                        >
                                        <span class="stat"
                                            >{Math.ceil(timelineDuration)}s
                                            duration</span
                                        >
                                    </div>
                                {/if}
                            </div>
                        </div>
                        <div class="playhead-control">
                            <span>Playhead: {playheadPosition.toFixed(1)}s</span
                            >
                            <span class="playhead-hint"
                                >Drag the playhead or click the timeline</span
                            >
                            <Button
                                variant="secondary"
                                size="sm"
                                on:click={() => (playheadPosition = 0)}
                            >
                                Reset
                            </Button>
                        </div>
                    </div>

                    <div class="timeline-container">
                        <Timeline
                            duration={useStressTest ? 300 : 60}
                            pixelsPerSecond={10}
                            bind:tracks={timelineTracks}
                            bind:playheadPosition
                            transparent={false}
                        >
                            <svelte:fragment slot="item" let:item>
                                {#if item.type === "video"}
                                    <VideoClip
                                        thumbnailUrl={item.data?.thumbnail ||
                                            ""}
                                        label={item.data?.label || ""}
                                        index={item.data?.index || 0}
                                    />
                                {:else if item.type === "audio"}
                                    <AudioClip
                                        waveformData={item.data?.waveform || []}
                                        label={item.data?.label || "Audio"}
                                    />
                                {/if}
                            </svelte:fragment>
                        </Timeline>
                    </div>

                    <div class="timeline-info">
                        <h3>
                            {useStressTest ? "Performance Test" : "Features"}
                        </h3>
                        <ul>
                            {#if useStressTest}
                                <li>
                                    <strong>Stress test active</strong> -
                                    Testing with {totalClips} clips across {totalTracks}
                                    tracks
                                </li>
                                <li>
                                    <strong>Drag performance</strong> - Try dragging
                                    clips near edges to trigger auto-scroll
                                </li>
                                <li>
                                    <strong>Resize performance</strong> - Extend
                                    clips to test RAF loops under load
                                </li>
                                <li>
                                    <strong>Scroll performance</strong> - Scroll
                                    through {Math.ceil(timelineDuration)}s of
                                    content
                                </li>
                                <li>
                                    <strong>Frame rate test</strong> - Should maintain
                                    60fps during all operations
                                </li>
                            {:else}
                                <li>
                                    <strong>Auto-extending ruler</strong> - Ruler
                                    grows when clips extend past duration
                                </li>
                                <li>
                                    <strong>Draggable playhead</strong> - Drag the
                                    red playhead or click timeline to seek
                                </li>
                                <li>
                                    <strong>Synchronized scrolling</strong> - Ruler
                                    and tracks scroll together
                                </li>
                                <li>
                                    <strong>Drag clips</strong> - Reposition clips
                                    on timeline
                                </li>
                                <li>
                                    <strong>Resize clips</strong> - Drag edges to
                                    adjust duration
                                </li>
                                <li>
                                    <strong>Lock/unlock tracks</strong> - Prevent
                                    editing
                                </li>
                                <li>
                                    <strong>Show/hide tracks</strong> - Toggle visibility
                                </li>
                                <li>
                                    <strong>High performance</strong> - RAF-based,
                                    no re-render issues
                                </li>
                            {/if}
                        </ul>
                    </div>
                </div>
            </div>
        </TabsContent>
    </Tabs>
</div>

<style>
    .demo-container {
        padding: 2rem;
        max-width: 1400px;
        margin: 0 auto;
        height: 100vh;
        display: flex;
        flex-direction: column;
    }

    .demo-header {
        margin-bottom: 1.5rem;
    }

    .demo-header h1 {
        font-size: 2rem;
        font-weight: 700;
        margin: 0 0 0.5rem 0;
        color: var(--color-foreground);
    }

    .demo-header p {
        font-size: 1rem;
        color: var(--color-muted-foreground);
        margin: 0;
    }

    .content-wrapper {
        padding: 1.5rem 0;
    }

    .button-group {
        display: flex;
        gap: 1rem;
        margin-bottom: 2rem;
    }

    .panels-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 380px));
        gap: 2rem;
        align-items: start;
    }

    .showcase-group {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        flex-wrap: wrap;
    }

    .layout-demo {
        padding: 2rem;
    }

    .layout-demo h2 {
        font-size: 1.5rem;
        font-weight: 600;
        margin: 0 0 0.5rem 0;
    }

    .layout-demo p {
        color: var(--color-muted-foreground);
        margin: 0 0 2rem 0;
    }

    .pane-demo-container {
        height: 500px;
        border: 1px solid var(--color-border);
        border-radius: var(--border-radius-lg);
        overflow: hidden;
    }

    .demo-pane {
        padding: 1.5rem;
        height: 100%;
        overflow: auto;
    }

    .demo-pane h3 {
        font-size: 1rem;
        font-weight: 600;
        margin: 0 0 0.5rem 0;
    }

    .demo-pane p {
        color: var(--color-muted-foreground);
        margin: 0;
        font-size: 0.875rem;
    }

    .demo-pane.nested {
        background-color: var(--color-secondary);
    }

    .timeline-demo {
        padding: 0;
    }

    .timeline-controls {
        padding: 0 1rem 1rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
    }

    .timeline-header-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        margin-bottom: 1rem;
    }

    .timeline-controls h2 {
        font-size: 1.125rem;
        font-weight: 600;
        color: var(--color-foreground);
        margin: 0;
    }

    .stress-test-toggle {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        align-items: flex-end;
    }

    .stress-test-toggle label {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.875rem;
        color: var(--color-foreground);
        cursor: pointer;
    }

    .stress-test-toggle input[type="checkbox"] {
        cursor: pointer;
    }

    .stats-display {
        display: flex;
        gap: 1rem;
        font-size: 0.75rem;
        color: var(--color-muted-foreground);
    }

    .stat {
        padding: 0.25rem 0.5rem;
        background: var(--color-secondary);
        border-radius: var(--border-radius-md);
        font-weight: 500;
    }

    .playhead-control {
        display: flex;
        align-items: center;
        gap: 1rem;
        flex-wrap: wrap;
    }

    .playhead-control span {
        font-size: 0.875rem;
        color: var(--color-text-secondary);
    }

    .playhead-hint {
        font-style: italic;
        opacity: 0.7;
    }

    .timeline-container {
        height: 300px;
        margin-bottom: 1.5rem;
    }

    .timeline-info {
        padding: 1.5rem;
        background-color: var(--color-secondary);
        border-radius: var(--border-radius-lg);
        margin: 0 1rem;
    }

    .timeline-info h3 {
        font-size: 1rem;
        font-weight: 600;
        margin: 0 0 0.75rem 0;
    }

    .timeline-info ul {
        margin: 0;
        padding-left: 1.5rem;
    }

    .timeline-info li {
        font-size: 0.875rem;
        color: var(--color-muted-foreground);
        margin-bottom: 0.5rem;
    }

    .pane-demo-info {
        margin-top: 2rem;
        padding: 1.5rem;
        background-color: var(--color-secondary);
        border-radius: var(--border-radius-lg);
    }

    .pane-demo-info h3 {
        font-size: 1rem;
        font-weight: 600;
        margin: 0 0 0.75rem 0;
    }

    .pane-demo-info ul {
        margin: 0;
        padding-left: 1.5rem;
    }

    .pane-demo-info li {
        font-size: 0.875rem;
        color: var(--color-muted-foreground);
        margin-bottom: 0.5rem;
    }

    .pane-demo-info code {
        background-color: var(--color-background);
        padding: 0.125rem 0.375rem;
        border-radius: var(--border-radius-sm);
        font-family: monospace;
        font-size: 0.8125rem;
    }
</style>
