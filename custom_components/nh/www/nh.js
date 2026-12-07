// \0rolldown/runtime.js
var e = Object.defineProperty, t = (t, n) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n & 1 || e(r, Symbol.toStringTag, { value: "Module" }), n & 2 ? r : Object.preventExtensions(r);
}, n = ":host,.nh-root{--nh-style:neumorphic;--nh-font-sans:var(--nh-font-sans-custom,\"Space Mono\", ui-monospace, \"SF Mono\", Menlo, monospace);--nh-font-mono:var(--nh-font-mono-custom,\"JetBrains Mono\", ui-monospace, \"SF Mono\", Menlo, monospace);--nh-font-google:var(--nh-font-google-custom,\"family=Space+Mono:wght@400;700&family=JetBrains+Mono:wght@400;700\");--nh-type-hero-size:28px;--nh-type-hero-line-height:32px;--nh-type-hero-weight:700;--nh-type-hero-letter-spacing:-.01em;--nh-type-title-size:16px;--nh-type-title-line-height:24px;--nh-type-title-weight:700;--nh-type-title-letter-spacing:0;--nh-type-body-size:14px;--nh-type-body-line-height:22px;--nh-type-body-weight:400;--nh-type-body-letter-spacing:0;--nh-type-label-size:12px;--nh-type-label-line-height:16px;--nh-type-label-weight:700;--nh-type-label-letter-spacing:.12em;--nh-type-state-size:13px;--nh-type-state-line-height:20px;--nh-type-state-weight:700;--nh-type-state-letter-spacing:0;--nh-type-numeral-size:13px;--nh-type-numeral-line-height:20px;--nh-type-numeral-weight:400;--nh-type-numeral-letter-spacing:0;--nh-space-1:4px;--nh-space-2:8px;--nh-space-3:12px;--nh-space-4:16px;--nh-space-5:24px;--nh-radius-sm:10px;--nh-radius-tile:16px;--nh-radius-pill:9999px;--nh-radius-round:50%;--nh-size-key:44px;--nh-size-key-compact:36px;--nh-size-icon:20px;--nh-size-range-height:16px;--nh-size-compact-below:200px;--nh-size-tile-border:0;--nh-behavior-icon-on:same;--nh-behavior-unavailable-opacity:.5;--nh-behavior-backdrop-treatment:framed;--nh-color-ground:#e7e5e4;--nh-color-surface:#e7e5e4;--nh-color-surface-sunk:#e7e5e4;--nh-color-line:#78716c;--nh-color-key-face:#e7e5e4;--nh-color-ink:#1e2938;--nh-color-ink-muted:#4b5563;--nh-color-accent:#066;--nh-color-accent-soft:#00666624;--nh-color-accent-text:#066;--nh-color-on-accent:#f1f2f5;--nh-color-primary-action:#066;--nh-color-danger:#c4003a;--nh-color-scrim:#e7e5e4cc;--nh-elevation-tile:-4px -4px 8px #fffc, 4px 4px 8px #78716c4d;--nh-elevation-rest:-2px -2px 4px #fffc, 2px 2px 4px #78716c4d;--nh-elevation-rest-sm:-1px -1px 3px #fffc, 1px 1px 3px #78716c4d;--nh-elevation-pressed:inset -1px -1px 3px #fffc, inset 2px 2px 4px #78716c4d;--nh-elevation-well:inset -3px -3px 6px #fffc, inset 3px 3px 6px #78716c4d;--nh-elevation-on:inset -6px -6px 12px #fffc, inset 6px 6px 12px #78716c4d}:host([data-mode=dark]),.nh-root[data-mode=dark]{--nh-color-ground:#23272e;--nh-color-surface:#23272e;--nh-color-surface-sunk:#23272e;--nh-color-line:#8a837e;--nh-color-key-face:#23272e;--nh-color-ink:#e7e5e4;--nh-color-ink-muted:#b0a9a4;--nh-color-accent:#4fd1c5;--nh-color-accent-soft:#4fd1c524;--nh-color-accent-text:#4fd1c5;--nh-color-on-accent:#062626;--nh-color-primary-action:#4fd1c5;--nh-color-danger:#ff7a97;--nh-color-scrim:#23272ecc;--nh-elevation-tile:-4px -4px 8px #ffffff0d, 4px 4px 8px #00000080;--nh-elevation-rest:-2px -2px 4px #ffffff0d, 2px 2px 4px #00000080;--nh-elevation-rest-sm:-1px -1px 3px #ffffff0d, 1px 1px 3px #00000080;--nh-elevation-pressed:inset -1px -1px 3px #ffffff0d, inset 2px 2px 4px #00000080;--nh-elevation-well:inset -3px -3px 6px #ffffff0d, inset 3px 3px 6px #00000080;--nh-elevation-on:inset -6px -6px 12px #ffffff0d, inset 6px 6px 12px #00000080}", r = ".nh-root{background:var(--nh-color-ground);color:var(--nh-color-ink);font-family:var(--nh-font-sans);font-size:var(--nh-type-body-size);line-height:var(--nh-type-body-line-height);box-sizing:border-box}.nh-root *,.nh-root :before,.nh-root :after{box-sizing:border-box}.nh-label{font-family:var(--nh-font-mono);font-size:var(--nh-type-label-size);line-height:var(--nh-type-label-line-height);font-weight:var(--nh-type-label-weight);letter-spacing:var(--nh-type-label-letter-spacing);text-transform:uppercase;color:var(--nh-color-ink-muted)}.nh-title{font-size:var(--nh-type-title-size);line-height:var(--nh-type-title-line-height);font-weight:var(--nh-type-title-weight);letter-spacing:var(--nh-type-title-letter-spacing)}.nh-hero{font-size:var(--nh-type-hero-size);line-height:var(--nh-type-hero-line-height);font-weight:var(--nh-type-hero-weight);letter-spacing:var(--nh-type-hero-letter-spacing)}.nh-numeral{font-family:var(--nh-font-mono);font-size:var(--nh-type-numeral-size);line-height:var(--nh-type-numeral-line-height);font-weight:var(--nh-type-numeral-weight);font-variant-numeric:tabular-nums}.nh-state-text{font-size:var(--nh-type-state-size);line-height:var(--nh-type-state-line-height);font-weight:var(--nh-type-state-weight)}.nh-tile{padding:var(--nh-space-4);border:var(--nh-size-tile-border) solid var(--nh-color-line);border-radius:var(--nh-radius-tile);background:var(--nh-color-surface);box-shadow:var(--nh-elevation-tile);position:relative}[data-frame=none] .nh-tile{box-shadow:none;background:0 0;border:0}nh-neumorphic-slider,nh-neumorphic-dial,nh-neumorphic-confirm-hold,nh-neumorphic-keypad{display:block}nh-neumorphic-confirm-hold{display:inline-block}.nh-key,.nh-switch,.nh-slider,.nh-scale-step,.nh-dial,.nh-chip,.nh-swatch,.nh-confirm-hold{-webkit-tap-highlight-color:transparent;touch-action:manipulation;font:inherit;color:inherit}.nh-key:focus-visible,.nh-switch:focus-visible,.nh-slider:focus-visible,.nh-scale-step:focus-visible,.nh-dial:focus-visible,.nh-chip:focus-visible,.nh-swatch:focus-visible,.nh-confirm-hold:focus-visible{outline:2px solid var(--nh-color-accent);outline-offset:3px}@keyframes nh-pulse{0%,to{opacity:1}50%{opacity:.55}}[data-state=pending]{cursor:progress;animation:1.2s ease-in-out infinite nh-pulse}[data-state=unavailable]{opacity:var(--nh-behavior-unavailable-opacity);pointer-events:none;cursor:not-allowed}[data-state=error]{color:var(--nh-color-danger)}.nh-key[data-state=error]:after,.nh-switch[data-state=error]:after,.nh-well[data-state=error]:after,.nh-confirm-hold[data-state=error]:after{content:\"!\";border-radius:var(--nh-radius-round);background:var(--nh-color-danger);width:16px;height:16px;color:var(--nh-color-surface);font-family:var(--nh-font-mono);place-items:center;font-size:11px;font-weight:700;line-height:1;display:grid;position:absolute;top:-4px;right:-4px}@media (prefers-reduced-motion:reduce){[data-state=pending]{opacity:.7;animation:none}.nh-switch-thumb,.nh-key,.nh-backdrop-image,.nh-slider-thumb{transition:none}}.nh-key{justify-content:center;align-items:center;gap:var(--nh-space-2);min-width:var(--nh-size-key);min-height:var(--nh-size-key);padding:0 var(--nh-space-4);border-radius:var(--nh-radius-sm);background:var(--nh-color-key-face);box-shadow:var(--nh-elevation-rest);cursor:pointer;border:0;font-weight:700;transition:transform 80ms ease-out;display:inline-flex;position:relative}.nh-key:active,.nh-key[data-pressed]{box-shadow:var(--nh-elevation-pressed);transform:scale(.98)}.nh-key[aria-pressed=true],.nh-key[aria-checked=true],.nh-key[data-state=on]{box-shadow:var(--nh-elevation-on);color:var(--nh-color-accent-text)}.nh-key[data-variant=primary]{background:var(--nh-color-primary-action);color:var(--nh-color-on-accent)}.nh-key-icon{width:var(--nh-size-icon);height:var(--nh-size-icon);flex:none}.nh-switch{width:60px;height:var(--nh-size-key);cursor:pointer;background:0 0;border:0;padding:0;display:inline-block;position:relative}.nh-switch:before{content:\"\";border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-pill);background:var(--nh-color-surface-sunk);box-shadow:var(--nh-elevation-well);position:absolute;inset:8px 0}.nh-switch-thumb{border-radius:var(--nh-radius-round);background:var(--nh-color-key-face);width:28px;height:28px;box-shadow:var(--nh-elevation-rest-sm);transition:transform .14s ease-out;position:absolute;top:8px;left:0}.nh-switch[aria-checked=true]:before,.nh-switch[data-state=on]:before{background:var(--nh-color-accent-soft);box-shadow:var(--nh-elevation-on)}.nh-switch[aria-checked=true] .nh-switch-thumb,.nh-switch[data-state=on] .nh-switch-thumb{background:var(--nh-color-primary-action);box-shadow:var(--nh-elevation-rest-sm);transform:translate(32px)}.nh-slider{width:100%;min-height:var(--nh-size-key);cursor:pointer;touch-action:none;display:block;position:relative}.nh-slider-track{left:0;right:0;top:calc(50% - var(--nh-size-range-height) / 2);height:var(--nh-size-range-height);border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-pill);background:var(--nh-color-surface-sunk);box-shadow:var(--nh-elevation-well);position:absolute;overflow:hidden}.nh-slider-fill{width:calc(14px + (100% - 28px) * var(--nh-value) / 100);border-radius:var(--nh-radius-pill);background:var(--nh-color-accent);position:absolute;inset:0 auto 0 0}.nh-slider[data-steps] .nh-slider-track:after{content:\"\";background:repeating-linear-gradient(to right, transparent 0, transparent calc(100% / var(--nh-steps) - 1px), var(--nh-color-line) calc(100% / var(--nh-steps) - 1px), var(--nh-color-line) calc(100% / var(--nh-steps)));opacity:.6;position:absolute;inset:0}.nh-slider-thumb{top:calc(50% - 14px);left:calc((100% - 28px) * var(--nh-value) / 100);border-radius:var(--nh-radius-round);background:var(--nh-color-key-face);width:28px;height:28px;box-shadow:var(--nh-elevation-rest);position:absolute}.nh-slider[data-dragging] .nh-slider-thumb{box-shadow:var(--nh-elevation-pressed)}.nh-slider[data-state=error] .nh-slider-fill{background:var(--nh-color-danger)}.nh-scale{gap:var(--nh-space-1);padding:var(--nh-space-1);border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-sm);background:var(--nh-color-surface-sunk);box-shadow:var(--nh-elevation-well);display:flex}.nh-scale-step{min-width:var(--nh-size-key);min-height:var(--nh-size-key);padding:0 var(--nh-space-2);border-radius:var(--nh-radius-sm);background:var(--nh-color-key-face);box-shadow:var(--nh-elevation-rest-sm);cursor:pointer;font-family:var(--nh-font-mono);border:0;flex:1 1 0;font-weight:700}.nh-scale-step:active{box-shadow:var(--nh-elevation-pressed)}.nh-scale-step[aria-checked=true],.nh-scale-step[data-state=on]{box-shadow:var(--nh-elevation-on);color:var(--nh-color-accent-text)}.nh-dial{border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-round);background:var(--nh-color-surface-sunk);width:128px;height:128px;box-shadow:var(--nh-elevation-well);cursor:pointer;touch-action:none;place-items:center;display:grid;position:relative}.nh-dial-arc{border-radius:var(--nh-radius-round);background:conic-gradient(from 225deg, var(--nh-color-accent) calc(var(--nh-value) * 2.7deg), transparent 0);-webkit-mask:radial-gradient(farthest-side, transparent calc(100% - 8px), var(--nh-color-ink) calc(100% - 8px));-webkit-mask:radial-gradient(farthest-side, transparent calc(100% - 8px), var(--nh-color-ink) calc(100% - 8px));mask:radial-gradient(farthest-side, transparent calc(100% - 8px), var(--nh-color-ink) calc(100% - 8px));position:absolute;inset:6px}.nh-dial-knob{border-radius:var(--nh-radius-round);background:var(--nh-color-key-face);width:88px;height:88px;box-shadow:var(--nh-elevation-rest);transform:rotate(calc(-135deg + var(--nh-value) * 2.7deg));position:relative}.nh-dial-knob:after{content:\"\";border-radius:var(--nh-radius-pill);background:var(--nh-color-accent);width:6px;height:14px;position:absolute;top:8px;left:calc(50% - 3px)}.nh-dial-readout{pointer-events:none;font-family:var(--nh-font-mono);place-items:center;font-weight:700;display:grid;position:absolute;inset:0}.nh-dial[data-dragging] .nh-dial-knob{box-shadow:var(--nh-elevation-pressed)}.nh-key-group{gap:var(--nh-space-2);flex-wrap:wrap;display:flex}.nh-key-group>.nh-key{flex:1 1 0}.nh-key-group[data-case=many]{grid-template-columns:repeat(auto-fill,minmax(88px,1fr));display:grid}.nh-chip{min-height:var(--nh-size-key);cursor:pointer;background:0 0;border:0;align-items:center;padding:4px 2px;display:inline-flex}.nh-chip-body{align-items:center;gap:var(--nh-space-2);height:var(--nh-size-key-compact);padding:0 var(--nh-space-3);border-radius:var(--nh-radius-pill);background:var(--nh-color-key-face);box-shadow:var(--nh-elevation-rest-sm);font-size:var(--nh-type-state-size);font-weight:700;display:inline-flex}.nh-chip:active .nh-chip-body{box-shadow:var(--nh-elevation-pressed)}.nh-chip[data-tone=on]{color:var(--nh-color-accent-text)}.nh-chip[data-tone=alarm]{color:var(--nh-color-danger)}.nh-chip[data-tone=off],.nh-chip[data-tone=unavailable]{color:var(--nh-color-ink-muted)}.nh-dot{border-radius:var(--nh-radius-round);background:currentColor;flex:none;width:10px;height:10px;display:inline-block}[data-tone=off]>.nh-dot,[data-tone=off] .nh-dot{background:0 0;box-shadow:inset 0 0 0 2px}[data-tone=alarm]>.nh-dot,[data-tone=alarm] .nh-dot{border-radius:2px;transform:rotate(45deg)}[data-tone=unavailable]>.nh-dot,[data-tone=unavailable] .nh-dot{border-radius:0;height:2px}.nh-well{align-items:center;gap:var(--nh-space-2);min-height:var(--nh-size-key);padding:var(--nh-space-2) var(--nh-space-3);border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-sm);background:var(--nh-color-surface-sunk);box-shadow:var(--nh-elevation-well);display:flex;position:relative}.nh-well[data-tone=on]{color:var(--nh-color-accent-text)}.nh-well[data-tone=alarm]{color:var(--nh-color-danger)}.nh-well[data-tone=off],.nh-well[data-tone=unavailable]{color:var(--nh-color-ink-muted)}.nh-well-unit{color:var(--nh-color-ink-muted);margin-left:var(--nh-space-1)}.nh-swatch-row{align-items:center;gap:var(--nh-space-2);flex-wrap:wrap;display:flex}.nh-swatch{width:var(--nh-size-key);height:var(--nh-size-key);border-radius:var(--nh-radius-round);background:var(--nh-color-key-face);box-shadow:var(--nh-elevation-rest);cursor:pointer;border:0;padding:0;position:relative}.nh-swatch:before{content:\"\";border-radius:var(--nh-radius-round);background:var(--nh-swatch,var(--nh-color-accent));box-shadow:var(--nh-elevation-pressed);position:absolute;inset:8px}.nh-swatch[aria-checked=true],.nh-swatch[data-state=on]{box-shadow:var(--nh-elevation-on)}.nh-swatch-track{background:var(--nh-swatch-gradient,var(--nh-color-accent-soft))}.nh-sparkline{width:100%;min-height:56px;padding:var(--nh-space-2);border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-sm);background:var(--nh-color-surface-sunk);box-shadow:var(--nh-elevation-well);display:block}.nh-sparkline svg{width:100%;height:100%;display:block;overflow:visible}.nh-sparkline-line{fill:none;stroke:var(--nh-color-accent);stroke-width:2px;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}.nh-sparkline-end{fill:var(--nh-color-accent)}.nh-log{gap:var(--nh-space-1);padding:var(--nh-space-2) var(--nh-space-3);border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-sm);background:var(--nh-color-surface-sunk);box-shadow:var(--nh-elevation-well);margin:0;list-style:none;display:grid}.nh-log-item{align-items:center;gap:var(--nh-space-2);grid-template-columns:52px 14px 1fr;min-height:28px;display:grid}.nh-log-item[data-tone=on] .nh-dot{color:var(--nh-color-accent)}.nh-log-item[data-tone=alarm]{color:var(--nh-color-danger)}.nh-log-item[data-tone=off],.nh-log-item[data-tone=unavailable]{color:var(--nh-color-ink-muted)}.nh-frame{padding:var(--nh-space-1);border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-sm);background:var(--nh-color-surface-sunk);box-shadow:var(--nh-elevation-well);display:block}.nh-frame>img,.nh-frame>video{width:100%;aspect-ratio:var(--nh-aspect,16 / 9);object-fit:cover;border-radius:calc(var(--nh-radius-sm) - 4px);display:block}.nh-backdrop-frame{border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-sm);background:var(--nh-color-surface-sunk);min-height:96px;box-shadow:var(--nh-elevation-well);position:relative;overflow:hidden}.nh-backdrop-image{object-fit:cover;object-position:var(--nh-focus-x,50%) var(--nh-focus-y,50%);opacity:0;width:100%;height:100%;transition:opacity .2s ease-out;position:absolute;inset:0}.nh-backdrop-frame[data-status=ready] .nh-backdrop-image{opacity:1}.nh-backdrop-caption{align-items:center;gap:var(--nh-space-2);padding:var(--nh-space-2) var(--nh-space-3);background:var(--nh-color-scrim);color:var(--nh-color-ink);display:flex;position:absolute;inset:auto 0 0}.nh-backdrop-inner{padding:var(--nh-space-3);position:relative}.nh-keypad{gap:var(--nh-space-2);max-width:240px;display:grid}.nh-keypad-display{letter-spacing:.4em;font-family:var(--nh-font-mono);justify-content:center;font-weight:700}.nh-keypad-keys{gap:var(--nh-space-2);grid-template-columns:repeat(3,1fr);display:grid}.nh-confirm-hold{--nh-hold:0;--nh-hold-ms:.8s;justify-content:center;align-items:center;gap:var(--nh-space-2);min-width:var(--nh-size-key);min-height:var(--nh-size-key);padding:0 var(--nh-space-4);border-radius:var(--nh-radius-sm);background:var(--nh-color-key-face);box-shadow:var(--nh-elevation-rest);cursor:pointer;-webkit-user-select:none;user-select:none;border:0;font-weight:700;display:inline-flex;position:relative;overflow:hidden}.nh-confirm-hold:active,.nh-confirm-hold[data-holding]{box-shadow:var(--nh-elevation-pressed)}.nh-confirm-hold-fill{background:var(--nh-color-accent-soft);border-right:3px solid var(--nh-color-accent);transform-origin:0;transform:scaleX(calc(var(--nh-hold) / 100));pointer-events:none;position:absolute;inset:0}.nh-confirm-hold[data-holding] .nh-confirm-hold-fill{transition:transform var(--nh-hold-ms) linear}.nh-confirm-hold-label{position:relative}.nh-confirm-hold[data-state=error]{overflow:visible}@media (prefers-reduced-motion:reduce){.nh-confirm-hold[data-holding] .nh-confirm-hold-fill{transition:none}}";
// src/core/define.ts
function i(e, t) {
	return !customElements.get(e) && (customElements.define(e, t), !0);
}
var a = (e) => `nh-${e}`, o = (e, t) => `nh-${e}-${t}`, s = globalThis, c = s.ShadowRoot && (s.ShadyCSS === void 0 || s.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, l = Symbol(), u = /* @__PURE__ */ new WeakMap(), d = class {
	constructor(e, t, n) {
		if (this._$cssResult$ = !0, n !== l) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, t = this.t;
		if (c && e === void 0) {
			let n = t !== void 0 && t.length === 1;
			n && (e = u.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && u.set(t, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, ee = (e) => new d(typeof e == "string" ? e : e + "", void 0, l), f = (e, ...t) => new d(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, l), te = (e, t) => {
	if (c) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let n of t) {
		let t = document.createElement("style"), r = s.litNonce;
		r !== void 0 && t.setAttribute("nonce", r), t.textContent = n.cssText, e.appendChild(t);
	}
}, ne = c ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return ee(t);
})(e) : e, { is: re, defineProperty: ie, getOwnPropertyDescriptor: ae, getOwnPropertyNames: oe, getOwnPropertySymbols: se, getPrototypeOf: ce } = Object, p = globalThis, le = p.trustedTypes, ue = le ? le.emptyScript : "", de = p.reactiveElementPolyfillSupport, m = (e, t) => e, h = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? ue : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, g = (e, t) => !re(e, t), fe = {
	attribute: !0,
	type: String,
	converter: h,
	reflect: !1,
	useDefault: !1,
	hasChanged: g
};
Symbol.metadata ??= Symbol("metadata"), p.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var _ = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = fe) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && ie(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = ae(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? fe;
	}
	static _$Ei() {
		if (this.hasOwnProperty(m("elementProperties"))) return;
		let e = ce(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(m("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(m("properties"))) {
			let e = this.properties, t = [...oe(e), ...se(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(ne(e));
		} else e !== void 0 && t.push(ne(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return te(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? h : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? h : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? g)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
_.elementStyles = [], _.shadowRootOptions = { mode: "open" }, _[m("elementProperties")] = /* @__PURE__ */ new Map(), _[m("finalized")] = /* @__PURE__ */ new Map(), de?.({ ReactiveElement: _ }), (p.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var v = globalThis, pe = (e) => e, y = v.trustedTypes, me = y ? y.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, he = "$lit$", b = `lit$${Math.random().toFixed(9).slice(2)}$`, ge = "?" + b, _e = `<${ge}>`, x = document, S = () => x.createComment(""), C = (e) => e === null || typeof e != "object" && typeof e != "function", w = Array.isArray, ve = (e) => w(e) || typeof e?.[Symbol.iterator] == "function", T = "[ 	\n\f\r]", E = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ye = /-->/g, be = />/g, D = RegExp(`>|${T}(?:([^\\s"'>=/]+)(${T}*=${T}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), xe = /'/g, Se = /"/g, Ce = /^(?:script|style|textarea|title)$/i, O = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), k = Symbol.for("lit-noChange"), A = Symbol.for("lit-nothing"), we = /* @__PURE__ */ new WeakMap(), j = x.createTreeWalker(x, 129);
function Te(e, t) {
	if (!w(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return me === void 0 ? t : me.createHTML(t);
}
var Ee = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = E;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === E ? c[1] === "!--" ? o = ye : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = D) : (Ce.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = D) : o = be : o === D ? c[0] === ">" ? (o = i ?? E, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? D : c[3] === "\"" ? Se : xe) : o === Se || o === xe ? o = D : o === ye || o === be ? o = E : (o = D, i = void 0);
		let d = o === D && e[t + 1].startsWith("/>") ? " " : "";
		a += o === E ? n + _e : l >= 0 ? (r.push(s), n.slice(0, l) + he + n.slice(l) + b + d) : n + b + (l === -2 ? t : d);
	}
	return [Te(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, M = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = Ee(t, n);
		if (this.el = e.createElement(l, r), j.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = j.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(he)) {
					let t = u[o++], n = i.getAttribute(e).split(b), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? Oe : r[1] === "?" ? ke : r[1] === "@" ? Ae : F
					}), i.removeAttribute(e);
				} else e.startsWith(b) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (Ce.test(i.tagName)) {
					let e = i.textContent.split(b), t = e.length - 1;
					if (t > 0) {
						i.textContent = y ? y.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], S()), j.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], S());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ge) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(b, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += b.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = x.createElement("template");
		return n.innerHTML = e, n;
	}
};
function N(e, t, n = e, r) {
	if (t === k) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = C(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = N(e, i._$AS(e, t.values), i, r)), t;
}
var De = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? x).importNode(t, !0);
		j.currentNode = r;
		let i = j.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new P(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new je(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = j.nextNode(), a++);
		}
		return j.currentNode = x, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, P = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = N(this, e, t), C(e) ? e === A || e == null || e === "" ? (this._$AH !== A && this._$AR(), this._$AH = A) : e !== this._$AH && e !== k && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ve(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== A && C(this._$AH) ? this._$AA.nextSibling.data = e : this.T(x.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = M.createElement(Te(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new De(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = we.get(e.strings);
		return t === void 0 && we.set(e.strings, t = new M(e)), t;
	}
	k(t) {
		w(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(S()), this.O(S()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = pe(e).nextSibling;
			pe(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, F = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = A, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = A;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = N(this, e, t, 0), a = !C(e) || e !== this._$AH && e !== k, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = N(this, r[n + o], t, o), s === k && (s = this._$AH[o]), a ||= !C(s) || s !== this._$AH[o], s === A ? e = A : e !== A && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, Oe = class extends F {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === A ? void 0 : e;
	}
}, ke = class extends F {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== A);
	}
}, Ae = class extends F {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = N(this, e, t, 0) ?? A) === k) return;
		let n = this._$AH, r = e === A && n !== A || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== A && (n === A || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, je = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		N(this, e);
	}
};
(0, v.litHtmlPolyfillSupport)?.(M, P), (v.litHtmlVersions ??= []).push("3.3.3");
var Me = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new P(t.insertBefore(S(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, I = globalThis, L = class extends _ {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Me(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return k;
	}
};
L._$litElement$ = !0, L.finalized = !0, I.litElementHydrateSupport?.({ LitElement: L }), (0, I.litElementPolyfillSupport)?.({ LitElement: L }), (I.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/property.js
var Ne = {
	attribute: !0,
	type: String,
	converter: h,
	reflect: !1,
	hasChanged: g
}, Pe = (e = Ne, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e, !0, n);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
function R(e) {
	return (t, n) => typeof n == "object" ? Pe(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function z(e) {
	return R({
		...e,
		state: !0,
		attribute: !1
	});
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/decorate.js
function B(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// styles/neumorphic/parts/confirm-hold.ts
var V = class extends L {
	constructor(...e) {
		super(...e), this.label = "", this.holdMs = 800, this.state = "off", this.holding = !1, this.keyDown = (e) => {
			e.key !== " " && e.key !== "Enter" || e.repeat || (e.preventDefault(), this.begin());
		}, this.keyUp = (e) => {
			(e.key === " " || e.key === "Enter") && this.cancel();
		};
	}
	createRenderRoot() {
		return this;
	}
	disconnectedCallback() {
		this.cancel(), super.disconnectedCallback();
	}
	begin() {
		this.holding || this.state === "unavailable" || this.state === "pending" || (this.holding = !0, this.timer = setTimeout(() => {
			this.timer = void 0, this.holding = !1, this.dispatchEvent(new CustomEvent("nh-confirmed", {
				bubbles: !0,
				composed: !0
			}));
		}, this.holdMs));
	}
	cancel() {
		this.timer && clearTimeout(this.timer), this.timer = void 0, this.holding = !1;
	}
	render() {
		return O`<button
      class="nh-confirm-hold"
      type="button"
      style=${`--nh-hold: ${this.holding ? 100 : 0}; --nh-hold-ms: ${this.holdMs}ms;`}
      data-state=${this.state}
      ?data-holding=${this.holding}
      aria-label=${this.label || A}
      aria-busy=${this.state === "pending" ? "true" : A}
      ?disabled=${this.state === "unavailable"}
      @pointerdown=${() => this.begin()}
      @pointerup=${() => this.cancel()}
      @pointerleave=${() => this.cancel()}
      @pointercancel=${() => this.cancel()}
      @contextmenu=${(e) => e.preventDefault()}
      @keydown=${this.keyDown}
      @keyup=${this.keyUp}
      @blur=${() => this.cancel()}
    >
      <span class="nh-confirm-hold-fill"></span>
      <span class="nh-confirm-hold-label">${this.label}</span>
    </button>`;
	}
};
B([R()], V.prototype, "label", void 0), B([R({
	type: Number,
	attribute: "hold-ms"
})], V.prototype, "holdMs", void 0), B([R({ reflect: !0 })], V.prototype, "state", void 0), B([z()], V.prototype, "holding", void 0);
// styles/neumorphic/parts/range.ts
var H = (e, t, n) => Math.min(n, Math.max(t, e)), Fe = (e, t) => t.max === t.min ? 0 : H((e - t.min) / (t.max - t.min), 0, 1);
function U(e, t) {
	if (t.steps?.length) return t.steps.reduce((t, n) => Math.abs(n - e) < Math.abs(t - e) ? n : t, t.steps[0]);
	let n = t.step > 0 ? t.step : 1, r = Math.round((H(e, t.min, t.max) - t.min) / n), i = (String(n).split(".")[1] ?? "").length;
	return H(Number((t.min + r * n).toFixed(i)), t.min, t.max);
}
var Ie = (e, t) => U(t.min + H(e, 0, 1) * (t.max - t.min), t);
function W(e, t, n) {
	if (n.steps?.length) {
		let r = [...n.steps].sort((e, t) => e - t);
		return r[H(r.indexOf(U(e, n)) + t, 0, r.length - 1)];
	}
	return U(e + t * (n.step > 0 ? n.step : 1), n);
}
function Le(e, t, n) {
	switch (e) {
		case "ArrowRight":
		case "ArrowUp": return W(t, 1, n);
		case "ArrowLeft":
		case "ArrowDown": return W(t, -1, n);
		case "PageUp": return W(t, 10, n);
		case "PageDown": return W(t, -10, n);
		case "Home": return U(n.min, n);
		case "End": return U(n.max, n);
		default: return;
	}
}
function Re(e, t) {
	let n = 0, r, i, a = () => {
		if (r = void 0, !i) return;
		let t = i;
		i = void 0, n = Date.now(), e(...t);
	}, o = (...e) => {
		i = e;
		let o = t - (Date.now() - n);
		o <= 0 ? a() : r ||= setTimeout(a, o);
	};
	return o.flush = () => {
		r && clearTimeout(r), a();
	}, o.cancel = () => {
		r && clearTimeout(r), r = void 0, i = void 0;
	}, o;
}
var G = class extends L {
	constructor(...e) {
		super(...e), this.value = 0, this.min = 0, this.max = 100, this.step = 1, this.label = "", this.valueText = "", this.state = "on", this.dragging = !1, this.emit = Re((e) => this.fire("nh-change", e), 150), this.down = (e) => {
			this.state !== "unavailable" && (this.dragging = !0, e.currentTarget.setPointerCapture?.(e.pointerId), this.move(this.at(e), !1));
		}, this.moveEv = (e) => {
			this.dragging && this.move(this.at(e), !1);
		}, this.up = (e) => {
			this.dragging && (this.dragging = !1, this.move(this.at(e), !0));
		}, this.key = (e) => {
			let t = Le(e.key, U(this.value, this.range), this.range);
			t !== void 0 && (e.preventDefault(), this.move(t, !0));
		};
	}
	createRenderRoot() {
		return this;
	}
	get range() {
		return {
			min: this.min,
			max: this.max,
			step: this.step,
			steps: this.steps
		};
	}
	fire(e, t) {
		this.dispatchEvent(new CustomEvent(e, {
			detail: { value: t },
			bubbles: !0,
			composed: !0
		}));
	}
	move(e, t) {
		(e !== this.value || t) && (this.value = e, this.fire("nh-input", e), this.emit(e), t && this.emit.flush());
	}
	at(e) {
		let t = this.querySelector(".nh-slider-track").getBoundingClientRect(), n = Math.max(1, t.width - 28);
		return Ie((e.clientX - t.left - 14) / n, this.range);
	}
	render() {
		let e = Fe(this.value, this.range) * 100, t = this.steps?.length;
		return O`<div
      class="nh-slider"
      style=${`--nh-value: ${e};${t ? ` --nh-steps: ${t};` : ""}`}
      data-state=${this.state}
      ?data-steps=${!!t}
      ?data-dragging=${this.dragging}
      role="slider"
      tabindex=${this.state === "unavailable" ? -1 : 0}
      aria-label=${this.label || A}
      aria-valuemin=${this.min}
      aria-valuemax=${this.max}
      aria-valuenow=${this.value}
      aria-valuetext=${this.valueText || A}
      aria-orientation="horizontal"
      aria-disabled=${this.state === "unavailable" ? "true" : A}
      aria-busy=${this.state === "pending" ? "true" : A}
      @pointerdown=${this.down}
      @pointermove=${this.moveEv}
      @pointerup=${this.up}
      @pointercancel=${this.up}
      @keydown=${this.key}
    >
      <div class="nh-slider-track"><div class="nh-slider-fill"></div></div>
      <div class="nh-slider-thumb"></div>
    </div>`;
	}
};
B([R({ type: Number })], G.prototype, "value", void 0), B([R({ type: Number })], G.prototype, "min", void 0), B([R({ type: Number })], G.prototype, "max", void 0), B([R({ type: Number })], G.prototype, "step", void 0), B([R({ attribute: !1 })], G.prototype, "steps", void 0), B([R()], G.prototype, "label", void 0), B([R({ attribute: "value-text" })], G.prototype, "valueText", void 0), B([R({ reflect: !0 })], G.prototype, "state", void 0), B([z()], G.prototype, "dragging", void 0);
// styles/neumorphic/parts/dial.ts
var K = 270;
function ze(e, t) {
	let n = ((Math.atan2(e, -t) * 180 / Math.PI + 360) % 360 + K / 2) % 360;
	return n <= K ? n / K : +(n - K < 45);
}
var q = class extends L {
	constructor(...e) {
		super(...e), this.value = 0, this.min = 0, this.max = 100, this.step = 1, this.label = "", this.unit = "", this.valueText = "", this.state = "on", this.dragging = !1, this.emit = Re((e) => this.fire("nh-change", e), 150), this.down = (e) => {
			this.state !== "unavailable" && (this.dragging = !0, e.currentTarget.setPointerCapture?.(e.pointerId), this.move(this.at(e), !1));
		}, this.moveEv = (e) => {
			this.dragging && this.move(this.at(e), !1);
		}, this.up = (e) => {
			this.dragging && (this.dragging = !1, this.move(this.at(e), !0));
		}, this.key = (e) => {
			let t = Le(e.key, U(this.value, this.range), this.range);
			t !== void 0 && (e.preventDefault(), this.move(t, !0));
		};
	}
	createRenderRoot() {
		return this;
	}
	get range() {
		return {
			min: this.min,
			max: this.max,
			step: this.step
		};
	}
	fire(e, t) {
		this.dispatchEvent(new CustomEvent(e, {
			detail: { value: t },
			bubbles: !0,
			composed: !0
		}));
	}
	move(e, t) {
		(e !== this.value || t) && (this.value = e, this.fire("nh-input", e), this.emit(e), t && this.emit.flush());
	}
	at(e) {
		let t = this.querySelector(".nh-dial").getBoundingClientRect();
		return Ie(ze(e.clientX - (t.left + t.width / 2), e.clientY - (t.top + t.height / 2)), this.range);
	}
	render() {
		return O`<div
      class="nh-dial"
      style=${`--nh-value: ${Fe(this.value, this.range) * 100};`}
      data-state=${this.state}
      ?data-dragging=${this.dragging}
      role="slider"
      tabindex=${this.state === "unavailable" ? -1 : 0}
      aria-label=${this.label || A}
      aria-valuemin=${this.min}
      aria-valuemax=${this.max}
      aria-valuenow=${this.value}
      aria-valuetext=${this.valueText || `${this.value}${this.unit ? ` ${this.unit}` : ""}`}
      aria-disabled=${this.state === "unavailable" ? "true" : A}
      aria-busy=${this.state === "pending" ? "true" : A}
      @pointerdown=${this.down}
      @pointermove=${this.moveEv}
      @pointerup=${this.up}
      @pointercancel=${this.up}
      @keydown=${this.key}
    >
      <div class="nh-dial-arc"></div>
      <div class="nh-dial-knob"></div>
      <div class="nh-dial-readout nh-numeral">${this.value}${this.unit}</div>
    </div>`;
	}
};
B([R({ type: Number })], q.prototype, "value", void 0), B([R({ type: Number })], q.prototype, "current", void 0), B([R({ type: Number })], q.prototype, "min", void 0), B([R({ type: Number })], q.prototype, "max", void 0), B([R({ type: Number })], q.prototype, "step", void 0), B([R()], q.prototype, "label", void 0), B([R()], q.prototype, "unit", void 0), B([R({ attribute: "value-text" })], q.prototype, "valueText", void 0), B([R({ reflect: !0 })], q.prototype, "state", void 0), B([z()], q.prototype, "dragging", void 0);
// styles/neumorphic/parts/keypad.ts
var J = class extends L {
	constructor(...e) {
		super(...e), this.labels = {
			clear: "",
			enter: "",
			display: ""
		}, this.state = "on", this.count = 0, this.code = "";
	}
	createRenderRoot() {
		return this;
	}
	disconnectedCallback() {
		this.reset(), super.disconnectedCallback();
	}
	reset() {
		this.code = "", this.count = 0;
	}
	add(e) {
		this.state !== "unavailable" && this.state !== "pending" && (this.code += e, this.count = this.code.length, this.length && this.code.length >= this.length && this.submit());
	}
	submit() {
		if (!this.code) return;
		let e = this.code;
		this.reset(), this.dispatchEvent(new CustomEvent("nh-submit", {
			detail: { code: e },
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		let e = "•".repeat(this.count);
		return O`<div class="nh-keypad" data-state=${this.state} aria-busy=${this.state === "pending" ? "true" : A}>
      <div class="nh-well nh-keypad-display" role="status" aria-label=${this.labels.display || A}>${e || O`&nbsp;`}</div>
      <div class="nh-keypad-keys">
        ${[
			"1",
			"2",
			"3",
			"4",
			"5",
			"6",
			"7",
			"8",
			"9"
		].map((e) => O`<button class="nh-key" type="button" @click=${() => this.add(e)}>${e}</button>`)}
        <button class="nh-key" type="button" aria-label=${this.labels.clear || A} @click=${() => this.reset()}>⌫</button>
        <button class="nh-key" type="button" @click=${() => this.add("0")}>0</button>
        <button class="nh-key" data-variant="primary" type="button" aria-label=${this.labels.enter || A} @click=${() => this.submit()}>↵</button>
      </div>
    </div>`;
	}
};
B([R({ type: Number })], J.prototype, "length", void 0), B([R({ attribute: !1 })], J.prototype, "labels", void 0), B([R({ reflect: !0 })], J.prototype, "state", void 0), B([z()], J.prototype, "count", void 0);
// styles/neumorphic/parts/index.ts
function Be() {
	i(o("neumorphic", "slider"), G), i(o("neumorphic", "dial"), q), i(o("neumorphic", "confirm-hold"), V), i(o("neumorphic", "keypad"), J);
}
// styles/neumorphic/index.ts
var Ve = /* @__PURE__ */ t({ default: () => He });
Be();
var He = {
	id: "neumorphic",
	css: `${n}\n${r}`,
	compositions: {}
}, Ue = (e) => ({
	available: e.available ?? !0,
	pending: e.pending ?? !1,
	confirm: e.confirm ?? "none"
}), We = (e) => ({
	...Ue(e),
	kind: "toggle",
	case: "default",
	on: e.on,
	toggle: e.toggle
}), Ge = (e) => ({
	...Ue(e),
	kind: "state",
	case: "default",
	text: e.text,
	tone: e.tone
});
// src/cards/dev-test/logic.ts
function Ke(e, t) {
	let n = t.entity ? e.states[t.entity] : void 0, r = !n || n.state === "unavailable" || n.state === "unknown", i = !r && n.state === "on", a = t.entity ?? "", o = a.split(".")[0] ?? "";
	return {
		state: r ? "unavailable" : i ? "on" : "off",
		title: t.name ?? t.label ?? n?.attributes.friendly_name ?? (a || "NH"),
		power: We({
			on: i,
			available: !r,
			toggle: () => void e.callService?.(o, "toggle", { entity_id: a })
		}),
		status: Ge({
			text: r ? "unavailable" : n.state,
			tone: r ? "unavailable" : i ? "on" : "off",
			available: !r
		})
	};
}
// src/cards/index.ts
var qe = [{
	name: "dev-test",
	internal: !0,
	schema: [{
		name: "label",
		kind: "string"
	}],
	watched: (e) => e.entity ? [e.entity] : [],
	logic: Ke,
	stubConfig: () => ({
		entity: "light.example",
		label: "NH test card"
	})
}], Je = (e) => qe.find((t) => t.name === e), Ye = {
	$comment: "Card catalogue: which styles each card exists in. \"*\" = every style in styles/ (except _template). A list = card EXCLUSIVE to those styles (CLAUDE.md §12). Each card's logic stays shared in src/cards/<card>/; the listed styles must have styles/<style>/cards/<card>.ts.",
	version: 1,
	"@req": "ARC-019, STY-017",
	cards: {
		"entity-tile": {
			name: "Entity Tile",
			styles: "*"
		},
		light: {
			name: "Light",
			styles: "*"
		},
		cover: {
			name: "Cover",
			styles: "*"
		},
		fan: {
			name: "Fan",
			styles: "*"
		},
		climate: {
			name: "Climate",
			styles: "*"
		},
		"action-button": {
			name: "Action Button",
			styles: "*"
		},
		metric: {
			name: "Metric",
			styles: "*"
		},
		media: {
			name: "Media",
			styles: "*"
		},
		camera: {
			name: "Camera",
			styles: "*"
		},
		"alarm-panel": {
			name: "Alarm Panel (Combivox)",
			styles: "*"
		},
		timeline: {
			name: "Timeline",
			styles: "*"
		},
		"alert-banner": {
			name: "Alert Banner",
			styles: "*"
		},
		presence: {
			name: "Presence",
			styles: "*"
		},
		"energy-flow": {
			name: "Energy Flow",
			styles: "*"
		},
		"room-summary": {
			name: "Room Summary",
			styles: "*"
		},
		appliance: {
			name: "Appliance (oven)",
			styles: "*"
		}
	}
}, Xe = {
	tap: "tap_action",
	hold: "hold_action",
	double_tap: "double_tap_action"
};
function Ze(e, t) {
	return e[Xe[t]] ?? { action: t === "tap" ? "more-info" : "none" };
}
var Qe = (e) => !!e && e !== "none";
function $e(e, t, n, r = {}) {
	return Ze(t, n).action === "none" ? "none" : Qe(t.confirm) && !r.confirmed ? "needs-confirm" : (e.dispatchEvent(new CustomEvent("hass-action", {
		bubbles: !0,
		composed: !0,
		detail: {
			config: t,
			action: n
		}
	})), "fired");
}
// src/core/backdrop.ts
var et = 1280, tt = {
	x: 50,
	y: 50
};
function nt(e) {
	let t = Math.max(1, Math.round(e.width * e.dpr)), n = Math.max(1, Math.round(e.height * e.dpr)), r = Math.min(1, et / Math.max(t, n));
	return {
		width: Math.max(1, Math.round(t * r)),
		height: Math.max(1, Math.round(n * r))
	};
}
function rt(e, t) {
	let n = Math.max(t.width, t.height), r = [
		256,
		512,
		1024
	].find((e) => e >= n) ?? 1024;
	return e.replace(/^(\/api\/image\/serve\/[^/]+)\/(?:original|\d+x\d+)$/, `$1/${r}x${r}`);
}
function it(e, t) {
	return e.image ? {
		source: "image",
		url: e.image
	} : e.entity ? {
		source: "entity",
		url: t.states[e.entity]?.attributes.entity_picture || void 0
	} : {
		source: "area",
		url: (e.area ? t.areas?.[e.area] : void 0)?.picture || void 0
	};
}
function at(e, t, n, r = {}) {
	if (!e) return;
	let { source: i, url: a } = it(e, t), o = {
		kind: "backdrop",
		case: "default",
		source: i,
		focus: e.focus ?? tt,
		refresh: i === "entity" ? e.refresh ?? 0 : 0
	};
	return a ? {
		...o,
		src: rt(a, nt(n)),
		status: r.loaded ? "ready" : "loading"
	} : {
		...o,
		status: "missing"
	};
}
// src/core/fonts.ts
var ot = "https://fonts.googleapis.com/css2", st = /^family=[A-Za-z0-9+:;@.,=&-]+$/, ct = 600, lt = (e) => e.trim().replace(/^(["'])(.*)\1$/, "$2").trim();
function ut(e) {
	let t = lt(e ?? "");
	if (!(!t || t.toLowerCase() === "none" || t.length > ct || !st.test(t))) return `${ot}?${t}${/(^|&)display=/.test(t) ? "" : "&display=swap"}`;
}
function dt(e) {
	return (Array.isArray(e) ? e : [e]).map((e) => e.trim()).filter(Boolean).map((e) => e.startsWith("family=") ? e : `family=${e.replace(/\s+/g, "+")}`).join("&");
}
function ft(e, t) {
	let n = e.trim();
	return /[,"']/.test(n) ? n : t === "mono" ? `"${n}", ui-monospace, "SF Mono", Menlo, monospace` : `"${n}", ui-sans-serif, system-ui, sans-serif`;
}
function pt(e) {
	if (e === void 0) return { vars: {} };
	if (e === "system") return { vars: { "--nh-font-google-custom": "none" } };
	if (typeof e != "object" || !e || Array.isArray(e)) return {
		vars: {},
		error: "font must be \"system\" or an object with sans, mono, google"
	};
	let t = {};
	for (let n of ["sans", "mono"]) {
		let r = e[n];
		if (r !== void 0) {
			if (typeof r != "string" || !r.trim()) return {
				vars: {},
				error: `font.${n} must be a font family or stack`
			};
			t[`--nh-font-${n}-custom`] = ft(r, n);
		}
	}
	let n = e.google;
	if (n === !1) t["--nh-font-google-custom"] = "none";
	else if (n !== void 0) {
		let e = typeof n == "string" || Array.isArray(n) ? dt(n) : "";
		if (!ut(e)) return {
			vars: {},
			error: "font.google must be Google family names or a family=… query"
		};
		t["--nh-font-google-custom"] = JSON.stringify(e);
	}
	return { vars: t };
}
function mt(e, t) {
	for (let t of [
		"--nh-font-sans-custom",
		"--nh-font-mono-custom",
		"--nh-font-google-custom"
	]) e.style.removeProperty(t);
	let { vars: n, error: r } = pt(t);
	for (let [t, r] of Object.entries(n)) e.style.setProperty(t, r);
	return r;
}
function ht(e, t = document) {
	let n = ut(getComputedStyle(e).getPropertyValue("--nh-font-google"));
	if (!n) return;
	let r = t.head;
	if (!r || [...r.querySelectorAll("link[data-nh-fonts]")].some((e) => e.getAttribute("href") === n)) return n;
	let i = t.createElement("link");
	return i.rel = "stylesheet", i.href = n, i.setAttribute("data-nh-fonts", ""), r.appendChild(i), n;
}
// i18n/en.json
var gt = {
	"state.on": "on",
	"state.off": "off",
	"state.pending": "updating…",
	"state.unavailable": "unavailable",
	"error.card_not_available": "card not available for {style}",
	"error.composition_missing": "composition missing for {style}",
	"confirm.hold": "hold to confirm",
	"error.no_style": "no style available",
	"error.invalid_config": "invalid configuration: {message}",
	"error.render": "card error: {message}",
	"panel.empty": "The layout has no views yet"
}, _t = {
	"state.on": "acceso",
	"state.off": "spento",
	"state.pending": "in aggiornamento…",
	"state.unavailable": "non disponibile",
	"error.card_not_available": "card non disponibile per {style}",
	"error.composition_missing": "composizione mancante per {style}",
	"confirm.hold": "tieni premuto per confermare",
	"error.no_style": "nessuno stile disponibile",
	"error.invalid_config": "configurazione non valida: {message}",
	"error.render": "errore della card: {message}",
	"panel.empty": "Il layout non ha ancora viste"
}, vt = {
	"state.on": "encendido",
	"state.off": "apagado",
	"state.pending": "actualizando…",
	"state.unavailable": "no disponible",
	"error.card_not_available": "tarjeta no disponible para {style}",
	"error.composition_missing": "falta la composición para {style}",
	"confirm.hold": "mantén pulsado para confirmar",
	"error.no_style": "ningún estilo disponible",
	"error.invalid_config": "configuración no válida: {message}",
	"error.render": "error de la tarjeta: {message}",
	"panel.empty": "El diseño aún no tiene vistas"
}, yt = {
	"state.on": "an",
	"state.off": "aus",
	"state.pending": "wird aktualisiert…",
	"state.unavailable": "nicht verfügbar",
	"error.card_not_available": "Karte für {style} nicht verfügbar",
	"error.composition_missing": "Komposition für {style} fehlt",
	"confirm.hold": "zum Bestätigen gedrückt halten",
	"error.no_style": "kein Stil verfügbar",
	"error.invalid_config": "ungültige Konfiguration: {message}",
	"error.render": "Fehler der Karte: {message}",
	"panel.empty": "Das Layout hat noch keine Ansichten"
}, bt = {
	"state.on": "allumé",
	"state.off": "éteint",
	"state.pending": "mise à jour…",
	"state.unavailable": "indisponible",
	"error.card_not_available": "carte non disponible pour {style}",
	"error.composition_missing": "composition manquante pour {style}",
	"confirm.hold": "maintenez pour confirmer",
	"error.no_style": "aucun style disponible",
	"error.invalid_config": "configuration invalide : {message}",
	"error.render": "erreur de la carte : {message}",
	"panel.empty": "La mise en page n'a pas encore de vues"
}, xt = [
	"en",
	"it",
	"es",
	"de",
	"fr"
], St = {
	en: gt,
	it: _t,
	es: vt,
	de: yt,
	fr: bt
};
function Y(e) {
	let t = (e?.locale?.language ?? e?.language ?? "en").toLowerCase().split(/[-_]/)[0];
	return xt.includes(t) ? t : "en";
}
function Ct(e) {
	return (t, n) => {
		let r = St[e][t] ?? St.en[t] ?? t;
		return n ? r.replace(/\{(\w+)\}/g, (e, t) => t in n ? String(n[t]) : e) : r;
	};
}
var wt = (e) => Ct(Y(e)), Tt = [
	{
		name: "entity",
		kind: "entity"
	},
	{
		name: "entities",
		kind: "entities"
	},
	{
		name: "name",
		kind: "string"
	},
	{
		name: "icon",
		kind: "string"
	},
	{
		name: "size",
		kind: "select",
		options: [
			"s",
			"m",
			"l"
		]
	},
	{
		name: "material",
		kind: "string"
	},
	{
		name: "frame",
		kind: "select",
		options: ["default", "none"]
	},
	{
		name: "background",
		kind: "background"
	},
	{
		name: "tap_action",
		kind: "action"
	},
	{
		name: "hold_action",
		kind: "action"
	},
	{
		name: "double_tap_action",
		kind: "action"
	},
	{
		name: "confirm",
		kind: "select",
		options: [
			"none",
			"tap",
			"hold",
			"pin"
		]
	}
], X = (e) => typeof e == "object" && !!e && !Array.isArray(e);
function Et(e) {
	if (e === void 0 || e === !1) return;
	if (!X(e)) return "background: expected an object or false";
	let t = [
		"image",
		"entity",
		"area"
	].filter((t) => e[t] !== void 0);
	if (t.length !== 1) return "background: exactly one of image, entity or area is required";
	for (let n of t) if (typeof e[n] != "string" || e[n] === "") return `background.${n}: expected a non-empty string`;
	if (e.focus !== void 0) {
		let t = e.focus;
		if (!(X(t) && [t.x, t.y].every((e) => typeof e == "number" && e >= 0 && e <= 100))) return "background.focus: x and y must be numbers from 0 to 100";
	}
	if (e.refresh !== void 0) {
		if (e.entity === void 0) return "background.refresh: only allowed with entity";
		let t = e.refresh;
		if (typeof t != "number" || !(t === 0 || t >= 10)) return "background.refresh: must be 0 or at least 10 seconds";
	}
	let n = Object.keys(e).filter((e) => ![
		"image",
		"entity",
		"area",
		"focus",
		"refresh"
	].includes(e));
	if (n.length) return `background: unknown field ${n[0]}`;
}
function Dt(e, t) {
	if (t === void 0) return e.required ? `${e.name}: required` : void 0;
	switch (e.kind) {
		case "string":
		case "entity": return typeof t == "string" ? void 0 : `${e.name}: expected a string`;
		case "entities": return Array.isArray(t) && t.every((e) => typeof e == "string") ? void 0 : `${e.name}: expected a list of entity ids`;
		case "select": return typeof t == "string" && (e.options ?? []).includes(t) ? void 0 : `${e.name}: expected one of ${(e.options ?? []).join(", ")}`;
		case "boolean": return typeof t == "boolean" ? void 0 : `${e.name}: expected true or false`;
		case "number": return typeof t == "number" ? void 0 : `${e.name}: expected a number`;
		case "action": return X(t) && typeof t.action == "string" ? void 0 : `${e.name}: expected an object with an action`;
		case "background": return Et(t);
	}
}
function Ot(e, t = []) {
	if (!X(e)) return {
		ok: !1,
		message: "config: expected an object"
	};
	let n = [...Tt, ...t];
	for (let t of n) {
		let n = Dt(t, e[t.name]);
		if (n) return {
			ok: !1,
			message: n
		};
	}
	let r = /* @__PURE__ */ new Set(["type", ...n.map((e) => e.name)]), i = Object.keys(e).find((e) => !r.has(e));
	return i ? {
		ok: !1,
		message: `${i}: unknown field`
	} : {
		ok: !0,
		config: e
	};
}
function kt(e = []) {
	return [...Tt, ...e].filter((e) => e.kind !== "background" && e.kind !== "action").map((e) => {
		let t = {
			name: e.name,
			required: !!e.required
		};
		switch (e.kind) {
			case "entity": return {
				...t,
				selector: { entity: {} }
			};
			case "entities": return {
				...t,
				selector: { entity: { multiple: !0 } }
			};
			case "select": return {
				...t,
				selector: { select: {
					options: [...e.options ?? []],
					mode: "dropdown"
				} }
			};
			case "boolean": return {
				...t,
				selector: { boolean: {} }
			};
			case "number": return {
				...t,
				selector: { number: { mode: "box" } }
			};
			default: return {
				...t,
				selector: { text: {} }
			};
		}
	});
}
// src/core/style.ts
var Z = /* @__PURE__ */ new Map();
function At(e) {
	Z.set(e.id, e);
}
var jt = (e) => Z.get(e), Mt = () => [...Z.values()].sort((e, t) => e.id.localeCompare(t.id));
function Nt(e) {
	let t = e?.themes, n = t?.theme, r = n ? t?.themes?.[n]?.["nh-material"] : void 0;
	return typeof r == "string" && r ? r : void 0;
}
function Pt({ card: e, layout: t, hass: n }) {
	return e || t || Nt(n) || Mt()[0]?.id;
}
var Q = (e) => e?.themes?.darkMode ? "dark" : "light";
// src/core/card-element.ts
function Ft(e, t) {
	if (e.internal) return !0;
	let n = Ye.cards[e.name];
	return n ? n.styles === "*" || n.styles.includes(t) : !1;
}
var It = class extends L {
	static {
		this.properties = {
			hass: { attribute: !1 },
			_config: { state: !0 }
		};
	}
	static {
		this.styles = f`
    :host { display: block; }
    .nh-error { padding: var(--nh-space-4, 8px); color: var(--nh-color-danger, var(--error-color)); font: inherit; }
  `;
	}
	get definition() {
		return this.constructor.definition;
	}
	setConfig(e) {
		let t = Ot(e, this.definition.schema);
		t.ok ? (this._config = t.config, this.configError = void 0) : (this._config = void 0, this.configError = t.message), this.requestUpdate();
	}
	get config() {
		return this._config;
	}
	set config(e) {
		this.setConfig(e);
	}
	shouldUpdate(e) {
		if (!this.hasUpdated || [...e.keys()].some((e) => e !== "hass")) return !0;
		let t = e.get("hass"), n = this.hass;
		return !t || !n || !this._config || Y(t) !== Y(n) || Q(t) !== Q(n) || t.themes?.theme !== n.themes?.theme || t.areas !== n.areas && this._config.background ? !0 : this.definition.watched(this._config).some((e) => t.states[e] !== n.states[e]);
	}
	render() {
		let e = this.hass, t = wt(e), n = (e) => (this.setAttribute("data-state", "error"), O`<div class="nh-error" role="alert" data-error=${e.kind}>${t(this.errorKey(e.kind), e.params)}</div>`);
		if (this.configError) return n({
			kind: "invalid_config",
			params: { message: this.configError }
		});
		if (!this._config || !e) return O`${A}`;
		try {
			let r = this._config, i = Pt({
				card: r.material,
				layout: this.layoutMaterial,
				hass: e
			}), a = i ? jt(i) : void 0;
			if (!a) return n({ kind: "no_style" });
			if (!Ft(this.definition, a.id)) return n({
				kind: "not_available",
				params: { style: a.id }
			});
			let o = a.compositions[this.definition.name];
			if (!o) return n({
				kind: "composition_missing",
				params: { style: a.id }
			});
			let s = this.definition.logic(e, r), c = r.frame ?? "default", l = r.size ?? "m", u = Q(e);
			this.setAttribute("data-state", s.state), this.setAttribute("data-mode", u), this.setAttribute("data-frame", c);
			let d = {
				config: r,
				hass: e,
				t,
				state: s.state,
				size: l,
				frame: c,
				mode: u,
				backdrop: at(r.background, e, {
					width: this.clientWidth || 320,
					height: this.clientHeight || 180,
					dpr: globalThis.devicePixelRatio || 1
				}),
				act: (e, t) => $e(this, r, e, t)
			};
			return O`${a.css ? O`<style>${ee(a.css)}</style>` : A}<div class="nh-root" data-material=${a.id} data-frame=${c} data-mode=${u} data-state=${s.state} data-size=${l}>${o(s, d)}</div>`;
		} catch (e) {
			return n({
				kind: "render",
				params: { message: e instanceof Error ? e.message : String(e) }
			});
		}
	}
	updated(e) {
		super.updated(e);
		let t = `${this._config?.material}|${this.layoutMaterial}|${this.hass?.themes?.theme}`;
		t !== this.fontKey && this._config && (this.fontKey = t, ht(this));
	}
	errorKey(e) {
		return {
			invalid_config: "error.invalid_config",
			no_style: "error.no_style",
			not_available: "error.card_not_available",
			composition_missing: "error.composition_missing",
			render: "error.render"
		}[e];
	}
};
function Lt(e, t = It) {
	let n = class extends t {
		static {
			this.definition = e;
		}
	};
	return i(a(e.name), n), n;
}
// hosts/lovelace/base-card.ts
var Rt = {
	s: {
		columns: 6,
		rows: 2,
		min_columns: 3,
		min_rows: 1
	},
	m: {
		columns: 6,
		rows: 3,
		min_columns: 3,
		min_rows: 2
	},
	l: {
		columns: 12,
		rows: 5,
		min_columns: 6,
		min_rows: 3
	}
}, zt = class extends It {
	static {
		this.styles = [It.styles, f`
      :host([data-frame="none"]) {
        --ha-card-border-width: 0;
        --ha-card-background: transparent;
        --ha-card-box-shadow: none;
      }
    `];
	}
	static getStubConfig(e) {
		let t = this.definition;
		return {
			type: `custom:nh-${t.name}`,
			...t.stubConfig?.(e ?? { states: {} }) ?? {}
		};
	}
	static getConfigElement() {
		return document.createElement("nh-editor");
	}
	getCardSize() {
		return Rt[this.config?.size ?? "m"].rows;
	}
	getGridOptions() {
		return Rt[this.config?.size ?? "m"];
	}
};
function Bt(e, t) {
	window.customCards = window.customCards ?? [];
	let n = `nh-${e}`;
	window.customCards.some((e) => e.type === n) || window.customCards.push({
		type: n,
		name: t,
		preview: !1
	});
}
// hosts/lovelace/editor.ts
var Vt = class extends L {
	constructor(...e) {
		super(...e), this.changed = (e) => {
			this.dispatchEvent(new CustomEvent("config-changed", {
				detail: { config: e.detail.value },
				bubbles: !0,
				composed: !0
			}));
		};
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			_config: { state: !0 }
		};
	}
	setConfig(e) {
		this._config = e, this.requestUpdate();
	}
	render() {
		let e = Je(String(this._config?.type ?? "").replace(/^custom:nh-/, "").replace(/^nh-/, ""));
		return !this._config || !e ? O`${A}` : O`<ha-form .hass=${this.hass} .data=${this._config} .schema=${kt(e.schema)} .computeLabel=${(e) => e.name} @value-changed=${this.changed}></ha-form>`;
	}
}, Ht = Symbol.for(""), Ut = (e) => {
	if (e?.r === Ht) return e?._$litStatic$;
}, Wt = (e) => ({
	_$litStatic$: e,
	r: Ht
}), Gt = /* @__PURE__ */ new Map(), Kt = ((e) => (t, ...n) => {
	let r = n.length, i, a, o = [], s = [], c, l = 0, u = !1;
	for (; l < r;) {
		for (c = t[l]; l < r && (a = n[l], (i = Ut(a)) !== void 0);) c += i + t[++l], u = !0;
		l !== r && s.push(a), o.push(c), l++;
	}
	if (l === r && o.push(t[r]), u) {
		let e = o.join("$$lit$$");
		(t = Gt.get(e)) === void 0 && (o.raw = o, Gt.set(e, t = o)), n = s;
	}
	return e(t, ...n);
})(O), qt = [
	"sun",
	"mon",
	"tue",
	"wed",
	"thu",
	"fri",
	"sat"
], Jt = (e) => e === void 0 ? void 0 : Array.isArray(e) ? e : [e];
function Yt(e, t) {
	if (t === void 0) return;
	if (typeof t == "number") return t;
	let n = Number(e.states[t]?.state ?? t);
	return Number.isFinite(n) ? n : void 0;
}
function Xt(e) {
	let [t = 0, n = 0, r = 0] = e.split(":").map(Number);
	return t * 3600 + n * 60 + r;
}
function $(e, t) {
	switch (e.condition) {
		case "state": {
			let n = t.hass.states[e.entity]?.state;
			if (n === void 0) return !1;
			let r = Jt(e.state), i = Jt(e.state_not);
			return (!r || r.includes(n)) && (!i || !i.includes(n));
		}
		case "numeric_state": {
			let n = t.hass.states[e.entity]?.state, r = n === void 0 ? NaN : Number(n);
			if (!Number.isFinite(r)) return !1;
			let i = Yt(t.hass, e.above), a = Yt(t.hass, e.below);
			return (i === void 0 || r > i) && (a === void 0 || r < a);
		}
		case "user": return !!t.hass.user && e.users.includes(t.hass.user.id);
		case "screen": return (t.matchMedia ?? ((e) => typeof window < "u" && window.matchMedia ? window.matchMedia(e).matches : !1))(e.media_query);
		case "time": {
			let n = t.now ?? /* @__PURE__ */ new Date();
			if (e.weekday && !e.weekday.includes(qt[n.getDay()])) return !1;
			let r = n.getHours() * 3600 + n.getMinutes() * 60 + n.getSeconds(), i = e.after === void 0 ? void 0 : Xt(e.after), a = e.before === void 0 ? void 0 : Xt(e.before);
			return i !== void 0 && a !== void 0 && i > a ? r >= i || r < a : (i === void 0 || r >= i) && (a === void 0 || r < a);
		}
		case "and": return e.conditions.every((e) => $(e, t));
		case "or": return e.conditions.some((e) => $(e, t));
		case "not": return !e.conditions.some((e) => $(e, t));
		default: return !1;
	}
}
function Zt(e, t) {
	return !e || (Array.isArray(e) ? e : [e]).every((e) => $(e, t));
}
// hosts/panel/nh-panel.ts
var Qt = /^nh-[a-z0-9-]+$/, $t = class extends L {
	constructor(...e) {
		super(...e), this.narrow = !1;
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			narrow: { type: Boolean },
			panel: { attribute: !1 },
			_view: { state: !0 }
		};
	}
	static {
		this.styles = f`
    :host { display: block; min-height: 100%; background: var(--nh-color-ground, var(--primary-background-color)); color: var(--primary-text-color); }
    nav { display: flex; gap: var(--nh-space-4, 8px); padding: var(--nh-space-4, 8px); flex-wrap: wrap; }
    .slots { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: var(--nh-space-6, 16px); padding: var(--nh-space-6, 16px); }
  `;
	}
	willUpdate() {
		let e = mt(this, this.layout.font);
		e && console.warn(`[nh] layout font ignored: ${e}`);
	}
	get layout() {
		return this.panel?.config?.layout ?? {};
	}
	titleOf(e) {
		let t = this.hass?.locale?.language ?? this.hass?.language ?? "en";
		return typeof e.title == "string" ? e.title : e.title?.[t.split("-")[0] ?? "en"] ?? e.title?.en ?? e.id;
	}
	render() {
		let e = this.hass;
		if (!e) return O`${A}`;
		let t = wt(e), n = { hass: e }, r = (this.layout.views ?? []).filter((e) => Zt(e.visible, n));
		if (!r.length) return O`<p class="empty">${t("panel.empty")}</p>`;
		let i = r.find((e) => e.id === this._view) ?? r[0], a = (i.slots ?? []).filter((e) => Qt.test(e.card) && Zt(e.visible, n));
		return O`
      <nav>${r.map((e) => O`<button ?aria-current=${e.id === i.id} @click=${() => this._view = e.id}>${this.titleOf(e)}</button>`)}</nav>
      <div class="slots">${a.map((t) => this.mount(t, e))}</div>
    `;
	}
	mount(e, t) {
		let { card: n, visible: r, ...i } = e, a = Wt(n);
		return Kt`<${a} .hass=${t} .layoutMaterial=${this.layout.material} .config=${{
			type: `custom:${n}`,
			...i
		}}></${a}>`;
	}
}, en = /* #__PURE__ */ Object.assign({ "../styles/neumorphic/index.ts": Ve });
for (let e of Object.values(en)) At(e.default);
for (let e of qe) Lt(e, zt), Bt(e.name, e.name);
i("nh-editor", Vt), i("nh-panel", $t);
