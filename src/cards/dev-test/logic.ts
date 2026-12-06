// @req ARC-008, ARC-010, ARC-011, CTL-001
// The development test card (A.2/A.3): shows one entity's state and a toggle. Not in catalog.json (internal).
// It exists to prove the core in both hosts; it is not part of the card set.
import type { CardDefinition, ViewModel } from "../../core/card-element";
import { state as stateControl, toggle, type State, type Toggle } from "../../controls";
import type { CommonConfig, Hass } from "../../core/types";

export interface DevTestConfig extends CommonConfig {
  label?: string;
}

export interface DevTestViewModel extends ViewModel {
  title: string;
  power: Toggle;
  status: State;
}

export function devTestLogic(hass: Hass, config: DevTestConfig): DevTestViewModel {
  const entity = config.entity ? hass.states[config.entity] : undefined;
  const unavailable = !entity || entity.state === "unavailable" || entity.state === "unknown";
  const on = !unavailable && entity.state === "on";
  const id = config.entity ?? "";
  const domain = id.split(".")[0] ?? "";
  return {
    state: unavailable ? "unavailable" : on ? "on" : "off",
    title: config.name ?? config.label ?? (entity?.attributes.friendly_name as string | undefined) ?? (id || "NH"),
    power: toggle({
      on,
      available: !unavailable,
      toggle: () => void hass.callService?.(domain, "toggle", { entity_id: id }),
    }),
    status: stateControl({
      text: unavailable ? "unavailable" : entity.state,
      tone: unavailable ? "unavailable" : on ? "on" : "off",
      available: !unavailable,
    }),
  };
}

export const devTestCard: CardDefinition<DevTestConfig, DevTestViewModel> = {
  name: "dev-test",
  internal: true,
  schema: [{ name: "label", kind: "string" }],
  watched: (config) => (config.entity ? [config.entity] : []),
  logic: devTestLogic,
  stubConfig: () => ({ entity: "light.example", label: "NH test card" }),
};
