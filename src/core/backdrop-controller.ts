// @req ARC-015, ARC-016, PERF-002, PERF-013, PERF-014, PERF-016, STY-023
// Owns the loading of a card's `background` image: lazy (nothing is requested before the card is visible), decoded off the main thread,
// refreshed only at the configured interval and only while visible, and the previous frame stays until the new one is decoded.
// The card element asks it for the `backdrop` control on every render and calls `sync()` after it; compositions only read the control.
import { BackdropLoader, resolveBackdrop, type Backdrop, type Slot } from "./backdrop";
import type { BackgroundConfig, Hass } from "./types";

/** Requests and decodes an image; resolves when it is ready to paint. */
export type LoadImage = (url: string) => Promise<void>;

export const loadImage: LoadImage = async (url) => {
  const img = new Image();
  img.decoding = "async";
  img.src = url;
  await img.decode();
};

/** The URL of a reload: the same snapshot with a token that defeats the cache. The first load keeps the plain URL. */
export const withNonce = (url: string, nonce: number): string => (nonce ? `${url}${url.includes("?") ? "&" : "?"}_nh=${nonce}` : url);

export class BackdropController {
  private loader?: BackdropLoader;
  private key?: string;
  private wanted?: { src: string; refresh: number };
  private shown?: string;
  private missing = false;
  private visible = false;

  constructor(
    private readonly changed: () => void,
    private readonly load: LoadImage = loadImage,
  ) {}

  /** The `backdrop` control for this render (undefined: no background). Starts nothing: `sync()` does, after the render. */
  resolve(bg: BackgroundConfig | undefined, hass: Hass, slot: Slot): Backdrop | undefined {
    const base = resolveBackdrop(bg, hass, slot);
    if (!base) {
      this.wanted = undefined;
      return undefined;
    }
    this.wanted = base.src ? { src: base.src, refresh: base.refresh } : undefined;
    if (!base.src) return { ...base, status: "missing", src: undefined };
    const key = `${base.src}|${base.refresh}`;
    if (key !== this.key) this.missing = false;
    if (this.missing) return { ...base, status: "missing", src: undefined };
    return this.shown ? { ...base, status: "ready", src: this.shown } : { ...base, status: "loading", src: undefined };
  }

  /** Creates, replaces or drops the loader to match what the last render wanted, and applies visibility. */
  sync(): void {
    const wanted = this.wanted;
    const key = wanted ? `${wanted.src}|${wanted.refresh}` : undefined;
    if (key === this.key) return;
    this.loader?.dispose();
    this.loader = undefined;
    this.key = key;
    if (!wanted) {
      this.shown = undefined;
      this.missing = false;
      return;
    }
    this.loader = new BackdropLoader({
      refresh: wanted.refresh,
      url: (nonce) => withNonce(wanted.src, nonce),
      load: this.load,
      onFrame: (url) => {
        this.shown = url;
        this.missing = false;
        this.changed();
      },
      onMissing: () => {
        this.shown = undefined;
        this.missing = true;
        this.changed();
      },
    });
    this.loader.setVisible(this.visible);
  }

  /** The card is on screen, the page is visible and the card is connected. A hidden card releases its timer (PERF-014). */
  setVisible(visible: boolean): void {
    this.visible = visible;
    this.loader?.setVisible(visible);
  }

  dispose(): void {
    this.visible = false;
    this.loader?.dispose();
    this.loader = undefined;
    this.key = undefined;
  }
}
