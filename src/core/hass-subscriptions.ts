// @req PERF-001, ARC-017
// WebSocket subscriptions (history, statistics, logbook) with a guaranteed unsubscribe. No polling anywhere.
import type { Hass } from "./types";

type Unsub = () => Promise<void> | void;

/** Holds a card's subscriptions; `release()` unsubscribes all of them, even ones that resolve after the release. */
export class Subscriptions {
  private unsubs: Unsub[] = [];
  private released = false;

  async add<T>(hass: Hass, message: Record<string, unknown>, callback: (m: T) => void): Promise<void> {
    if (!hass.connection) return;
    const unsub = await hass.connection.subscribeMessage<T>(callback, message);
    if (this.released) await unsub(); // the card went away while the subscription was being set up
    else this.unsubs.push(unsub);
  }

  get active(): number {
    return this.unsubs.length;
  }

  async release(): Promise<void> {
    this.released = true;
    const all = this.unsubs.splice(0);
    await Promise.all(all.map((u) => u()));
  }

  /** Allows reuse after a release (a card reattached to the page). */
  reset(): void {
    this.released = false;
  }
}
