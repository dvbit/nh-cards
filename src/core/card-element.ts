// @req ARC-008, ARC-010, ARC-011, ARC-012, ARC-017, STY-037, STY-043, PERF-004, PERF-006
// The card element nh-<card>: config, validation, watched()/shouldUpdate, common states, error isolation.
// It calls the card's logic → view-model → the composition of the active style. Never a silent fallback to another style.
import { LitElement, css, html, nothing, unsafeCSS, type CSSResultGroup, type PropertyValues, type TemplateResult } from "lit";
import catalog from "../../catalog.json";
import { runAction, type Gesture } from "./actions";
import { BackdropController } from "./backdrop-controller";
import { cardTag, define } from "./define";
import { ensureFonts } from "./fonts";
import { languageOf, translatorFor, type Translate } from "./i18n";
import { validate, type Schema } from "./schema";
import { getStyle, modeOf, resolveMaterial, type AnyComposition, type CompositionContext } from "./style";
import type { CardSize, CardState, CommonConfig, Frame, Hass } from "./types";

/** What a card's logic returns: its state plus the controls of its view-model (CLAUDE.md §3). */
export interface ViewModel {
  state: CardState;
}

/**
 * What a card's logic gets besides `hass` and the config: state that belongs to this card instance and survives re-renders
 * (a command in flight, a one-shot timeout), a way to ask for a new render, and cleanup. Logic stays a plain function of
 * (hass, config, ctx); it never reaches the element (ARC-002, ARC-005). PERF-004 shows a command locally before HA answers.
 */
export interface LogicContext {
  /** per-instance scratch state; the card owns its shape */
  local: Record<string, unknown>;
  /** render again now (a local change, e.g. pending after a tap) */
  rerender(): void;
  /** run `fn` when the element is removed: cancels one-shot timers (PERF-002) */
  onDispose(fn: () => void): void;
  /** the user's translator (I18N-001) */
  t: Translate;
  now(): number;
}

export interface CardDefinition<C extends CommonConfig = CommonConfig, VM extends ViewModel = ViewModel> {
  /** card id: the tag is nh-<name>, the catalog key is <name> */
  name: string;
  /** the card's own config fields, next to the common ones (ARC-009) */
  schema?: Schema;
  /** a card that is not in catalog.json (development cards): available in every style that has a composition */
  internal?: boolean;
  /** entity ids the card depends on: it re-renders only when one of them changes (ARC-010) */
  watched(config: C): string[];
  /** the config as the card uses it: the card's default actions and the floors a safety rule sets (SEC-002); the user's YAML is never changed */
  resolveConfig?(config: C): C;
  /** state of the world → view-model. No style knowledge, no HA frontend imports (ARC-002, ARC-005) */
  logic(hass: Hass, config: C, ctx: LogicContext): VM;
  stubConfig?(hass: Hass): Partial<C>;
}

/** Is the card available for a style? Per catalog.json: "*" = every style, a list = exclusive card (ARC-012). */
export function availableIn(def: Pick<CardDefinition, "name" | "internal">, styleId: string): boolean {
  if (def.internal) return true;
  const entry = (catalog.cards as Record<string, { styles: string | string[] }>)[def.name];
  if (!entry) return false;
  return entry.styles === "*" || entry.styles.includes(styleId);
}

type Failure = { kind: "invalid_config" | "no_style" | "not_available" | "composition_missing" | "render"; params?: Record<string, string> };

export class NhCardElement<C extends CommonConfig = CommonConfig, VM extends ViewModel = ViewModel> extends LitElement {
  /** set by createCardElement */
  static definition: CardDefinition;
  /** the panel layout's `material`, passed down by the panel host (STY-005) */
  layoutMaterial?: string;

  static properties = { hass: { attribute: false }, _config: { state: true } };

  hass?: Hass;
  protected _config?: C;
  private configError?: string;
  private readonly local: Record<string, unknown> = {};
  private readonly disposers: (() => void)[] = [];

  private readonly backdrops = new BackdropController(() => this.requestUpdate());
  private observer?: IntersectionObserver;
  private onScreen = true;

  /** The card loads its background only while it is connected, on screen and the page is visible (PERF-014). */
  private updateVisibility = (): void => this.backdrops.setVisible(this.isConnected && this.onScreen && document.visibilityState !== "hidden");

  connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this.updateVisibility);
    if (typeof IntersectionObserver === "function") {
      this.observer = new IntersectionObserver((entries) => {
        this.onScreen = entries.at(-1)?.isIntersecting ?? true;
        this.updateVisibility();
      });
      this.observer.observe(this);
    }
    this.backdrops.sync();
    this.updateVisibility();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener("visibilitychange", this.updateVisibility);
    this.observer?.disconnect();
    this.observer = undefined;
    this.backdrops.dispose();
    // one-shot timers end with the element (PERF-002); a reconnected element starts clean
    for (const fn of this.disposers.splice(0)) fn();
    for (const k of Object.keys(this.local)) delete this.local[k];
  }

  static styles: CSSResultGroup = css`
    :host { display: block; }
    .nh-error { padding: var(--nh-space-4, 8px); color: var(--nh-color-danger, var(--error-color)); font: inherit; }
  `;

  get definition(): CardDefinition<C, VM> {
    return (this.constructor as typeof NhCardElement).definition as unknown as CardDefinition<C, VM>;
  }

  /** Validates and stores the config. An invalid config shows the error state, it never throws into the host (ARC-011). */
  setConfig(config: unknown): void {
    const result = validate<C>(config, this.definition.schema);
    if (result.ok) {
      this._config = result.config;
      this.configError = undefined;
    } else {
      this._config = undefined;
      this.configError = result.message;
    }
    this.requestUpdate();
  }

  get config(): C | undefined {
    return this._config;
  }

  /** Lets a host bind the config as a property (`.config=${cfg}`); same validation as setConfig. */
  set config(value: C | undefined) {
    this.setConfig(value);
  }

  /** Re-render only when something this card shows changed: its entities, the language, the mode or the theme (ARC-010, PERF-006). */
  protected shouldUpdate(changed: PropertyValues): boolean {
    if (!this.hasUpdated || [...changed.keys()].some((k) => k !== "hass")) return true;
    const prev = changed.get("hass") as Hass | undefined;
    const next = this.hass;
    if (!prev || !next || !this._config) return true;
    if (languageOf(prev) !== languageOf(next) || modeOf(prev) !== modeOf(next) || prev.themes?.theme !== next.themes?.theme) return true;
    if (prev.areas !== next.areas && this._config.background) return true;
    return this.definition.watched(this._config).some((id) => prev.states[id] !== next.states[id]);
  }

  protected render(): TemplateResult {
    const hass = this.hass;
    const t = translatorFor(hass);
    const fail = (f: Failure): TemplateResult => {
      this.setAttribute("data-state", "error");
      return html`<div class="nh-error" role="alert" data-error=${f.kind}>${t(this.errorKey(f.kind), f.params)}</div>`;
    };
    if (this.configError) return fail({ kind: "invalid_config", params: { message: this.configError } });
    if (!this._config || !hass) return html`${nothing}`;
    try {
      const config = this.definition.resolveConfig?.(this._config) ?? this._config;
      const styleId = resolveMaterial({ card: config.material, layout: this.layoutMaterial, hass });
      const style = styleId ? getStyle(styleId) : undefined;
      if (!style) return fail({ kind: "no_style" });
      if (!availableIn(this.definition, style.id)) return fail({ kind: "not_available", params: { style: style.id } });
      const composition = style.compositions[this.definition.name] as AnyComposition | undefined;
      if (!composition) return fail({ kind: "composition_missing", params: { style: style.id } });

      const vm = this.definition.logic(hass, config, {
        local: this.local, t, now: () => Date.now(),
        rerender: () => this.requestUpdate(),
        onDispose: (fn) => void this.disposers.push(fn),
      });
      const frame: Frame = config.frame ?? "default";
      const size: CardSize = config.size ?? "m";
      const mode = modeOf(hass);
      this.setAttribute("data-state", vm.state);
      this.setAttribute("data-mode", mode);
      this.setAttribute("data-frame", frame);
      const ctx: CompositionContext = {
        config, hass, t, state: vm.state, size, frame, mode,
        backdrop: this.backdrops.resolve(config.background, hass, { width: this.clientWidth || 320, height: this.clientHeight || 180, dpr: globalThis.devicePixelRatio || 1 }),
        act: (gesture: Gesture, opts) => runAction(this, config, gesture, opts),
      };
      return html`${style.css ? html`<style>${unsafeCSS(style.css)}</style>` : nothing}<div class="nh-root" data-material=${style.id} data-frame=${frame} data-mode=${mode} data-state=${vm.state} data-size=${size}>${(composition as (vm: unknown, c: CompositionContext) => TemplateResult)(vm, ctx)}</div>`;
    } catch (e) {
      // error isolation: an exception in one card never breaks the others
      return fail({ kind: "render", params: { message: e instanceof Error ? e.message : String(e) } });
    }
  }

  private fontKey?: string;

  /** Adds the style's (or the owner's) Google Fonts stylesheet once, after the first render and when the style or theme changes (STY-043). */
  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    this.backdrops.sync();
    this.updateVisibility();
    const key = `${this._config?.material}|${this.layoutMaterial}|${this.hass?.themes?.theme}`;
    if (key === this.fontKey || !this._config) return;
    this.fontKey = key;
    ensureFonts(this);
  }

  private errorKey(kind: Failure["kind"]): string {
    return {
      invalid_config: "error.invalid_config",
      no_style: "error.no_style",
      not_available: "error.card_not_available",
      composition_missing: "error.composition_missing",
      render: "error.render",
    }[kind];
  }
}

/** The shape of a card element class, as hosts see it. */
export interface CardClass {
  new (): NhCardElement;
  definition: CardDefinition;
  styles: CSSResultGroup;
}

/** Builds the element class of a card definition and registers it as nh-<name> (ARC-008, ARC-013). */
export function createCardElement<C extends CommonConfig, VM extends ViewModel>(
  def: CardDefinition<C, VM>,
  Base: CardClass = NhCardElement as unknown as CardClass,
): CardClass {
  const ctor = class extends Base {
    static definition = def as unknown as CardDefinition;
  };
  define(cardTag(def.name), ctor);
  return ctor;
}
