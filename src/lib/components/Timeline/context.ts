// Context Key Symbol
export const SCROLL_CTX = Symbol("SCROLL_CTX");

// Context Interface
export interface ScrollContext {
  getContainer: () => HTMLElement | null;
  register: (el: HTMLElement) => void;
}
