/**
 * AutoScroller.ts
 * utility for proximity-based scrolling.
 *
 * Features:
 * - Quadratic easing for natural feel
 * - Cached layout bounds to prevent thrashing
 * - Headless design
 */
export interface AutoScrollOptions {
  container: HTMLElement;
  /**
   * Distance in px to start scrolling
   */
  edgeThreshold?: number;
  /**
   * Max px/frame
   */
  maxSpeed?: number;
}

export class AutoScroller {
  private container: HTMLElement;
  private threshold: number;
  private maxSpeed: number;

  private isActive = false;
  private rafId: number | null = null;
  private bounds: DOMRect | null = null;
  private currentX = 0;
  private currentY = 0;

  constructor(options: AutoScrollOptions) {
    this.container = options.container;
    this.threshold = options.edgeThreshold ?? 50;
    this.maxSpeed = options.maxSpeed ?? 20;
  }

  public start() {
    if (this.isActive) return;
    this.isActive = true;
    this.updateBounds();
    // Listen for external layout changes
    window.addEventListener("resize", this.updateBounds);
    window.addEventListener("scroll", this.updateBounds, { capture: true });
  }

  public stop() {
    this.isActive = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    window.removeEventListener("resize", this.updateBounds);
    window.removeEventListener("scroll", this.updateBounds, { capture: true });
  }

  public update(mouseX: number, mouseY: number) {
    this.currentX = mouseX;
    this.currentY = mouseY;

    if (this.isActive && !this.rafId) {
      this.rafId = requestAnimationFrame(this.loop);
    }
  }

  private updateBounds = () => {
    this.bounds = this.container.getBoundingClientRect();
  };

  private loop = () => {
    if (!this.isActive || !this.bounds) {
      this.rafId = null;
      return;
    }

    const { left, right, width } = this.bounds;
    const relativeX = this.currentX - left;
    let dx = 0;

    // Calculate Velocity based on proximity
    // Easing: (proximity / threshold)^2 for smooth acceleration
    if (relativeX < this.threshold) {
      // Left Edge
      const intensity = Math.max(
        0,
        (this.threshold - relativeX) / this.threshold,
      );
      dx = -this.maxSpeed * (intensity * intensity);
    } else if (relativeX > width - this.threshold) {
      // Right Edge
      const distFromRight = width - relativeX;
      const intensity = Math.max(
        0,
        (this.threshold - distFromRight) / this.threshold,
      );
      dx = this.maxSpeed * (intensity * intensity);
    }

    if (Math.abs(dx) > 0.5) {
      // Deadband to stop micro-jitter
      this.container.scrollLeft += dx;
      this.rafId = requestAnimationFrame(this.loop);
    } else {
      this.rafId = null;
    }
  };
}
