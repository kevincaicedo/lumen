import { getContext, setContext } from "svelte";

const TIMELINE_KEY = Symbol("TIMELINE_CONTROLLER");

export class TimelineController {
  // Core Signals
  duration = $state(120);
  pixelsPerSecond = $state(10);
  scrollLeft = $state(0);
  viewportWidth = $state(1000); // Default, updated via observer
  playheadPosition = $state(0);

  // Virtualization Config
  readonly BUFFER_PX = 500; // Render extra pixels outside viewport to prevent flashing

  // Computed Geometry
  totalWidth = $derived(this.duration * this.pixelsPerSecond);

  // Computed Visible Time Range (The "Window")
  visibleTimeRange = $derived.by(() => {
    const startPx = Math.max(0, this.scrollLeft - this.BUFFER_PX);
    const endPx = this.scrollLeft + this.viewportWidth + this.BUFFER_PX;

    return {
      start: startPx / this.pixelsPerSecond,
      end: endPx / this.pixelsPerSecond,
      startPx,
      endPx,
    };
  });

  constructor(initialDuration: number, initialPps: number) {
    this.duration = initialDuration;
    this.pixelsPerSecond = initialPps;
  }

  // Actions
  setScroll(px: number) {
    this.scrollLeft = Math.max(0, px);
  }

  setViewportWidth(width: number) {
    this.viewportWidth = width;
  }

  setPlayhead(time: number) {
    this.playheadPosition = Math.max(0, Math.min(time, this.duration));
  }

  zoom(newPps: number, focalPointPx: number) {
    const oldPps = this.pixelsPerSecond;
    const timeAtFocal = (this.scrollLeft + focalPointPx) / oldPps;

    // Clamp zoom limits
    this.pixelsPerSecond = Math.max(1, Math.min(newPps, 200));

    // Reposition scroll to keep focal point stable
    const newScroll = timeAtFocal * this.pixelsPerSecond - focalPointPx;
    this.scrollLeft = Math.max(0, newScroll);
  }
}

export function createTimelineContext(duration: number, pps: number) {
  const controller = new TimelineController(duration, pps);
  setContext(TIMELINE_KEY, controller);
  return controller;
}

export function useTimeline() {
  const context = getContext<TimelineController>(TIMELINE_KEY);
  if (!context) throw new Error("TimelineContext not found");
  return context;
}
