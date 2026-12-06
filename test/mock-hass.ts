// @req ARC-014
// A minimal fake `hass` for logic and element tests: states, user, language, theme, service calls and WebSocket subscriptions.
import type { Hass, HassEntity } from "../src/core/types";

export interface MockHass extends Hass {
  calls: { domain: string; service: string; data?: Record<string, unknown> }[];
  subscriptions: { message: Record<string, unknown>; callback: (m: unknown) => void; unsubscribed: boolean }[];
}

export const entity = (entity_id: string, state: string, attributes: HassEntity["attributes"] = {}): HassEntity => ({ entity_id, state, attributes });

export function mockHass(partial: Partial<Hass> & { states?: Record<string, HassEntity> } = {}): MockHass {
  const calls: MockHass["calls"] = [];
  const subscriptions: MockHass["subscriptions"] = [];
  return {
    states: {},
    user: { id: "user-1", name: "Test", is_admin: true },
    language: "en",
    themes: { darkMode: false },
    ...partial,
    calls,
    subscriptions,
    callService: async (domain, service, data) => {
      calls.push({ domain, service, data });
    },
    connection: {
      subscribeMessage: async <T>(callback: (m: T) => void, message: Record<string, unknown>) => {
        const sub = { message, callback: callback as (m: unknown) => void, unsubscribed: false };
        subscriptions.push(sub);
        return () => {
          sub.unsubscribed = true;
        };
      },
    },
  };
}

/** A new hass object where only the listed entities are replaced: what HA does on a state change. */
export function withStates(hass: MockHass, changed: HassEntity[]): MockHass {
  const states = { ...hass.states };
  for (const e of changed) states[e.entity_id] = e;
  return { ...hass, states };
}
