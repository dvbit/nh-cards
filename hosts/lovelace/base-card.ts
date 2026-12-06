// @req HST-004, HST-005, ARC-010
// BaseCard: the Lovelace adapter. It adds the Lovelace API (getGridOptions, getStubConfig, editor, customCards) to a card element.
// The card's own logic and composition stay host-independent; only this file knows it is in a Lovelace dashboard.
import { css, type CSSResultGroup } from "lit";
import { NhCardElement } from "../../src/core/card-element";
import type { CardSize, Hass } from "../../src/core/types";

/** Sections-view grid sizes (12 columns). Starting values, tuned with the real cards in Path C. */
export const GRID: Record<CardSize, { columns: number; rows: number; min_columns: number; min_rows: number }> = {
  s: { columns: 6, rows: 2, min_columns: 3, min_rows: 1 },
  m: { columns: 6, rows: 3, min_columns: 3, min_rows: 2 },
  l: { columns: 12, rows: 5, min_columns: 6, min_rows: 3 },
};

export class BaseCard extends NhCardElement {
  static styles: CSSResultGroup = [
    NhCardElement.styles,
    // frame: none — HA's own ha-card chrome must not show either (HST-005)
    css`
      :host([data-frame="none"]) {
        --ha-card-border-width: 0;
        --ha-card-background: transparent;
        --ha-card-box-shadow: none;
      }
    `,
  ];

  static getStubConfig(hass?: Hass): Record<string, unknown> {
    const def = this.definition;
    return { type: `custom:nh-${def.name}`, ...(def.stubConfig?.(hass ?? { states: {} }) ?? {}) };
  }

  static getConfigElement(): HTMLElement {
    return document.createElement("nh-editor");
  }

  getCardSize(): number {
    return GRID[this.config?.size ?? "m"].rows;
  }

  getGridOptions(): { columns: number; rows: number; min_columns: number; min_rows: number } {
    return GRID[this.config?.size ?? "m"];
  }
}

declare global {
  interface Window {
    customCards?: { type: string; name: string; description?: string; preview?: boolean }[];
  }
}

/** Lists a card in HA's card picker. */
export function announceCard(name: string, title: string): void {
  window.customCards = window.customCards ?? [];
  const type = `nh-${name}`;
  if (!window.customCards.some((c) => c.type === type)) window.customCards.push({ type, name: title, preview: false });
}
