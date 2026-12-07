// @req ARC-015, ARC-016, PERF-002, PERF-013, PERF-014, PERF-016, STY-023
// Resolves a `background` config into the `backdrop` control: source → URL sized for the slot, status, focus, refresh.
// Compositions never read the source themselves. Nothing here analyses an image.
import type { BackgroundConfig, FocusPoint, Hass } from "./types";

export type BackdropStatus = "loading" | "ready" | "missing";
export type BackdropSource = "image" | "entity" | "area";

/** The `backdrop` control of controls/vocabulary.json. */
export interface Backdrop {
  kind: "backdrop";
  case: "default";
  src?: string;
  source: BackdropSource;
  focus: FocusPoint;
  refresh: number;
  status: BackdropStatus;
  label?: string;
}

/** Starting value of the decoded-size ceiling (longest edge, in device pixels). Fixed at A.3 and checked on the wall tablet (PERF-019). */
export const MAX_DECODED_EDGE = 1280;

export const DEFAULT_FOCUS: FocusPoint = { x: 50, y: 50 };

export interface Slot {
  /** width and height of the slot in CSS pixels */
  width: number;
  height: number;
  /** device pixel ratio */
  dpr: number;
}

/** Pixel size to request and decode: what the slot needs at the device pixel ratio, never above the ceiling (PERF-013). */
export function sizeFor(slot: Slot): { width: number; height: number } {
  const w = Math.max(1, Math.round(slot.width * slot.dpr));
  const h = Math.max(1, Math.round(slot.height * slot.dpr));
  const scale = Math.min(1, MAX_DECODED_EDGE / Math.max(w, h));
  return { width: Math.max(1, Math.round(w * scale)), height: Math.max(1, Math.round(h * scale)) };
}

/** Adds the requested size to HA's own image-serving URLs (`/api/image/serve/<id>/<size>`); other URLs are left as they are. */
export function sizedUrl(url: string, size: { width: number; height: number }): string {
  const edge = Math.max(size.width, size.height);
  const bucket = [256, 512, 1024].find((b) => b >= edge) ?? 1024;
  return url.replace(/^(\/api\/image\/serve\/[^/]+)\/(?:original|\d+x\d+)$/, `$1/${bucket}x${bucket}`);
}

interface Resolved {
  source: BackdropSource;
  url?: string;
}

function resolveSource(bg: Exclude<BackgroundConfig, false>, hass: Hass): Resolved {
  if (bg.image) return { source: "image", url: bg.image };
  if (bg.entity) return { source: "entity", url: hass.states[bg.entity]?.attributes.entity_picture || undefined };
  const area = bg.area ? hass.areas?.[bg.area] : undefined;
  return { source: "area", url: area?.picture || undefined };
}

/**
 * Resolves a validated `background` for a slot. Returns undefined when there is no background (absent or `false`):
 * the host then stays on its plain surface. A missing picture gives status "missing"; the content never depends on it (STY-023).
 */
export function resolveBackdrop(bg: BackgroundConfig | undefined, hass: Hass, slot: Slot, opts: { loaded?: boolean } = {}): Backdrop | undefined {
  if (!bg) return undefined;
  const { source, url } = resolveSource(bg, hass);
  const base = { kind: "backdrop", case: "default", source, focus: bg.focus ?? DEFAULT_FOCUS, refresh: source === "entity" ? (bg.refresh ?? 0) : 0 } as const;
  if (!url) return { ...base, status: "missing" };
  return { ...base, src: sizedUrl(url, sizeFor(slot)), status: opts.loaded ? "ready" : "loading" };
}

export interface BackdropLoaderOptions {
  /** seconds between snapshot reloads; 0 = never */
  refresh: number;
  /** the URL to load, with a cache-busting token added on every reload */
  url: (nonce: number) => string | undefined;
  /** requests and decodes an image; resolves when it is decoded (never blocks the main thread: img.decode()) */
  load: (url: string) => Promise<void>;
  /** called when a new frame is decoded, with its URL; the previous frame stays on screen until then */
  onFrame: (url: string) => void;
  onMissing: () => void;
}

/**
 * Loads a backdrop lazily and refreshes an entity snapshot at the configured interval.
 * The only repeating timer in NH (PERF-002). It runs only while the backdrop is visible (view active, page visible, screen awake),
 * one request at a time, and keeps the previous frame until the new one is decoded (PERF-016).
 */
export class BackdropLoader {
  private timer: ReturnType<typeof setTimeout> | undefined;
  private inFlight = false;
  private nonce = 0;
  private active = false;

  constructor(private readonly o: BackdropLoaderOptions) {}

  /** `active` = the backdrop's view is active, the page is visible and the screen is awake. */
  setVisible(active: boolean): void {
    if (active === this.active) return;
    this.active = active;
    if (!active) {
      this.stopTimer(); // a view that is not active releases its timer (and, in the part, its image: PERF-014)
      return;
    }
    void this.fetch(); // lazy: nothing is requested before the first time it becomes visible
  }

  /** The entity's picture changed (cover art): reload from the state subscription, no timer involved. */
  pictureChanged(): void {
    if (this.active) void this.fetch();
  }

  dispose(): void {
    this.active = false;
    this.stopTimer();
  }

  private stopTimer(): void {
    if (this.timer !== undefined) clearTimeout(this.timer);
    this.timer = undefined;
  }

  private async fetch(): Promise<void> {
    if (this.inFlight || !this.active) return;
    const url = this.o.url(this.nonce);
    if (!url) {
      this.o.onMissing();
      return;
    }
    this.inFlight = true;
    try {
      await this.o.load(url);
      if (this.active) this.o.onFrame(url);
    } catch {
      this.o.onMissing();
    } finally {
      this.inFlight = false;
    }
    this.schedule();
  }

  private schedule(): void {
    this.stopTimer();
    if (!this.active || this.o.refresh <= 0) return;
    this.timer = setTimeout(() => {
      this.nonce += 1;
      void this.fetch();
    }, this.o.refresh * 1000); // one request at a time: the next timer starts after this one is decoded
  }
}
