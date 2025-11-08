/**
 * Auto-scroll utility for timeline drag operations
 * Provides smooth scrolling when dragging near viewport edges
 * Optimized for performance using RAF and minimal reflows
 */

export interface AutoScrollOptions {
    /** The scrollable container element */
    container: HTMLElement;
    /** Edge threshold in pixels (default: 50) */
    edgeThreshold?: number;
    /** Maximum scroll speed in pixels per frame (default: 15) */
    maxScrollSpeed?: number;
    /** Callback fired when scrolling occurs */
    onScroll?: (scrollLeft: number) => void;
}

export class AutoScroller {
    private container: HTMLElement;
    private edgeThreshold: number;
    private maxScrollSpeed: number;
    private onScroll?: (scrollLeft: number) => void;
    private rafId: number | null = null;
    private isActive = false;
    private lastMouseX = 0;

    constructor(options: AutoScrollOptions) {
        this.container = options.container;
        this.edgeThreshold = options.edgeThreshold ?? 50;
        this.maxScrollSpeed = options.maxScrollSpeed ?? 15;
        this.onScroll = options.onScroll;
    }

    /**
     * Update mouse position and trigger auto-scroll if near edges
     */
    update(mouseX: number): void {
        this.lastMouseX = mouseX;

        if (!this.isActive) {
            this.isActive = true;
            this.scroll();
        }
    }

    /**
     * Main scroll loop using RAF
     */
    private scroll = (): void => {
        if (!this.isActive) return;

        const rect = this.container.getBoundingClientRect();
        const relativeX = this.lastMouseX - rect.left;
        const containerWidth = rect.width;

        let scrollDelta = 0;

        // Near right edge - scroll right
        if (relativeX > containerWidth - this.edgeThreshold) {
            const proximity = Math.min(
                1,
                (relativeX - (containerWidth - this.edgeThreshold)) /
                    this.edgeThreshold,
            );
            scrollDelta = proximity * this.maxScrollSpeed;
        }
        // Near left edge - scroll left
        else if (relativeX < this.edgeThreshold && relativeX > 0) {
            const proximity = Math.min(
                1,
                (this.edgeThreshold - relativeX) / this.edgeThreshold,
            );
            scrollDelta = -proximity * this.maxScrollSpeed;
        }

        // Apply scroll if needed
        if (scrollDelta !== 0) {
            const currentScroll = this.container.scrollLeft;
            const maxScroll =
                this.container.scrollWidth - this.container.clientWidth;
            const newScroll = Math.max(
                0,
                Math.min(maxScroll, currentScroll + scrollDelta),
            );

            if (newScroll !== currentScroll) {
                this.container.scrollLeft = newScroll;
                this.onScroll?.(newScroll);
            }
        }

        // Continue loop
        this.rafId = requestAnimationFrame(this.scroll);
    };

    /**
     * Stop auto-scrolling
     */
    stop(): void {
        this.isActive = false;
        if (this.rafId !== null) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
    }

    /**
     * Clean up resources
     */
    destroy(): void {
        this.stop();
    }
}

/**
 * Create and manage an AutoScroller instance
 */
export function createAutoScroller(
    options: AutoScrollOptions,
): AutoScroller {
    return new AutoScroller(options);
}
