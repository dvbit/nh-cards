// \0rolldown/runtime.js
var e = Object.defineProperty, t = (t, n) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n & 1 || e(r, Symbol.toStringTag, { value: "Module" }), n & 2 ? r : Object.preventExtensions(r);
}, n = ":host,.nh-root{--nh-style:neumorphic;--nh-font-sans:var(--nh-font-sans-custom,\"Space Mono\", ui-monospace, \"SF Mono\", Menlo, monospace);--nh-font-mono:var(--nh-font-mono-custom,\"JetBrains Mono\", ui-monospace, \"SF Mono\", Menlo, monospace);--nh-font-google:var(--nh-font-google-custom,\"family=Space+Mono:wght@400;700&family=JetBrains+Mono:wght@400;700\");--nh-type-hero-size:28px;--nh-type-hero-line-height:32px;--nh-type-hero-weight:700;--nh-type-hero-letter-spacing:-.01em;--nh-type-title-size:16px;--nh-type-title-line-height:24px;--nh-type-title-weight:700;--nh-type-title-letter-spacing:0;--nh-type-body-size:14px;--nh-type-body-line-height:22px;--nh-type-body-weight:400;--nh-type-body-letter-spacing:0;--nh-type-label-size:12px;--nh-type-label-line-height:16px;--nh-type-label-weight:700;--nh-type-label-letter-spacing:.12em;--nh-type-state-size:13px;--nh-type-state-line-height:20px;--nh-type-state-weight:700;--nh-type-state-letter-spacing:0;--nh-type-numeral-size:13px;--nh-type-numeral-line-height:20px;--nh-type-numeral-weight:400;--nh-type-numeral-letter-spacing:0;--nh-space-1:4px;--nh-space-2:8px;--nh-space-3:12px;--nh-space-4:16px;--nh-space-5:24px;--nh-radius-sm:10px;--nh-radius-tile:16px;--nh-radius-pill:9999px;--nh-radius-round:50%;--nh-size-key:44px;--nh-size-key-compact:36px;--nh-size-icon:20px;--nh-size-range-height:16px;--nh-size-compact-below:200px;--nh-size-tile-border:0;--nh-behavior-icon-on:same;--nh-behavior-unavailable-opacity:.5;--nh-behavior-backdrop-treatment:framed;--nh-color-ground:#e7e5e4;--nh-color-surface:#e7e5e4;--nh-color-surface-sunk:#e7e5e4;--nh-color-line:#78716c;--nh-color-key-face:#e7e5e4;--nh-color-ink:#1e2938;--nh-color-ink-muted:#4b5563;--nh-color-accent:#066;--nh-color-accent-soft:#00666624;--nh-color-accent-text:#066;--nh-color-on-accent:#f1f2f5;--nh-color-primary-action:#066;--nh-color-danger:#c4003a;--nh-color-scrim:#e7e5e4cc;--nh-elevation-tile:-4px -4px 8px #fffc, 4px 4px 8px #78716c4d;--nh-elevation-rest:-2px -2px 4px #fffc, 2px 2px 4px #78716c4d;--nh-elevation-rest-sm:-1px -1px 3px #fffc, 1px 1px 3px #78716c4d;--nh-elevation-pressed:inset -1px -1px 3px #fffc, inset 2px 2px 4px #78716c4d;--nh-elevation-well:inset -3px -3px 6px #fffc, inset 3px 3px 6px #78716c4d;--nh-elevation-on:inset -6px -6px 12px #fffc, inset 6px 6px 12px #78716c4d}:host([data-mode=dark]),.nh-root[data-mode=dark]{--nh-color-ground:#23272e;--nh-color-surface:#23272e;--nh-color-surface-sunk:#23272e;--nh-color-line:#8a837e;--nh-color-key-face:#23272e;--nh-color-ink:#e7e5e4;--nh-color-ink-muted:#b0a9a4;--nh-color-accent:#4fd1c5;--nh-color-accent-soft:#4fd1c524;--nh-color-accent-text:#4fd1c5;--nh-color-on-accent:#062626;--nh-color-primary-action:#4fd1c5;--nh-color-danger:#ff7a97;--nh-color-scrim:#23272ecc;--nh-elevation-tile:-4px -4px 8px #ffffff0d, 4px 4px 8px #00000080;--nh-elevation-rest:-2px -2px 4px #ffffff0d, 2px 2px 4px #00000080;--nh-elevation-rest-sm:-1px -1px 3px #ffffff0d, 1px 1px 3px #00000080;--nh-elevation-pressed:inset -1px -1px 3px #ffffff0d, inset 2px 2px 4px #00000080;--nh-elevation-well:inset -3px -3px 6px #ffffff0d, inset 3px 3px 6px #00000080;--nh-elevation-on:inset -6px -6px 12px #ffffff0d, inset 6px 6px 12px #00000080}", r = ".nh-root{background:var(--nh-color-ground);color:var(--nh-color-ink);font-family:var(--nh-font-sans);font-size:var(--nh-type-body-size);line-height:var(--nh-type-body-line-height);box-sizing:border-box}.nh-root *,.nh-root :before,.nh-root :after{box-sizing:border-box}.nh-label{font-family:var(--nh-font-mono);font-size:var(--nh-type-label-size);line-height:var(--nh-type-label-line-height);font-weight:var(--nh-type-label-weight);letter-spacing:var(--nh-type-label-letter-spacing);text-transform:uppercase;color:var(--nh-color-ink-muted)}.nh-title{font-size:var(--nh-type-title-size);line-height:var(--nh-type-title-line-height);font-weight:var(--nh-type-title-weight);letter-spacing:var(--nh-type-title-letter-spacing)}.nh-hero{font-size:var(--nh-type-hero-size);line-height:var(--nh-type-hero-line-height);font-weight:var(--nh-type-hero-weight);letter-spacing:var(--nh-type-hero-letter-spacing)}.nh-numeral{font-family:var(--nh-font-mono);font-size:var(--nh-type-numeral-size);line-height:var(--nh-type-numeral-line-height);font-weight:var(--nh-type-numeral-weight);font-variant-numeric:tabular-nums}.nh-state-text{font-size:var(--nh-type-state-size);line-height:var(--nh-type-state-line-height);font-weight:var(--nh-type-state-weight)}.nh-tile{padding:var(--nh-space-4);border:var(--nh-size-tile-border) solid var(--nh-color-line);border-radius:var(--nh-radius-tile);background:var(--nh-color-surface);box-shadow:var(--nh-elevation-tile);position:relative}[data-frame=none] .nh-tile{box-shadow:none;background:0 0;border:0}nh-neumorphic-slider,nh-neumorphic-dial,nh-neumorphic-confirm-hold,nh-neumorphic-keypad{display:block}nh-neumorphic-confirm-hold{display:inline-block}.nh-key,.nh-switch,.nh-slider,.nh-scale-step,.nh-dial,.nh-chip,.nh-swatch,.nh-confirm-hold{-webkit-tap-highlight-color:transparent;touch-action:manipulation;font:inherit;color:inherit}.nh-key:focus-visible,.nh-switch:focus-visible,.nh-slider:focus-visible,.nh-scale-step:focus-visible,.nh-dial:focus-visible,.nh-chip:focus-visible,.nh-swatch:focus-visible,.nh-confirm-hold:focus-visible{outline:2px solid var(--nh-color-accent);outline-offset:3px}@keyframes nh-pulse{0%,to{opacity:1}50%{opacity:.55}}[data-state=pending]{cursor:progress;animation:1.2s ease-in-out infinite nh-pulse}[data-state=unavailable]{opacity:var(--nh-behavior-unavailable-opacity);pointer-events:none;cursor:not-allowed}[data-state=error]{color:var(--nh-color-danger)}.nh-key[data-state=error]:after,.nh-switch[data-state=error]:after,.nh-well[data-state=error]:after,.nh-confirm-hold[data-state=error]:after{content:\"!\";border-radius:var(--nh-radius-round);background:var(--nh-color-danger);width:16px;height:16px;color:var(--nh-color-surface);font-family:var(--nh-font-mono);place-items:center;font-size:11px;font-weight:700;line-height:1;display:grid;position:absolute;top:-4px;right:-4px}@media (prefers-reduced-motion:reduce){[data-state=pending]{opacity:.7;animation:none}.nh-switch-thumb,.nh-key,.nh-backdrop-image,.nh-slider-thumb{transition:none}}.nh-key{justify-content:center;align-items:center;gap:var(--nh-space-2);min-width:var(--nh-size-key);min-height:var(--nh-size-key);padding:0 var(--nh-space-4);border-radius:var(--nh-radius-sm);background:var(--nh-color-key-face);box-shadow:var(--nh-elevation-rest);cursor:pointer;border:0;font-weight:700;transition:transform 80ms ease-out;display:inline-flex;position:relative}.nh-key:active,.nh-key[data-pressed]{box-shadow:var(--nh-elevation-pressed);transform:scale(.98)}.nh-key[aria-pressed=true],.nh-key[aria-checked=true],.nh-key[data-state=on]{box-shadow:var(--nh-elevation-on);color:var(--nh-color-accent-text)}.nh-key[data-variant=primary]{background:var(--nh-color-primary-action);color:var(--nh-color-on-accent)}.nh-key-icon{width:var(--nh-size-icon);height:var(--nh-size-icon);flex:none}.nh-switch{width:60px;height:var(--nh-size-key);cursor:pointer;background:0 0;border:0;padding:0;display:inline-block;position:relative}.nh-switch:before{content:\"\";border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-pill);background:var(--nh-color-surface-sunk);box-shadow:var(--nh-elevation-well);position:absolute;inset:8px 0}.nh-switch-thumb{border-radius:var(--nh-radius-round);background:var(--nh-color-key-face);width:28px;height:28px;box-shadow:var(--nh-elevation-rest-sm);transition:transform .14s ease-out;position:absolute;top:8px;left:0}.nh-switch[aria-checked=true]:before,.nh-switch[data-state=on]:before{background:var(--nh-color-accent-soft);box-shadow:var(--nh-elevation-on)}.nh-switch[aria-checked=true] .nh-switch-thumb,.nh-switch[data-state=on] .nh-switch-thumb{background:var(--nh-color-primary-action);box-shadow:var(--nh-elevation-rest-sm);transform:translate(32px)}.nh-slider{width:100%;min-height:var(--nh-size-key);cursor:pointer;touch-action:none;display:block;position:relative}.nh-slider-track{left:0;right:0;top:calc(50% - var(--nh-size-range-height) / 2);height:var(--nh-size-range-height);border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-pill);background:var(--nh-color-surface-sunk);box-shadow:var(--nh-elevation-well);position:absolute;overflow:hidden}.nh-slider-fill{width:calc(14px + (100% - 28px) * var(--nh-value) / 100);border-radius:var(--nh-radius-pill);background:var(--nh-color-accent);position:absolute;inset:0 auto 0 0}.nh-slider[data-steps] .nh-slider-track:after{content:\"\";background:repeating-linear-gradient(to right, transparent 0, transparent calc(100% / var(--nh-steps) - 1px), var(--nh-color-line) calc(100% / var(--nh-steps) - 1px), var(--nh-color-line) calc(100% / var(--nh-steps)));opacity:.6;position:absolute;inset:0}.nh-slider-thumb{top:calc(50% - 14px);left:calc((100% - 28px) * var(--nh-value) / 100);border-radius:var(--nh-radius-round);background:var(--nh-color-key-face);width:28px;height:28px;box-shadow:var(--nh-elevation-rest);position:absolute}.nh-slider[data-dragging] .nh-slider-thumb{box-shadow:var(--nh-elevation-pressed)}.nh-slider[data-state=error] .nh-slider-fill{background:var(--nh-color-danger)}.nh-scale{gap:var(--nh-space-1);padding:var(--nh-space-1);border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-sm);background:var(--nh-color-surface-sunk);box-shadow:var(--nh-elevation-well);display:flex}.nh-scale-step{min-width:var(--nh-size-key);min-height:var(--nh-size-key);padding:0 var(--nh-space-2);border-radius:var(--nh-radius-sm);background:var(--nh-color-key-face);box-shadow:var(--nh-elevation-rest-sm);cursor:pointer;font-family:var(--nh-font-mono);border:0;flex:1 1 0;font-weight:700}.nh-scale-step:active{box-shadow:var(--nh-elevation-pressed)}.nh-scale-step[aria-checked=true],.nh-scale-step[data-state=on]{box-shadow:var(--nh-elevation-on);color:var(--nh-color-accent-text)}.nh-dial{border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-round);background:var(--nh-color-surface-sunk);width:128px;height:128px;box-shadow:var(--nh-elevation-well);cursor:pointer;touch-action:none;place-items:center;display:grid;position:relative}.nh-dial-arc{border-radius:var(--nh-radius-round);background:conic-gradient(from 225deg, var(--nh-color-accent) calc(var(--nh-value) * 2.7deg), transparent 0);-webkit-mask:radial-gradient(farthest-side, transparent calc(100% - 8px), var(--nh-color-ink) calc(100% - 8px));-webkit-mask:radial-gradient(farthest-side, transparent calc(100% - 8px), var(--nh-color-ink) calc(100% - 8px));mask:radial-gradient(farthest-side, transparent calc(100% - 8px), var(--nh-color-ink) calc(100% - 8px));position:absolute;inset:6px}.nh-dial-knob{border-radius:var(--nh-radius-round);background:var(--nh-color-key-face);width:88px;height:88px;box-shadow:var(--nh-elevation-rest);transform:rotate(calc(-135deg + var(--nh-value) * 2.7deg));position:relative}.nh-dial-knob:after{content:\"\";border-radius:var(--nh-radius-pill);background:var(--nh-color-accent);width:6px;height:14px;position:absolute;top:8px;left:calc(50% - 3px)}.nh-dial-readout{pointer-events:none;font-family:var(--nh-font-mono);place-items:center;font-weight:700;display:grid;position:absolute;inset:0}.nh-dial[data-dragging] .nh-dial-knob{box-shadow:var(--nh-elevation-pressed)}.nh-key-group{gap:var(--nh-space-2);flex-wrap:wrap;display:flex}.nh-key-group>.nh-key{flex:1 1 0}.nh-key-group[data-case=many]{grid-template-columns:repeat(auto-fill,minmax(88px,1fr));display:grid}.nh-chip{min-height:var(--nh-size-key);cursor:pointer;background:0 0;border:0;align-items:center;padding:4px 2px;display:inline-flex}.nh-chip-body{align-items:center;gap:var(--nh-space-2);height:var(--nh-size-key-compact);padding:0 var(--nh-space-3);border-radius:var(--nh-radius-pill);background:var(--nh-color-key-face);box-shadow:var(--nh-elevation-rest-sm);font-size:var(--nh-type-state-size);font-weight:700;display:inline-flex}.nh-chip:active .nh-chip-body{box-shadow:var(--nh-elevation-pressed)}.nh-chip[data-tone=on]{color:var(--nh-color-accent-text)}.nh-chip[data-tone=alarm]{color:var(--nh-color-danger)}.nh-chip[data-tone=off],.nh-chip[data-tone=unavailable]{color:var(--nh-color-ink-muted)}.nh-dot{border-radius:var(--nh-radius-round);background:currentColor;flex:none;width:10px;height:10px;display:inline-block}[data-tone=off]>.nh-dot,[data-tone=off] .nh-dot{background:0 0;box-shadow:inset 0 0 0 2px}[data-tone=alarm]>.nh-dot,[data-tone=alarm] .nh-dot{border-radius:2px;transform:rotate(45deg)}[data-tone=unavailable]>.nh-dot,[data-tone=unavailable] .nh-dot{border-radius:0;height:2px}.nh-well{align-items:center;gap:var(--nh-space-2);min-height:var(--nh-size-key);padding:var(--nh-space-2) var(--nh-space-3);border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-sm);background:var(--nh-color-surface-sunk);box-shadow:var(--nh-elevation-well);display:flex;position:relative}.nh-well[data-tone=on]{color:var(--nh-color-accent-text)}.nh-well[data-tone=alarm]{color:var(--nh-color-danger)}.nh-well[data-tone=off],.nh-well[data-tone=unavailable]{color:var(--nh-color-ink-muted)}.nh-well-unit{color:var(--nh-color-ink-muted);margin-left:var(--nh-space-1)}.nh-swatch-row{align-items:center;gap:var(--nh-space-2);flex-wrap:wrap;display:flex}.nh-swatch{width:var(--nh-size-key);height:var(--nh-size-key);border-radius:var(--nh-radius-round);background:var(--nh-color-key-face);box-shadow:var(--nh-elevation-rest);cursor:pointer;border:0;padding:0;position:relative}.nh-swatch:before{content:\"\";border-radius:var(--nh-radius-round);border:1px solid var(--nh-color-line);background:var(--nh-swatch,var(--nh-color-accent));box-shadow:var(--nh-elevation-pressed);position:absolute;inset:8px}.nh-swatch[aria-checked=true],.nh-swatch[data-state=on]{box-shadow:var(--nh-elevation-on)}.nh-swatch-track{background:var(--nh-swatch-gradient,var(--nh-color-accent-soft))}.nh-sparkline{width:100%;min-height:56px;padding:var(--nh-space-2);border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-sm);background:var(--nh-color-surface-sunk);box-shadow:var(--nh-elevation-well);display:block}.nh-sparkline svg{width:100%;height:100%;display:block;overflow:visible}.nh-sparkline-line{fill:none;stroke:var(--nh-color-accent);stroke-width:2px;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}.nh-sparkline-end{fill:var(--nh-color-accent)}.nh-log{gap:var(--nh-space-1);padding:var(--nh-space-2) var(--nh-space-3);border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-sm);background:var(--nh-color-surface-sunk);box-shadow:var(--nh-elevation-well);margin:0;list-style:none;display:grid}.nh-log-item{align-items:center;gap:var(--nh-space-2);grid-template-columns:52px 14px 1fr;min-height:28px;display:grid}.nh-log-item[data-tone=on] .nh-dot{color:var(--nh-color-accent)}.nh-log-item[data-tone=alarm]{color:var(--nh-color-danger)}.nh-log-item[data-tone=off],.nh-log-item[data-tone=unavailable]{color:var(--nh-color-ink-muted)}.nh-frame{padding:var(--nh-space-1);border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-sm);background:var(--nh-color-surface-sunk);box-shadow:var(--nh-elevation-well);display:block}.nh-frame>img,.nh-frame>video{width:100%;aspect-ratio:var(--nh-aspect,16 / 9);object-fit:cover;border-radius:calc(var(--nh-radius-sm) - 4px);display:block}.nh-backdrop-frame{border:1px solid var(--nh-color-line);border-radius:var(--nh-radius-sm);background:var(--nh-color-surface-sunk);min-height:96px;box-shadow:var(--nh-elevation-well);position:relative;overflow:hidden}.nh-backdrop-image{object-fit:cover;object-position:var(--nh-focus-x,50%) var(--nh-focus-y,50%);opacity:0;width:100%;height:100%;transition:opacity .2s ease-out;position:absolute;inset:0}.nh-backdrop-frame[data-status=ready] .nh-backdrop-image{opacity:1}.nh-backdrop-caption{align-items:center;gap:var(--nh-space-2);padding:var(--nh-space-2) var(--nh-space-3);background:var(--nh-color-scrim);color:var(--nh-color-ink);display:flex;position:absolute;inset:auto 0 0}.nh-backdrop-inner{padding:var(--nh-space-3);position:relative}.nh-keypad{gap:var(--nh-space-2);max-width:240px;display:grid}.nh-keypad-display{letter-spacing:.4em;font-family:var(--nh-font-mono);justify-content:center;font-weight:700}.nh-keypad-keys{gap:var(--nh-space-2);grid-template-columns:repeat(3,1fr);display:grid}.nh-confirm-hold{--nh-hold:0;--nh-hold-ms:.8s;justify-content:center;align-items:center;gap:var(--nh-space-2);min-width:var(--nh-size-key);min-height:var(--nh-size-key);padding:0 var(--nh-space-4);border-radius:var(--nh-radius-sm);background:var(--nh-color-key-face);box-shadow:var(--nh-elevation-rest);cursor:pointer;-webkit-user-select:none;user-select:none;border:0;font-weight:700;display:inline-flex;position:relative;overflow:hidden}.nh-confirm-hold:active,.nh-confirm-hold[data-holding]{box-shadow:var(--nh-elevation-pressed)}.nh-confirm-hold-fill{background:var(--nh-color-accent-soft);border-right:3px solid var(--nh-color-accent);transform-origin:0;transform:scaleX(calc(var(--nh-hold) / 100));pointer-events:none;position:absolute;inset:0}.nh-confirm-hold[data-holding] .nh-confirm-hold-fill{transition:transform var(--nh-hold-ms) linear}.nh-confirm-hold-label{position:relative}.nh-confirm-hold[data-state=error]{overflow:visible}@media (prefers-reduced-motion:reduce){.nh-confirm-hold[data-holding] .nh-confirm-hold-fill{transition:none}}", i = ".et{gap:var(--nh-space-3);box-sizing:border-box;align-content:space-between;display:grid}.et[data-size=l]{min-height:208px}.et[data-size=l][data-keypad]{min-height:340px}.et-main{display:contents}.et[data-keypad] .et-main,.et-keypad{display:none}.et[data-keypad] .et-keypad{gap:var(--nh-space-3);display:grid}.et-head{align-items:center;gap:var(--nh-space-2);min-width:0;display:flex}.et-name{white-space:nowrap;text-overflow:ellipsis;flex:1;min-width:0;overflow:hidden}.et-foot{justify-content:space-between;align-items:center;gap:var(--nh-space-3);display:flex}.et-wide>.nh-confirm-hold,.et-wide>nh-neumorphic-confirm-hold,.et-wide>.nh-key{flex:1}.et-wide nh-neumorphic-confirm-hold .nh-confirm-hold{width:100%}.et-foot .nh-confirm-hold{white-space:nowrap}.et-icon{color:var(--nh-color-ink-muted)}.et[data-state=on] .et-icon{color:var(--nh-color-accent-text)}.et[data-state=error] .et-icon{color:var(--nh-color-danger)}.et[data-state=unavailable] .et-head,.et[data-state=unavailable] .et-icon,.et[data-state=unavailable] .et-hero{opacity:var(--nh-behavior-unavailable-opacity)}.et-hero{align-items:center;display:flex}.et-cap{padding:var(--nh-space-2);gap:var(--nh-space-1);display:grid}.et[data-size=m] .nh-backdrop-frame{min-height:96px}.et[data-size=l] .nh-backdrop-frame{min-height:150px}.nh-backdrop-caption .et-name{flex:1}", a = globalThis, o = a.ShadowRoot && (a.ShadyCSS === void 0 || a.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, s = Symbol(), c = /* @__PURE__ */ new WeakMap(), l = class {
	constructor(e, t, n) {
		if (this._$cssResult$ = !0, n !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, t = this.t;
		if (o && e === void 0) {
			let n = t !== void 0 && t.length === 1;
			n && (e = c.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && c.set(t, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, u = (e) => new l(typeof e == "string" ? e : e + "", void 0, s), d = (e, ...t) => new l(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, s), f = (e, t) => {
	if (o) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let n of t) {
		let t = document.createElement("style"), r = a.litNonce;
		r !== void 0 && t.setAttribute("nonce", r), t.textContent = n.cssText, e.appendChild(t);
	}
}, p = o ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return u(t);
})(e) : e, { is: m, defineProperty: h, getOwnPropertyDescriptor: g, getOwnPropertyNames: _, getOwnPropertySymbols: v, getPrototypeOf: y } = Object, b = globalThis, x = b.trustedTypes, ee = x ? x.emptyScript : "", S = b.reactiveElementPolyfillSupport, C = (e, t) => e, w = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? ee : null;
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
}, T = (e, t) => !m(e, t), te = {
	attribute: !0,
	type: String,
	converter: w,
	reflect: !1,
	useDefault: !1,
	hasChanged: T
};
Symbol.metadata ??= Symbol("metadata"), b.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var E = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = te) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && h(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = g(this.prototype, e) ?? {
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
		return this.elementProperties.get(e) ?? te;
	}
	static _$Ei() {
		if (this.hasOwnProperty(C("elementProperties"))) return;
		let e = y(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(C("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(C("properties"))) {
			let e = this.properties, t = [..._(e), ...v(e)];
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
			for (let e of n) t.unshift(p(e));
		} else e !== void 0 && t.push(p(e));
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
		return f(e, this.constructor.elementStyles), e;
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
			let i = (n.converter?.toAttribute === void 0 ? w : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? w : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? T)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
E.elementStyles = [], E.shadowRootOptions = { mode: "open" }, E[C("elementProperties")] = /* @__PURE__ */ new Map(), E[C("finalized")] = /* @__PURE__ */ new Map(), S?.({ ReactiveElement: E }), (b.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var ne = globalThis, re = (e) => e, D = ne.trustedTypes, O = D ? D.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, k = "$lit$", A = `lit$${Math.random().toFixed(9).slice(2)}$`, ie = "?" + A, ae = `<${ie}>`, j = document, M = () => j.createComment(""), N = (e) => e === null || typeof e != "object" && typeof e != "function", P = Array.isArray, oe = (e) => P(e) || typeof e?.[Symbol.iterator] == "function", F = "[ 	\n\f\r]", I = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, se = /-->/g, ce = />/g, L = RegExp(`>|${F}(?:([^\\s"'>=/]+)(${F}*=${F}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), le = /'/g, ue = /"/g, de = /^(?:script|style|textarea|title)$/i, fe = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), R = fe(1), z = fe(2), B = Symbol.for("lit-noChange"), V = Symbol.for("lit-nothing"), pe = /* @__PURE__ */ new WeakMap(), H = j.createTreeWalker(j, 129);
function me(e, t) {
	if (!P(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return O === void 0 ? t : O.createHTML(t);
}
var he = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = I;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === I ? c[1] === "!--" ? o = se : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = L) : (de.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = L) : o = ce : o === L ? c[0] === ">" ? (o = i ?? I, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? L : c[3] === "\"" ? ue : le) : o === ue || o === le ? o = L : o === se || o === ce ? o = I : (o = L, i = void 0);
		let d = o === L && e[t + 1].startsWith("/>") ? " " : "";
		a += o === I ? n + ae : l >= 0 ? (r.push(s), n.slice(0, l) + k + n.slice(l) + A + d) : n + A + (l === -2 ? t : d);
	}
	return [me(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, ge = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = he(t, n);
		if (this.el = e.createElement(l, r), H.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = H.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(k)) {
					let t = u[o++], n = i.getAttribute(e).split(A), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? be : r[1] === "?" ? xe : r[1] === "@" ? Se : ye
					}), i.removeAttribute(e);
				} else e.startsWith(A) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (de.test(i.tagName)) {
					let e = i.textContent.split(A), t = e.length - 1;
					if (t > 0) {
						i.textContent = D ? D.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], M()), H.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], M());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ie) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(A, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += A.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = j.createElement("template");
		return n.innerHTML = e, n;
	}
};
function U(e, t, n = e, r) {
	if (t === B) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = N(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = U(e, i._$AS(e, t.values), i, r)), t;
}
var _e = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? j).importNode(t, !0);
		H.currentNode = r;
		let i = H.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new ve(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Ce(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = H.nextNode(), a++);
		}
		return H.currentNode = j, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, ve = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = V, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = U(this, e, t), N(e) ? e === V || e == null || e === "" ? (this._$AH !== V && this._$AR(), this._$AH = V) : e !== this._$AH && e !== B && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? oe(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== V && N(this._$AH) ? this._$AA.nextSibling.data = e : this.T(j.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = ge.createElement(me(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new _e(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = pe.get(e.strings);
		return t === void 0 && pe.set(e.strings, t = new ge(e)), t;
	}
	k(t) {
		P(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(M()), this.O(M()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = re(e).nextSibling;
			re(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, ye = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = V, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = V;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = U(this, e, t, 0), a = !N(e) || e !== this._$AH && e !== B, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = U(this, r[n + o], t, o), s === B && (s = this._$AH[o]), a ||= !N(s) || s !== this._$AH[o], s === V ? e = V : e !== V && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === V ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, be = class extends ye {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === V ? void 0 : e;
	}
}, xe = class extends ye {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== V);
	}
}, Se = class extends ye {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = U(this, e, t, 0) ?? V) === B) return;
		let n = this._$AH, r = e === V && n !== V || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== V && (n === V || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, Ce = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		U(this, e);
	}
};
(0, ne.litHtmlPolyfillSupport)?.(ge, ve), (ne.litHtmlVersions ??= []).push("3.3.3");
var we = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new ve(t.insertBefore(M(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, Te = globalThis, W = class extends E {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = we(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return B;
	}
};
W._$litElement$ = !0, W.finalized = !0, Te.litElementHydrateSupport?.({ LitElement: W }), (0, Te.litElementPolyfillSupport)?.({ LitElement: W }), (Te.litElementVersions ??= []).push("4.2.2");
// node_modules/lit-html/directive.js
var Ee = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, De = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), Oe = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, ke = "important", Ae = " !" + ke, je = De(class extends Oe {
	constructor(e) {
		if (super(e), e.type !== Ee.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
	}
	render(e) {
		return Object.keys(e).reduce((t, n) => {
			let r = e[n];
			return r == null ? t : t + `${n = n.includes("-") ? n : n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${r};`;
		}, "");
	}
	update(e, [t]) {
		let { style: n } = e.element;
		if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
		for (let e of this.ft) t[e] ?? (this.ft.delete(e), e.includes("-") ? n.removeProperty(e) : n[e] = null);
		for (let e in t) {
			let r = t[e];
			if (r != null) {
				this.ft.add(e);
				let t = typeof r == "string" && r.endsWith(Ae);
				e.includes("-") || t ? n.setProperty(e, t ? r.slice(0, -11) : r, t ? ke : "") : n[e] = r;
			}
		}
		return B;
	}
}), Me = {
	tap: "tap_action",
	hold: "hold_action",
	double_tap: "double_tap_action"
};
function Ne(e, t) {
	return e[Me[t]] ?? { action: t === "tap" ? "more-info" : "none" };
}
var Pe = (e) => !!e && e !== "none";
function Fe(e, t, n, r = {}) {
	return Ne(t, n).action === "none" ? "none" : Pe(t.confirm) && !r.confirmed ? "needs-confirm" : (e.dispatchEvent(new CustomEvent("hass-action", {
		bubbles: !0,
		composed: !0,
		detail: {
			config: t,
			action: n
		}
	})), "fired");
}
var Ie = "button, a, input, select, textarea, [role=switch], [role=slider], [role=radio], [role=button], [data-nh-control]", Le = (e) => e.composedPath().some((t) => t instanceof Element && t !== e.currentTarget && t.matches(Ie));
function Re(e, t) {
	let n = /* @__PURE__ */ new WeakMap(), r = (e) => {
		let t = e.currentTarget, r = n.get(t);
		return r || n.set(t, r = { held: !1 }), r;
	}, i = (e) => {
		e.holdTimer && clearTimeout(e.holdTimer), e.holdTimer = void 0;
	}, a = (t) => Ne(e.config, t).action !== "none";
	return {
		onPointerDown: (t) => {
			if (Le(t) || !a("hold")) return;
			let n = r(t);
			n.held = !1, i(n), n.holdTimer = setTimeout(() => {
				n.holdTimer = void 0, n.held = !0, e.act("hold");
			}, 500);
		},
		onPointerUp: (e) => i(r(e)),
		onPointerCancel: (e) => {
			let t = r(e);
			i(t), t.held = !1;
		},
		onClick: (n) => {
			if (Le(n)) return;
			let i = r(n);
			i.held ? i.held = !1 : a("double_tap") ? i.tapTimer ? (clearTimeout(i.tapTimer), i.tapTimer = void 0, e.act("double_tap")) : i.tapTimer = setTimeout(() => {
				i.tapTimer = void 0, t();
			}, 250) : t();
		}
	};
}
// styles/neumorphic/cards/icons.ts
var G = (e) => R`<svg class="nh-key-icon et-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`, ze = {
	"mdi:lightbulb": () => G(z`<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>`),
	"mdi:lightbulb-outline": () => ze["mdi:lightbulb"](),
	"mdi:lock": () => G(z`<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>`),
	"mdi:lock-open-variant": () => G(z`<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>`),
	"mdi:toggle-switch": () => G(z`<rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="16" cy="12" r="2.5"/>`),
	"mdi:toggle-switch-outline": () => G(z`<rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="8" cy="12" r="2.5"/>`),
	"mdi:help-circle": () => G(z`<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>`)
};
function Be(e, t = {}) {
	let n = ze[e === "mdi:lock" && t.unlocked ? "mdi:lock-open-variant" : e];
	return n ? n() : typeof customElements < "u" && customElements.get("ha-icon") ? R`<ha-icon class="nh-key-icon et-icon" icon=${e} aria-hidden="true"></ha-icon>` : ze["mdi:help-circle"]();
}
// styles/neumorphic/cards/entity-tile.ts
var K = (e) => e && e[0].toUpperCase() + e.slice(1), Ve = (e) => e === "pending" || e === "unavailable" || e === "error" ? e : e === "on" ? "on" : "off", He = (e, t) => {
	let { t: n, size: r, state: i } = t, a = t.config.entity?.startsWith("lock.") ?? !1, o = e.power.confirm, s = a && i === "off", c = Be(e.icon, { unlocked: s }), l = R`<span class="nh-title et-name">${e.title}</span>`, u = i === "pending" || i === "unavailable" || i === "error" ? i : void 0, d = `${e.title}, ${e.status.text}`, f = () => {
		let s = i === "pending" ? "true" : void 0, c = e.power.available ? void 0 : "true";
		if (!a && (o === "none" || o === "tap")) return R`<button class="nh-switch" type="button" role="switch" aria-checked=${e.power.on ? "true" : "false"} data-state=${u ?? V}
        aria-busy=${s ?? V} aria-disabled=${c ?? V} aria-label=${d}
        @click=${() => {
			e.power.available && !e.power.pending && e.power.toggle();
		}}><span class="nh-switch-thumb"></span></button>`;
		if (o === "pin") {
			let i = r === "l" && e.keypad;
			return R`<button class="nh-key" type="button" aria-label=${n("confirm.enter_code")} aria-disabled=${c ?? V} data-state=${u ?? V}
        @click=${(n) => {
				if (!e.power.available) return;
				if (!i) {
					t.act("tap", { confirmed: !0 });
					return;
				}
				let r = n.currentTarget.closest(".et");
				r?.setAttribute("data-keypad", ""), queueMicrotask(() => r?.querySelector(".et-keypad .nh-key")?.focus());
			}}>${K(n("confirm.enter_code"))}</button>`;
		}
		let l = i !== "off", f = n(l ? "confirm.unlock" : "confirm.lock");
		return R`<nh-neumorphic-confirm-hold .label=${r === "s" ? n(l ? "confirm.unlock_short" : "confirm.lock_short") : K(f)} .state=${Ve(u ?? "off")} @nh-confirmed=${() => e.power.toggle()}></nh-neumorphic-confirm-hold>`;
	}, p = () => R`<div class="nh-well" data-tone=${e.status.tone}><span class="nh-dot"></span><span class="nh-state-text">${e.status.text}</span></div>`, m = (t) => t.status !== "ready" || !t.src ? R`<div class="nh-backdrop-frame" data-status=${t.status}><div class="nh-backdrop-inner"><div class="et-cap"><span class="nh-state-text">${e.title}</span><span class="nh-state-text">${e.status.text}</span></div></div></div>` : R`<div class="nh-backdrop-frame" data-status="ready" style=${je({
		"--nh-focus-x": `${t.focus.x}%`,
		"--nh-focus-y": `${t.focus.y}%`
	})}>
      <img class="nh-backdrop-image" src=${t.src} alt=${t.label ?? ""} loading="lazy" decoding="async" aria-hidden=${t.label ? V : "true"} />
      <div class="nh-backdrop-caption">${i === "error" ? V : R`<span class="nh-dot" data-tone=${e.status.tone}></span>`}${l}<span class="nh-state-text">${e.status.text}</span></div>
    </div>`, h;
	if (r === "s") h = R`<div class="et-head">${c}${l}${f()}</div>`;
	else if (t.backdrop) h = R`${m(t.backdrop)}<div class="et-foot">${c}${f()}</div>`;
	else if (a) h = R`<div class="et-head">${c}${l}${p()}</div><div class="et-foot et-wide">${f()}</div>`;
	else {
		let t = r === "l";
		h = R`<div class="et-head">${c}${l}</div>
      ${t ? R`<div class="et-hero"><span class="nh-hero">${e.status.text}</span></div>` : V}
      <div class="et-foot">${t ? R`<span></span>` : p()}${f()}</div>`;
	}
	let g = r === "l" && e.keypad ? R`<div class="et-keypad">
        <div class="et-head">${c}${l}<button class="nh-key" type="button" aria-label=${K(n("keypad.cancel"))}
          @click=${(e) => {
		let t = e.currentTarget.closest(".et");
		t?.removeAttribute("data-keypad"), t?.querySelector(".et-main .nh-key")?.focus();
	}}>✕</button></div>
        <nh-neumorphic-keypad .length=${e.keypad.length} .state=${Ve(u ?? "on")}
          .labels=${{
		clear: K(n("keypad.clear")),
		enter: K(n("keypad.enter")),
		display: K(n("keypad.display"))
	}}
          @nh-submit=${(t) => {
		t.currentTarget.closest(".et")?.removeAttribute("data-keypad"), e.keypad?.submit(t.detail.code);
	}}></nh-neumorphic-keypad>
      </div>` : V, _ = Ne(t.config, "tap").action, v = Re(t, () => {
		_ === "toggle" && o === "none" ? e.power.available && !e.power.pending && e.power.toggle() : _ === "more-info" ? t.act("tap", { confirmed: !0 }) : t.act("tap");
	});
	return R`<article class="nh-tile et" data-size=${r} data-state=${i} data-kind=${a ? "lock" : "switch"} aria-label=${d}
    @pointerdown=${v.onPointerDown} @pointerup=${v.onPointerUp} @pointercancel=${v.onPointerCancel} @click=${v.onClick}
    ><div class="et-main">${h}</div>${g}</article>`;
}, Ue = ".lt{align-content:start}.lt-controls{gap:var(--nh-space-3);display:grid}.lt-hues{grid-template-columns:repeat(4, var(--nh-size-key));gap:var(--nh-space-2);display:grid}.lt[data-state=unavailable] .et-head{opacity:var(--nh-behavior-unavailable-opacity)}.lt .et-foot .nh-switch{flex:none}.lt .et-foot .nh-well{flex:1;min-width:0}.lt .et-foot .nh-state-text{overflow-wrap:anywhere}", We = (e) => e && e[0].toUpperCase() + e.slice(1);
function Ge(e) {
	let t = e / 100, n = (e) => Math.round(Math.max(0, Math.min(255, e))), r = t <= 66 ? 255 : 329.698727446 * (t - 60) ** -.1332047592, i = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * (t - 60) ** -.0755148492, a = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
	return `rgb(${n(r)} ${n(i)} ${n(a)})`;
}
var Ke = (e) => typeof e == "number" ? Ge(e) : `hsl(${e[0]} ${e[1]}% 50%)`, qe = (e, t) => {
	let { t: n, size: r, state: i } = t, a = Be(e.icon), o = R`<span class="nh-title et-name">${e.title}</span>`, s = i === "pending" || i === "unavailable" || i === "error" ? i : void 0, c = `${e.title}, ${e.status.text}`, l = () => {
		let t = i === "pending" ? "true" : void 0, n = e.power.available ? void 0 : "true";
		return R`<button class="nh-switch" type="button" role="switch" aria-checked=${e.power.on ? "true" : "false"} data-state=${s ?? V}
      aria-busy=${t ?? V} aria-disabled=${n ?? V} aria-label=${c}
      @click=${() => {
			e.power.available && !e.power.pending && e.power.toggle();
		}}><span class="nh-switch-thumb"></span></button>`;
	}, u = () => R`<div class="nh-well" data-tone=${e.status.tone}><span class="nh-dot"></span><span class="nh-state-text">${e.status.text}</span></div>`, d = (e) => e.available ? e.pending ? "pending" : "on" : "unavailable", f = (e) => R`<nh-neumorphic-slider .value=${e.value} .min=${e.min} .max=${e.max} .step=${e.step}
    .label=${We(n("light.brightness"))} .valueText=${`${e.value} ${e.unit}`} .state=${d(e)}
    @nh-change=${(t) => e.set(t.detail.value)}></nh-neumorphic-slider>`, p = (e, t, n) => {
		let r = d(e) === "unavailable";
		return R`<div class="nh-swatch-row ${n}" role="radiogroup" aria-label=${t}>${(e.presets ?? []).map((t) => R`<button class="nh-swatch"
      type="button" role="radio" aria-checked=${t.active ? "true" : "false"} aria-label=${t.label} style=${je({ "--nh-swatch": Ke(t.value) })}
      data-state=${r ? "unavailable" : V} aria-disabled=${r ? "true" : V}
      @click=${() => {
			e.available && e.set(t.value);
		}}></button>`)}</div>`;
	}, m = () => {
		if (r === "s") return V;
		let t = [
			e.brightness ? f(e.brightness) : V,
			r === "l" && e.temperature ? p(e.temperature, We(n("light.temperature")), "lt-temps") : V,
			r === "l" && e.hue ? p(e.hue, We(n("light.hue")), "lt-hues") : V
		].filter((e) => e !== V);
		return t.length ? R`<div class="lt-controls">${t}</div>` : V;
	}, h = (t) => t.status !== "ready" || !t.src ? R`<div class="nh-backdrop-frame" data-status=${t.status}><div class="nh-backdrop-inner"><div class="et-cap"><span class="nh-state-text">${e.title}</span><span class="nh-state-text">${e.status.text}</span></div></div></div>` : R`<div class="nh-backdrop-frame" data-status="ready" style=${je({
		"--nh-focus-x": `${t.focus.x}%`,
		"--nh-focus-y": `${t.focus.y}%`
	})}>
      <img class="nh-backdrop-image" src=${t.src} alt=${t.label ?? ""} loading="lazy" decoding="async" aria-hidden=${t.label ? V : "true"} />
      <div class="nh-backdrop-caption">${i === "error" ? V : R`<span class="nh-dot" data-tone=${e.status.tone}></span>`}${o}<span class="nh-state-text">${e.status.text}</span></div>
    </div>`, g;
	g = r === "s" ? R`<div class="et-head">${a}${o}${l()}</div>` : t.backdrop ? R`${h(t.backdrop)}<div class="et-foot">${a}${l()}</div>${m()}` : R`<div class="et-head">${a}${o}</div><div class="et-foot">${u()}${l()}</div>${m()}`;
	let _ = Ne(t.config, "tap").action, v = Re(t, () => {
		_ === "toggle" ? e.power.available && !e.power.pending && e.power.toggle() : t.act("tap");
	});
	return R`<article class="nh-tile et lt" data-size=${r} data-state=${i} aria-label=${c}
    @pointerdown=${v.onPointerDown} @pointerup=${v.onPointerUp} @pointercancel=${v.onPointerCancel} @click=${v.onClick}
    >${g}</article>`;
};
// src/core/define.ts
function q(e, t) {
	return !customElements.get(e) && (customElements.define(e, t), !0);
}
var Je = (e) => `nh-${e}`, Ye = (e, t) => `nh-${e}-${t}`, Xe = {
	attribute: !0,
	type: String,
	converter: w,
	reflect: !1,
	hasChanged: T
}, Ze = (e = Xe, t, n) => {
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
function J(e) {
	return (t, n) => typeof n == "object" ? Ze(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function Qe(e) {
	return J({
		...e,
		state: !0,
		attribute: !1
	});
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/decorate.js
function Y(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// styles/neumorphic/parts/confirm-hold.ts
var $e = class extends W {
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
		return R`<button
      class="nh-confirm-hold"
      type="button"
      style=${`--nh-hold: ${this.holding ? 100 : 0}; --nh-hold-ms: ${this.holdMs}ms;`}
      data-state=${this.state}
      ?data-holding=${this.holding}
      aria-label=${this.label || V}
      aria-busy=${this.state === "pending" ? "true" : V}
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
Y([J()], $e.prototype, "label", void 0), Y([J({
	type: Number,
	attribute: "hold-ms"
})], $e.prototype, "holdMs", void 0), Y([J({ reflect: !0 })], $e.prototype, "state", void 0), Y([Qe()], $e.prototype, "holding", void 0);
// styles/neumorphic/parts/range.ts
var et = (e, t, n) => Math.min(n, Math.max(t, e)), tt = (e, t) => t.max === t.min ? 0 : et((e - t.min) / (t.max - t.min), 0, 1);
function X(e, t) {
	if (t.steps?.length) return t.steps.reduce((t, n) => Math.abs(n - e) < Math.abs(t - e) ? n : t, t.steps[0]);
	let n = t.step > 0 ? t.step : 1, r = Math.round((et(e, t.min, t.max) - t.min) / n), i = (String(n).split(".")[1] ?? "").length;
	return et(Number((t.min + r * n).toFixed(i)), t.min, t.max);
}
var nt = (e, t) => X(t.min + et(e, 0, 1) * (t.max - t.min), t);
function rt(e, t, n) {
	if (n.steps?.length) {
		let r = [...n.steps].sort((e, t) => e - t);
		return r[et(r.indexOf(X(e, n)) + t, 0, r.length - 1)];
	}
	return X(e + t * (n.step > 0 ? n.step : 1), n);
}
function it(e, t, n) {
	switch (e) {
		case "ArrowRight":
		case "ArrowUp": return rt(t, 1, n);
		case "ArrowLeft":
		case "ArrowDown": return rt(t, -1, n);
		case "PageUp": return rt(t, 10, n);
		case "PageDown": return rt(t, -10, n);
		case "Home": return X(n.min, n);
		case "End": return X(n.max, n);
		default: return;
	}
}
function at(e, t) {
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
var Z = class extends W {
	constructor(...e) {
		super(...e), this.value = 0, this.min = 0, this.max = 100, this.step = 1, this.label = "", this.valueText = "", this.state = "on", this.dragging = !1, this.emit = at((e) => this.fire("nh-change", e), 150), this.down = (e) => {
			this.state !== "unavailable" && (this.dragging = !0, e.currentTarget.setPointerCapture?.(e.pointerId), this.move(this.at(e), !1));
		}, this.moveEv = (e) => {
			this.dragging && this.move(this.at(e), !1);
		}, this.up = (e) => {
			this.dragging && (this.dragging = !1, this.move(this.at(e), !0));
		}, this.key = (e) => {
			let t = it(e.key, X(this.value, this.range), this.range);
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
		return nt((e.clientX - t.left - 14) / n, this.range);
	}
	render() {
		let e = tt(this.value, this.range) * 100, t = this.steps?.length;
		return R`<div
      class="nh-slider"
      style=${`--nh-value: ${e};${t ? ` --nh-steps: ${t};` : ""}`}
      data-state=${this.state}
      ?data-steps=${!!t}
      ?data-dragging=${this.dragging}
      role="slider"
      tabindex=${this.state === "unavailable" ? -1 : 0}
      aria-label=${this.label || V}
      aria-valuemin=${this.min}
      aria-valuemax=${this.max}
      aria-valuenow=${this.value}
      aria-valuetext=${this.valueText || V}
      aria-orientation="horizontal"
      aria-disabled=${this.state === "unavailable" ? "true" : V}
      aria-busy=${this.state === "pending" ? "true" : V}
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
Y([J({ type: Number })], Z.prototype, "value", void 0), Y([J({ type: Number })], Z.prototype, "min", void 0), Y([J({ type: Number })], Z.prototype, "max", void 0), Y([J({ type: Number })], Z.prototype, "step", void 0), Y([J({ attribute: !1 })], Z.prototype, "steps", void 0), Y([J()], Z.prototype, "label", void 0), Y([J({ attribute: "value-text" })], Z.prototype, "valueText", void 0), Y([J({ reflect: !0 })], Z.prototype, "state", void 0), Y([Qe()], Z.prototype, "dragging", void 0);
// styles/neumorphic/parts/dial.ts
var ot = 270;
function st(e, t) {
	let n = ((Math.atan2(e, -t) * 180 / Math.PI + 360) % 360 + ot / 2) % 360;
	return n <= ot ? n / ot : +(n - ot < 45);
}
var Q = class extends W {
	constructor(...e) {
		super(...e), this.value = 0, this.min = 0, this.max = 100, this.step = 1, this.label = "", this.unit = "", this.valueText = "", this.state = "on", this.dragging = !1, this.emit = at((e) => this.fire("nh-change", e), 150), this.down = (e) => {
			this.state !== "unavailable" && (this.dragging = !0, e.currentTarget.setPointerCapture?.(e.pointerId), this.move(this.at(e), !1));
		}, this.moveEv = (e) => {
			this.dragging && this.move(this.at(e), !1);
		}, this.up = (e) => {
			this.dragging && (this.dragging = !1, this.move(this.at(e), !0));
		}, this.key = (e) => {
			let t = it(e.key, X(this.value, this.range), this.range);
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
		return nt(st(e.clientX - (t.left + t.width / 2), e.clientY - (t.top + t.height / 2)), this.range);
	}
	render() {
		return R`<div
      class="nh-dial"
      style=${`--nh-value: ${tt(this.value, this.range) * 100};`}
      data-state=${this.state}
      ?data-dragging=${this.dragging}
      role="slider"
      tabindex=${this.state === "unavailable" ? -1 : 0}
      aria-label=${this.label || V}
      aria-valuemin=${this.min}
      aria-valuemax=${this.max}
      aria-valuenow=${this.value}
      aria-valuetext=${this.valueText || `${this.value}${this.unit ? ` ${this.unit}` : ""}`}
      aria-disabled=${this.state === "unavailable" ? "true" : V}
      aria-busy=${this.state === "pending" ? "true" : V}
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
Y([J({ type: Number })], Q.prototype, "value", void 0), Y([J({ type: Number })], Q.prototype, "current", void 0), Y([J({ type: Number })], Q.prototype, "min", void 0), Y([J({ type: Number })], Q.prototype, "max", void 0), Y([J({ type: Number })], Q.prototype, "step", void 0), Y([J()], Q.prototype, "label", void 0), Y([J()], Q.prototype, "unit", void 0), Y([J({ attribute: "value-text" })], Q.prototype, "valueText", void 0), Y([J({ reflect: !0 })], Q.prototype, "state", void 0), Y([Qe()], Q.prototype, "dragging", void 0);
// styles/neumorphic/parts/keypad.ts
var ct = class extends W {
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
		return R`<div class="nh-keypad" data-state=${this.state} aria-busy=${this.state === "pending" ? "true" : V}>
      <div class="nh-well nh-keypad-display" role="status" aria-label=${this.labels.display || V}>${e || R`&nbsp;`}</div>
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
		].map((e) => R`<button class="nh-key" type="button" @click=${() => this.add(e)}>${e}</button>`)}
        <button class="nh-key" type="button" aria-label=${this.labels.clear || V} @click=${() => this.reset()}>⌫</button>
        <button class="nh-key" type="button" @click=${() => this.add("0")}>0</button>
        <button class="nh-key" data-variant="primary" type="button" aria-label=${this.labels.enter || V} @click=${() => this.submit()}>↵</button>
      </div>
    </div>`;
	}
};
Y([J({ type: Number })], ct.prototype, "length", void 0), Y([J({ attribute: !1 })], ct.prototype, "labels", void 0), Y([J({ reflect: !0 })], ct.prototype, "state", void 0), Y([Qe()], ct.prototype, "count", void 0);
// styles/neumorphic/parts/index.ts
function lt() {
	q(Ye("neumorphic", "slider"), Z), q(Ye("neumorphic", "dial"), Q), q(Ye("neumorphic", "confirm-hold"), $e), q(Ye("neumorphic", "keypad"), ct);
}
// styles/neumorphic/index.ts
var ut = /* @__PURE__ */ t({ default: () => dt });
lt();
var dt = {
	id: "neumorphic",
	css: `${n}\n${r}\n${i}\n${Ue}`,
	compositions: {
		"entity-tile": He,
		light: qe
	}
}, ft = (e) => ({
	available: e.available ?? !0,
	pending: e.pending ?? !1,
	confirm: e.confirm ?? "none"
}), pt = (e) => ({
	...ft(e),
	kind: "toggle",
	case: "default",
	on: e.on,
	toggle: e.toggle
}), $ = (e) => ({
	...ft(e),
	kind: "state",
	case: "default",
	text: e.text,
	tone: e.tone
}), mt = (e) => ({
	...ft(e),
	kind: "color",
	case: "default",
	mode: e.mode,
	value: e.value,
	presets: e.presets,
	set: e.set
}), ht = (e) => ({
	...ft(e),
	kind: "keypad",
	case: "default",
	length: e.length,
	submit: e.submit
}), gt = (e) => e ? e.length <= 6 ? "discrete-few" : "discrete-many" : "continuous", _t = (e) => ({
	...ft(e),
	kind: "level",
	case: gt(e.steps),
	value: e.value,
	min: e.min,
	max: e.max,
	step: e.step,
	steps: e.steps,
	labels: e.labels,
	unit: e.unit,
	set: e.set
});
// src/cards/dev-test/logic.ts
function vt(e, t) {
	let n = t.entity ? e.states[t.entity] : void 0, r = !n || n.state === "unavailable" || n.state === "unknown", i = !r && n.state === "on", a = t.entity ?? "", o = a.split(".")[0] ?? "";
	return {
		state: r ? "unavailable" : i ? "on" : "off",
		title: t.name ?? t.label ?? n?.attributes.friendly_name ?? (a || "NH"),
		power: pt({
			on: i,
			available: !r,
			toggle: () => void e.callService?.(o, "toggle", { entity_id: a })
		}),
		status: $({
			text: r ? "unavailable" : n.state,
			tone: r ? "unavailable" : i ? "on" : "off",
			available: !r
		})
	};
}
var yt = {
	name: "dev-test",
	internal: !0,
	schema: [{
		name: "label",
		kind: "string"
	}],
	watched: (e) => e.entity ? [e.entity] : [],
	logic: vt,
	stubConfig: () => ({
		entity: "light.example",
		label: "NH test card"
	})
}, bt = 15e3, xt = [
	"switch",
	"input_boolean",
	"light",
	"lock"
], St = (e) => xt.includes(e), Ct = (e) => e.split(".")[0] ?? "", wt = {
	none: 0,
	tap: 1,
	hold: 2,
	pin: 3
};
function Tt(e, t, n) {
	let r = n ?? "none";
	if (e !== "lock") return r;
	let i = t?.attributes.code_format ? "pin" : "hold";
	return wt[r] > wt[i] ? r : i;
}
function Et(e, t) {
	let n = Ct(e.entity ?? ""), r = n === "lock";
	return {
		...e,
		tap_action: e.tap_action ?? { action: r ? "more-info" : "toggle" },
		hold_action: e.hold_action ?? { action: r ? "none" : "more-info" },
		double_tap_action: e.double_tap_action ?? { action: "none" },
		confirm: Tt(n, e.entity ? t?.states[e.entity] : void 0, e.confirm)
	};
}
var Dt = (e) => e.local;
function Ot(e) {
	e.pending?.timer !== void 0 && clearTimeout(e.pending.timer), e.pending = void 0;
}
var kt = (e) => e instanceof Error ? e.message : typeof e == "object" && e && "message" in e ? String(e.message) : String(e), At = {
	switch: "mdi:toggle-switch",
	input_boolean: "mdi:toggle-switch-outline",
	light: "mdi:lightbulb",
	lock: "mdi:lock"
};
function jt(e, t, n) {
	let r = t.entity ?? "", i = Ct(r), a = e.states[r], o = Dt(n), s = n.t, c = t.name ?? a?.attributes.friendly_name ?? r, l = St(i), u = t.icon ?? a?.attributes.icon ?? (l ? At[i] : "mdi:help-circle"), d = pt({
		on: !1,
		available: !1,
		toggle: () => void 0
	}), f = (e, t = !1) => ({
		state: "error",
		title: c,
		icon: u,
		power: {
			...d,
			on: t
		},
		status: $({
			text: e,
			tone: "alarm",
			available: !1
		})
	});
	if (!l) return f(s("entity-tile.unsupported", { domain: i }));
	let p = a?.state, m = !a || p === "unavailable" || p === "unknown";
	o.pending && a && !o.pending.timedOut && p !== o.pending.from && Ot(o), o.pending?.timedOut && a !== o.pending.ref && Ot(o), o.failure && a !== o.failure.ref && (o.failure = void 0);
	let h = i === "lock", g = h ? p === "locked" : p === "on", _ = g ? "on" : "off", v, y = g ? "on" : "off", b = !1;
	if (h && (p === "locked" || p === "unlocked" || p === "open") && (o.lastLock = p === "locked" ? "on" : "off"), m ? (g = !1, y = "unavailable", _ = "unavailable", v = s("state.unavailable")) : h ? (p === "locking" ? (b = !0, g = !0, v = s("state.locking")) : p === "unlocking" ? (b = !0, g = !1, v = s("state.unlocking")) : p === "opening" ? (b = !0, g = !1, v = s("state.opening")) : p === "jammed" ? (g = (o.lastLock ?? "off") === "on", _ = "alarm", v = s("state.jammed")) : v = s(p === "open" ? "state.open" : g ? "state.locked" : "state.unlocked"), y = b ? "pending" : g ? "on" : "off") : v = s(g ? "state.on" : "state.off"), !m && o.pending && !o.pending.timedOut && (b = !0, y = "pending", g = !g, v = s("state.pending")), !m && o.failure) return f(s("entity-tile.failed", { message: o.failure.message }), g);
	if (!m && o.pending?.timedOut) return f(s("entity-tile.no_response", { name: c }), g);
	let x = Tt(i, a, t.confirm), ee = h && x === "pin", S = (t, s) => {
		if (m) return;
		Ot(o), o.failure = void 0;
		let c = a, l = setTimeout(() => {
			o.pending && (o.pending.timedOut = !0), n.rerender();
		}, bt);
		o.pending = {
			from: p ?? "",
			ref: c,
			timedOut: !1,
			timer: l
		}, n.onDispose(() => Ot(o)), n.rerender(), Promise.resolve(e.callService?.(i, t, {
			entity_id: r,
			...s
		})).catch((t) => {
			Ot(o), o.failure = {
				message: kt(t),
				ref: e.states[r]
			}, n.rerender();
		});
	}, C = (e) => {
		h ? S(g ? "unlock" : "lock", e ? { code: e } : void 0) : S("toggle");
	}, w = {
		state: y,
		title: c,
		icon: u,
		power: pt({
			on: g,
			available: !m,
			pending: b,
			confirm: x,
			toggle: () => C()
		}),
		status: $({
			text: v,
			tone: _,
			available: !m,
			pending: b
		})
	};
	return ee && (w.keypad = ht({
		available: !m,
		confirm: "pin",
		submit: (e) => C(e)
	})), w;
}
var Mt = {
	name: "entity-tile",
	schema: [{
		name: "entity",
		kind: "entity",
		required: !0
	}],
	watched: (e) => {
		let t = e.background;
		return [e.entity, t && typeof t == "object" ? t.entity : void 0].filter((e) => !!e);
	},
	resolveConfig: (e) => Et(e),
	logic: jt,
	stubConfig: (e) => ({ entity: Object.keys(e.states).find((e) => St(Ct(e))) ?? "switch.example" })
}, Nt = 15e3, Pt = 2e3, Ft = 6500, It = [
	0,
	45,
	90,
	135,
	180,
	225,
	270,
	315
], Lt = 100, Rt = [
	"hs",
	"rgb",
	"rgbw",
	"rgbww",
	"xy"
], zt = (e) => e.split(".")[0] ?? "", Bt = (e, t, n) => Math.min(n, Math.max(t, e));
function Vt(e) {
	return {
		...e,
		tap_action: e.tap_action ?? { action: "toggle" },
		hold_action: e.hold_action ?? { action: "more-info" },
		double_tap_action: e.double_tap_action ?? { action: "none" },
		confirm: e.confirm ?? "none"
	};
}
var Ht = {
	dim: !1,
	temp: !1,
	hue: !1,
	minKelvin: Pt,
	maxKelvin: Ft
}, Ut = (e, t) => typeof e == "number" && Number.isFinite(e) ? e : t;
function Wt(e) {
	let t = e.attributes.supported_color_modes;
	if (!Array.isArray(t)) return;
	let n = t.filter((e) => typeof e == "string");
	return {
		dim: n.some((e) => e !== "onoff"),
		temp: n.includes("color_temp"),
		hue: n.some((e) => Rt.includes(e)),
		minKelvin: Ut(e.attributes.min_color_temp_kelvin, Pt),
		maxKelvin: Ut(e.attributes.max_color_temp_kelvin, Ft)
	};
}
function Gt(e, t) {
	let n = [];
	for (let r = 0; r < 5; r += 1) {
		let i = Math.round((e + (t - e) * r / 4) / 100) * 100;
		n.includes(i) || n.push(i);
	}
	return n;
}
var Kt = (e) => Bt(Math.round(e / 255 * 100), 1, 100), qt = (e, t) => {
	let n = Math.abs(e - t) % 360;
	return Math.min(n, 360 - n);
}, Jt = (e, t) => {
	let n = 0;
	return e.forEach((r, i) => {
		t(r) < t(e[n]) && (n = i);
	}), n;
}, Yt = (e) => e.local;
function Xt(e) {
	e.pending?.timer !== void 0 && clearTimeout(e.pending.timer), e.pending = void 0;
}
var Zt = (e) => e instanceof Error ? e.message : typeof e == "object" && e && "message" in e ? String(e.message) : String(e), Qt = (e) => e ? JSON.stringify([
	e.state,
	e.attributes.brightness,
	e.attributes.color_temp_kelvin,
	e.attributes.hs_color,
	e.attributes.color_mode
]) : "";
function $t(e, t, n) {
	let r = t.entity ?? "", i = zt(r), a = e.states[r], o = Yt(n), s = n.t, c = t.name ?? a?.attributes.friendly_name ?? r, l = t.icon ?? a?.attributes.icon, u = pt({
		on: !1,
		available: !1,
		toggle: () => void 0
	});
	if (i !== "light") return {
		state: "error",
		title: c,
		icon: l ?? "mdi:help-circle",
		power: u,
		status: $({
			text: s("light.unsupported", { domain: i }),
			tone: "alarm",
			available: !1
		})
	};
	let d = a?.state, f = !a || d === "unavailable" || d === "unknown";
	if (a && !f) {
		let e = Wt(a);
		e && (o.caps = e);
	}
	let p = o.caps ?? Ht;
	o.pending && a && !o.pending.timedOut && Qt(a) !== o.pending.from && Xt(o), o.pending?.timedOut && a !== o.pending.ref && Xt(o), o.failure && a !== o.failure.ref && (o.failure = void 0);
	let m = a?.attributes ?? {}, h = !f && d === "on", g = m.color_mode, _ = m.brightness, v = typeof _ == "number" ? Kt(_) : void 0, y = Gt(p.minKelvin, p.maxKelvin), b = m.color_temp_kelvin, x = m.hs_color, ee = h && g === "color_temp" && typeof b == "number" ? Jt(y, (e) => Math.abs(e - b)) : -1, S = Array.isArray(x) && typeof x[0] == "number" ? x[0] : void 0, C = h && S !== void 0 && Rt.includes(String(g)) ? Jt(It, (e) => qt(e, S)) : -1, w = o.pending && !o.pending.timedOut ? o.pending.target : void 0, T = w ? w.on : h, te = w?.pct ?? (h ? v : void 0), E = w?.mode === "temp" && w.colour !== void 0 ? Jt(y, (e) => Math.abs(e - w.colour)) : w?.mode === "hue" ? -1 : ee, ne = w?.mode === "hue" && w.colour !== void 0 ? Jt(It, (e) => qt(e, w.colour)) : w?.mode === "temp" ? -1 : C, re = !f && (o.failure !== void 0 || o.pending?.timedOut === !0), D = !f && w !== void 0, O = !f && !re && h, k = (t, i, s) => {
		if (f) return;
		Xt(o), o.failure = void 0;
		let c = setTimeout(() => {
			o.pending && (o.pending.timedOut = !0), n.rerender();
		}, Nt);
		o.pending = {
			from: Qt(a),
			ref: a,
			timedOut: !1,
			timer: c,
			target: i
		}, n.onDispose(() => Xt(o)), n.rerender(), Promise.resolve(e.callService?.("light", t, {
			entity_id: r,
			...s
		})).catch((t) => {
			Xt(o), o.failure = {
				message: Zt(t),
				ref: e.states[r]
			}, n.rerender();
		});
	}, A = pt({
		on: T,
		available: !f,
		pending: D,
		toggle: () => k("toggle", { on: !h })
	}), ie = (e) => {
		if (!O) return;
		let t = Bt(Math.round(e), 1, 100);
		(t !== v || w) && k("turn_on", {
			on: !0,
			pct: t
		}, { brightness_pct: t });
	}, ae = (e) => {
		if (!O || typeof e != "number") return;
		let t = Bt(Math.round(e), p.minKelvin, p.maxKelvin);
		ee >= 0 && y[ee] === t && !w || k("turn_on", {
			on: !0,
			mode: "temp",
			colour: t
		}, { color_temp_kelvin: t });
	}, j = (e) => {
		if (!O || typeof e == "number") return;
		let [t, n] = e;
		C >= 0 && It[C] === t && n === Lt && !w || k("turn_on", {
			on: !0,
			mode: "hue",
			colour: t
		}, { hs_color: [t, n] });
	}, M = y.map((e, t) => ({
		value: e,
		active: t === E,
		label: s("light.kelvin", { kelvin: String(e) })
	})), N = It.map((e, t) => ({
		value: [e, Lt],
		active: t === ne,
		label: s("light.hue_degrees", { degrees: String(e) })
	})), P = f ? "unavailable" : T ? "on" : "off", oe = f ? "unavailable" : T ? "on" : "off", F;
	f ? F = s("state.unavailable") : D ? (P = "pending", oe = "off", F = s("state.pending")) : F = T ? p.dim && te !== void 0 ? s("light.on_percent", { percent: String(te) }) : s("state.on") : s("state.off");
	let I = $({
		text: F,
		tone: oe,
		available: !f,
		pending: D
	});
	o.failure ? (P = "error", I = $({
		text: s("light.failed", { message: o.failure.message }),
		tone: "alarm",
		available: !1
	})) : o.pending?.timedOut && !f && (P = "error", I = $({
		text: s("light.no_response", { name: c }),
		tone: "alarm",
		available: !1
	}));
	let se = l ?? (P === "off" ? "mdi:lightbulb-outline" : "mdi:lightbulb"), ce = re ? {
		...A,
		available: !1
	} : A, L = {
		state: P,
		title: c,
		icon: se,
		power: ce,
		status: I
	};
	return p.dim && (L.brightness = _t({
		value: te ?? 1,
		min: 1,
		max: 100,
		step: 1,
		unit: "%",
		available: O,
		pending: D,
		set: ie
	})), p.temp && (L.temperature = mt({
		mode: "temp",
		value: typeof b == "number" ? b : y[0],
		presets: M,
		available: O,
		pending: D,
		set: ae
	})), p.hue && (L.hue = mt({
		mode: "hs",
		value: [S ?? 0, Lt],
		presets: N,
		available: O,
		pending: D,
		set: j
	})), L;
}
// src/cards/index.ts
var en = [
	yt,
	Mt,
	{
		name: "light",
		schema: [{
			name: "entity",
			kind: "entity",
			required: !0
		}],
		watched: (e) => {
			let t = e.background;
			return [e.entity, t && typeof t == "object" ? t.entity : void 0].filter((e) => !!e);
		},
		resolveConfig: (e) => Vt(e),
		logic: $t,
		stubConfig: (e) => ({ entity: Object.keys(e.states).find((e) => zt(e) === "light") ?? "light.example" })
	}
], tn = (e) => en.find((t) => t.name === e), nn = {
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
}, rn = 1280, an = {
	x: 50,
	y: 50
};
function on(e) {
	let t = Math.max(1, Math.round(e.width * e.dpr)), n = Math.max(1, Math.round(e.height * e.dpr)), r = Math.min(1, rn / Math.max(t, n));
	return {
		width: Math.max(1, Math.round(t * r)),
		height: Math.max(1, Math.round(n * r))
	};
}
function sn(e, t) {
	let n = Math.max(t.width, t.height), r = [
		256,
		512,
		1024
	].find((e) => e >= n) ?? 1024;
	return e.replace(/^(\/api\/image\/serve\/[^/]+)\/(?:original|\d+x\d+)$/, `$1/${r}x${r}`);
}
function cn(e, t) {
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
function ln(e, t, n, r = {}) {
	if (!e) return;
	let { source: i, url: a } = cn(e, t), o = {
		kind: "backdrop",
		case: "default",
		source: i,
		focus: e.focus ?? an,
		refresh: i === "entity" ? e.refresh ?? 0 : 0
	};
	return a ? {
		...o,
		src: sn(a, on(n)),
		status: r.loaded ? "ready" : "loading"
	} : {
		...o,
		status: "missing"
	};
}
var un = class {
	constructor(e) {
		this.o = e, this.inFlight = !1, this.nonce = 0, this.active = !1;
	}
	setVisible(e) {
		e !== this.active && (this.active = e, e ? this.fetch() : this.stopTimer());
	}
	pictureChanged() {
		this.active && this.fetch();
	}
	dispose() {
		this.active = !1, this.stopTimer();
	}
	stopTimer() {
		this.timer !== void 0 && clearTimeout(this.timer), this.timer = void 0;
	}
	async fetch() {
		if (this.inFlight || !this.active) return;
		let e = this.o.url(this.nonce);
		if (!e) this.o.onMissing();
		else {
			this.inFlight = !0;
			try {
				await this.o.load(e), this.active && this.o.onFrame(e);
			} catch {
				this.o.onMissing();
			} finally {
				this.inFlight = !1;
			}
			this.schedule();
		}
	}
	schedule() {
		this.stopTimer(), !this.active || this.o.refresh <= 0 || (this.timer = setTimeout(() => {
			this.nonce += 1, this.fetch();
		}, this.o.refresh * 1e3));
	}
}, dn = async (e) => {
	let t = new Image();
	t.decoding = "async", t.src = e, await t.decode();
}, fn = (e, t) => t ? `${e}${e.includes("?") ? "&" : "?"}_nh=${t}` : e, pn = class {
	constructor(e, t = dn) {
		this.changed = e, this.load = t, this.missing = !1, this.visible = !1;
	}
	resolve(e, t, n) {
		let r = ln(e, t, n);
		if (!r) this.wanted = void 0;
		else return this.wanted = r.src ? {
			src: r.src,
			refresh: r.refresh
		} : void 0, !r.src || (`${r.src}|${r.refresh}` !== this.key && (this.missing = !1), this.missing) ? {
			...r,
			status: "missing",
			src: void 0
		} : this.shown ? {
			...r,
			status: "ready",
			src: this.shown
		} : {
			...r,
			status: "loading",
			src: void 0
		};
	}
	sync() {
		let e = this.wanted, t = e ? `${e.src}|${e.refresh}` : void 0;
		t !== this.key && (this.loader?.dispose(), this.loader = void 0, this.key = t, e ? (this.loader = new un({
			refresh: e.refresh,
			url: (t) => fn(e.src, t),
			load: this.load,
			onFrame: (e) => {
				this.shown = e, this.missing = !1, this.changed();
			},
			onMissing: () => {
				this.shown = void 0, this.missing = !0, this.changed();
			}
		}), this.loader.setVisible(this.visible)) : (this.shown = void 0, this.missing = !1));
	}
	setVisible(e) {
		this.visible = e, this.loader?.setVisible(e);
	}
	dispose() {
		this.visible = !1, this.loader?.dispose(), this.loader = void 0, this.key = void 0;
	}
}, mn = "https://fonts.googleapis.com/css2", hn = /^family=[A-Za-z0-9+:;@.,=&-]+$/, gn = 600, _n = (e) => e.trim().replace(/^(["'])(.*)\1$/, "$2").trim();
function vn(e) {
	let t = _n(e ?? "");
	if (!(!t || t.toLowerCase() === "none" || t.length > gn || !hn.test(t))) return `${mn}?${t}${/(^|&)display=/.test(t) ? "" : "&display=swap"}`;
}
function yn(e) {
	return (Array.isArray(e) ? e : [e]).map((e) => e.trim()).filter(Boolean).map((e) => e.startsWith("family=") ? e : `family=${e.replace(/\s+/g, "+")}`).join("&");
}
function bn(e, t) {
	let n = e.trim();
	return /[,"']/.test(n) ? n : t === "mono" ? `"${n}", ui-monospace, "SF Mono", Menlo, monospace` : `"${n}", ui-sans-serif, system-ui, sans-serif`;
}
function xn(e) {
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
			t[`--nh-font-${n}-custom`] = bn(r, n);
		}
	}
	let n = e.google;
	if (n === !1) t["--nh-font-google-custom"] = "none";
	else if (n !== void 0) {
		let e = typeof n == "string" || Array.isArray(n) ? yn(n) : "";
		if (!vn(e)) return {
			vars: {},
			error: "font.google must be Google family names or a family=… query"
		};
		t["--nh-font-google-custom"] = JSON.stringify(e);
	}
	return { vars: t };
}
function Sn(e, t) {
	for (let t of [
		"--nh-font-sans-custom",
		"--nh-font-mono-custom",
		"--nh-font-google-custom"
	]) e.style.removeProperty(t);
	let { vars: n, error: r } = xn(t);
	for (let [t, r] of Object.entries(n)) e.style.setProperty(t, r);
	return r;
}
function Cn(e, t = document) {
	let n = vn(getComputedStyle(e).getPropertyValue("--nh-font-google"));
	if (!n) return;
	let r = t.head;
	if (!r || [...r.querySelectorAll("link[data-nh-fonts]")].some((e) => e.getAttribute("href") === n)) return n;
	let i = t.createElement("link");
	return i.rel = "stylesheet", i.href = n, i.setAttribute("data-nh-fonts", ""), r.appendChild(i), n;
}
// i18n/en.json
var wn = {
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
	"panel.empty": "The layout has no views yet",
	"card.entity-tile.name": "Entity Tile",
	"entity-tile.unsupported": "unsupported entity type: {domain}",
	"entity-tile.no_response": "no response from {name}",
	"entity-tile.failed": "command failed: {message}",
	"state.locked": "locked",
	"state.unlocked": "unlocked",
	"state.jammed": "jammed",
	"state.locking": "locking…",
	"state.unlocking": "unlocking…",
	"state.open": "open",
	"state.opening": "opening…",
	"confirm.lock": "hold to lock",
	"confirm.unlock": "hold to unlock",
	"confirm.enter_code": "enter the code",
	"confirm.unlock_short": "Unlock",
	"confirm.lock_short": "Lock",
	"keypad.clear": "clear",
	"keypad.enter": "enter",
	"keypad.display": "code entered",
	"keypad.cancel": "cancel",
	"card.light.name": "Light",
	"light.unsupported": "unsupported entity type: {domain}",
	"light.no_response": "no response from {name}",
	"light.failed": "command failed: {message}",
	"light.on_percent": "on · {percent} %",
	"light.brightness": "brightness",
	"light.temperature": "colour temperature",
	"light.hue": "colour",
	"light.kelvin": "{kelvin} K",
	"light.hue_degrees": "hue {degrees}°"
}, Tn = {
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
	"panel.empty": "Il layout non ha ancora viste",
	"card.entity-tile.name": "Tile entità",
	"entity-tile.unsupported": "tipo di entità non supportato: {domain}",
	"entity-tile.no_response": "nessuna risposta da {name}",
	"entity-tile.failed": "comando non riuscito: {message}",
	"state.locked": "bloccata",
	"state.unlocked": "sbloccata",
	"state.jammed": "inceppata",
	"state.locking": "blocco in corso…",
	"state.unlocking": "sblocco in corso…",
	"state.open": "aperta",
	"state.opening": "apertura in corso…",
	"confirm.lock": "tieni premuto per bloccare",
	"confirm.unlock": "tieni premuto per sbloccare",
	"confirm.enter_code": "inserisci il codice",
	"confirm.unlock_short": "Sblocca",
	"confirm.lock_short": "Blocca",
	"keypad.clear": "cancella",
	"keypad.enter": "invia",
	"keypad.display": "codice inserito",
	"keypad.cancel": "annulla",
	"card.light.name": "Luce",
	"light.unsupported": "tipo di entità non supportato: {domain}",
	"light.no_response": "nessuna risposta da {name}",
	"light.failed": "comando non riuscito: {message}",
	"light.on_percent": "acceso · {percent} %",
	"light.brightness": "luminosità",
	"light.temperature": "temperatura colore",
	"light.hue": "colore",
	"light.kelvin": "{kelvin} K",
	"light.hue_degrees": "tonalità {degrees}°"
}, En = {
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
	"panel.empty": "El diseño aún no tiene vistas",
	"card.entity-tile.name": "Tarjeta de entidad",
	"entity-tile.unsupported": "tipo de entidad no compatible: {domain}",
	"entity-tile.no_response": "sin respuesta de {name}",
	"entity-tile.failed": "el comando falló: {message}",
	"state.locked": "bloqueada",
	"state.unlocked": "desbloqueada",
	"state.jammed": "atascada",
	"state.locking": "bloqueando…",
	"state.unlocking": "desbloqueando…",
	"state.open": "abierta",
	"state.opening": "abriendo…",
	"confirm.lock": "mantén pulsado para bloquear",
	"confirm.unlock": "mantén pulsado para desbloquear",
	"confirm.enter_code": "introduce el código",
	"confirm.unlock_short": "Desbloquear",
	"confirm.lock_short": "Bloquear",
	"keypad.clear": "borrar",
	"keypad.enter": "enviar",
	"keypad.display": "código introducido",
	"keypad.cancel": "cancelar",
	"card.light.name": "Luz",
	"light.unsupported": "tipo de entidad no compatible: {domain}",
	"light.no_response": "sin respuesta de {name}",
	"light.failed": "el comando falló: {message}",
	"light.on_percent": "encendido · {percent} %",
	"light.brightness": "brillo",
	"light.temperature": "temperatura de color",
	"light.hue": "color",
	"light.kelvin": "{kelvin} K",
	"light.hue_degrees": "tono {degrees}°"
}, Dn = {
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
	"panel.empty": "Das Layout hat noch keine Ansichten",
	"card.entity-tile.name": "Entitätskachel",
	"entity-tile.unsupported": "nicht unterstützter Entitätstyp: {domain}",
	"entity-tile.no_response": "keine Antwort von {name}",
	"entity-tile.failed": "Befehl fehlgeschlagen: {message}",
	"state.locked": "verriegelt",
	"state.unlocked": "entriegelt",
	"state.jammed": "klemmt",
	"state.locking": "verriegelt gerade…",
	"state.unlocking": "entriegelt gerade…",
	"state.open": "offen",
	"state.opening": "öffnet…",
	"confirm.lock": "zum Verriegeln halten",
	"confirm.unlock": "zum Entriegeln halten",
	"confirm.enter_code": "Code eingeben",
	"confirm.unlock_short": "Entriegeln",
	"confirm.lock_short": "Verriegeln",
	"keypad.clear": "löschen",
	"keypad.enter": "bestätigen",
	"keypad.display": "eingegebener Code",
	"keypad.cancel": "abbrechen",
	"card.light.name": "Licht",
	"light.unsupported": "nicht unterstützter Entitätstyp: {domain}",
	"light.no_response": "keine Antwort von {name}",
	"light.failed": "Befehl fehlgeschlagen: {message}",
	"light.on_percent": "an · {percent} %",
	"light.brightness": "Helligkeit",
	"light.temperature": "Farbtemperatur",
	"light.hue": "Farbe",
	"light.kelvin": "{kelvin} K",
	"light.hue_degrees": "Farbton {degrees}°"
}, On = {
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
	"panel.empty": "La mise en page n'a pas encore de vues",
	"card.entity-tile.name": "Tuile d'entité",
	"entity-tile.unsupported": "type d'entité non pris en charge : {domain}",
	"entity-tile.no_response": "pas de réponse de {name}",
	"entity-tile.failed": "échec de la commande : {message}",
	"state.locked": "verrouillée",
	"state.unlocked": "déverrouillée",
	"state.jammed": "bloquée",
	"state.locking": "verrouillage…",
	"state.unlocking": "déverrouillage…",
	"state.open": "ouverte",
	"state.opening": "ouverture…",
	"confirm.lock": "maintenir pour verrouiller",
	"confirm.unlock": "maintenir pour déverrouiller",
	"confirm.enter_code": "saisir le code",
	"confirm.unlock_short": "Déverrouiller",
	"confirm.lock_short": "Verrouiller",
	"keypad.clear": "effacer",
	"keypad.enter": "valider",
	"keypad.display": "code saisi",
	"keypad.cancel": "annuler",
	"card.light.name": "Lumière",
	"light.unsupported": "type d'entité non pris en charge : {domain}",
	"light.no_response": "pas de réponse de {name}",
	"light.failed": "échec de la commande : {message}",
	"light.on_percent": "allumé · {percent} %",
	"light.brightness": "luminosité",
	"light.temperature": "température de couleur",
	"light.hue": "couleur",
	"light.kelvin": "{kelvin} K",
	"light.hue_degrees": "teinte {degrees}°"
}, kn = [
	"en",
	"it",
	"es",
	"de",
	"fr"
], An = {
	en: wn,
	it: Tn,
	es: En,
	de: Dn,
	fr: On
};
function jn(e) {
	let t = (e?.locale?.language ?? e?.language ?? "en").toLowerCase().split(/[-_]/)[0];
	return kn.includes(t) ? t : "en";
}
function Mn(e) {
	return (t, n) => {
		let r = An[e][t] ?? An.en[t] ?? t;
		return n ? r.replace(/\{(\w+)\}/g, (e, t) => t in n ? String(n[t]) : e) : r;
	};
}
var Nn = (e) => Mn(jn(e)), Pn = [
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
], Fn = (e) => typeof e == "object" && !!e && !Array.isArray(e);
function In(e) {
	if (e === void 0 || e === !1) return;
	if (!Fn(e)) return "background: expected an object or false";
	let t = [
		"image",
		"entity",
		"area"
	].filter((t) => e[t] !== void 0);
	if (t.length !== 1) return "background: exactly one of image, entity or area is required";
	for (let n of t) if (typeof e[n] != "string" || e[n] === "") return `background.${n}: expected a non-empty string`;
	if (e.focus !== void 0) {
		let t = e.focus;
		if (!(Fn(t) && [t.x, t.y].every((e) => typeof e == "number" && e >= 0 && e <= 100))) return "background.focus: x and y must be numbers from 0 to 100";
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
function Ln(e, t) {
	if (t === void 0) return e.required ? `${e.name}: required` : void 0;
	switch (e.kind) {
		case "string":
		case "entity": return typeof t == "string" ? void 0 : `${e.name}: expected a string`;
		case "entities": return Array.isArray(t) && t.every((e) => typeof e == "string") ? void 0 : `${e.name}: expected a list of entity ids`;
		case "select": return typeof t == "string" && (e.options ?? []).includes(t) ? void 0 : `${e.name}: expected one of ${(e.options ?? []).join(", ")}`;
		case "boolean": return typeof t == "boolean" ? void 0 : `${e.name}: expected true or false`;
		case "number": return typeof t == "number" ? void 0 : `${e.name}: expected a number`;
		case "action": return Fn(t) && typeof t.action == "string" ? void 0 : `${e.name}: expected an object with an action`;
		case "background": return In(t);
	}
}
function Rn(e, t = []) {
	if (!Fn(e)) return {
		ok: !1,
		message: "config: expected an object"
	};
	let n = [...Pn, ...t];
	for (let t of n) {
		let n = Ln(t, e[t.name]);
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
function zn(e = []) {
	return [...Pn, ...e].filter((e) => e.kind !== "background" && e.kind !== "action").map((e) => {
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
var Bn = /* @__PURE__ */ new Map();
function Vn(e) {
	Bn.set(e.id, e);
}
var Hn = (e) => Bn.get(e), Un = () => [...Bn.values()].sort((e, t) => e.id.localeCompare(t.id));
function Wn(e) {
	let t = e?.themes, n = t?.theme, r = n ? t?.themes?.[n]?.["nh-material"] : void 0;
	return typeof r == "string" && r ? r : void 0;
}
function Gn({ card: e, layout: t, hass: n }) {
	return e || t || Wn(n) || Un()[0]?.id;
}
var Kn = (e) => e?.themes?.darkMode ? "dark" : "light";
// src/core/card-element.ts
function qn(e, t) {
	if (e.internal) return !0;
	let n = nn.cards[e.name];
	return n ? n.styles === "*" || n.styles.includes(t) : !1;
}
var Jn = class extends W {
	constructor(...e) {
		super(...e), this.local = {}, this.disposers = [], this.backdrops = new pn(() => this.requestUpdate()), this.onScreen = !0, this.updateVisibility = () => this.backdrops.setVisible(this.isConnected && this.onScreen && document.visibilityState !== "hidden");
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			_config: { state: !0 }
		};
	}
	connectedCallback() {
		super.connectedCallback(), document.addEventListener("visibilitychange", this.updateVisibility), typeof IntersectionObserver == "function" && (this.observer = new IntersectionObserver((e) => {
			this.onScreen = e.at(-1)?.isIntersecting ?? !0, this.updateVisibility();
		}), this.observer.observe(this)), this.backdrops.sync(), this.updateVisibility();
	}
	disconnectedCallback() {
		super.disconnectedCallback(), document.removeEventListener("visibilitychange", this.updateVisibility), this.observer?.disconnect(), this.observer = void 0, this.backdrops.dispose();
		for (let e of this.disposers.splice(0)) e();
		for (let e of Object.keys(this.local)) delete this.local[e];
	}
	static {
		this.styles = d`
    :host { display: block; }
    .nh-error { padding: var(--nh-space-4, 8px); color: var(--nh-color-danger, var(--error-color)); font: inherit; }
  `;
	}
	get definition() {
		return this.constructor.definition;
	}
	setConfig(e) {
		let t = Rn(e, this.definition.schema);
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
		return !t || !n || !this._config || jn(t) !== jn(n) || Kn(t) !== Kn(n) || t.themes?.theme !== n.themes?.theme || t.areas !== n.areas && this._config.background ? !0 : this.definition.watched(this._config).some((e) => t.states[e] !== n.states[e]);
	}
	render() {
		let e = this.hass, t = Nn(e), n = (e) => (this.setAttribute("data-state", "error"), R`<div class="nh-error" role="alert" data-error=${e.kind}>${t(this.errorKey(e.kind), e.params)}</div>`);
		if (this.configError) return n({
			kind: "invalid_config",
			params: { message: this.configError }
		});
		if (!this._config || !e) return R`${V}`;
		try {
			let r = this.definition.resolveConfig?.(this._config) ?? this._config, i = Gn({
				card: r.material,
				layout: this.layoutMaterial,
				hass: e
			}), a = i ? Hn(i) : void 0;
			if (!a) return n({ kind: "no_style" });
			if (!qn(this.definition, a.id)) return n({
				kind: "not_available",
				params: { style: a.id }
			});
			let o = a.compositions[this.definition.name];
			if (!o) return n({
				kind: "composition_missing",
				params: { style: a.id }
			});
			let s = this.definition.logic(e, r, {
				local: this.local,
				t,
				now: () => Date.now(),
				rerender: () => this.requestUpdate(),
				onDispose: (e) => void this.disposers.push(e)
			}), c = r.frame ?? "default", l = r.size ?? "m", d = Kn(e);
			this.setAttribute("data-state", s.state), this.setAttribute("data-mode", d), this.setAttribute("data-frame", c);
			let f = {
				config: r,
				hass: e,
				t,
				state: s.state,
				size: l,
				frame: c,
				mode: d,
				backdrop: this.backdrops.resolve(r.background, e, {
					width: this.clientWidth || 320,
					height: this.clientHeight || 180,
					dpr: globalThis.devicePixelRatio || 1
				}),
				act: (e, t) => Fe(this, r, e, t)
			};
			return R`${a.css ? R`<style>${u(a.css)}</style>` : V}<div class="nh-root" data-material=${a.id} data-frame=${c} data-mode=${d} data-state=${s.state} data-size=${l}>${o(s, f)}</div>`;
		} catch (e) {
			return n({
				kind: "render",
				params: { message: e instanceof Error ? e.message : String(e) }
			});
		}
	}
	updated(e) {
		super.updated(e), this.backdrops.sync(), this.updateVisibility();
		let t = `${this._config?.material}|${this.layoutMaterial}|${this.hass?.themes?.theme}`;
		t !== this.fontKey && this._config && (this.fontKey = t, Cn(this));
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
function Yn(e, t = Jn) {
	let n = class extends t {
		static {
			this.definition = e;
		}
	};
	return q(Je(e.name), n), n;
}
// hosts/lovelace/base-card.ts
var Xn = {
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
}, Zn = class extends Jn {
	static {
		this.styles = [Jn.styles, d`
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
		return Xn[this.config?.size ?? "m"].rows;
	}
	getGridOptions() {
		return Xn[this.config?.size ?? "m"];
	}
};
function Qn(e, t) {
	window.customCards = window.customCards ?? [];
	let n = `nh-${e}`;
	window.customCards.some((e) => e.type === n) || window.customCards.push({
		type: n,
		name: t,
		preview: !1
	});
}
// hosts/lovelace/editor.ts
var $n = class extends W {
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
		let e = tn(String(this._config?.type ?? "").replace(/^custom:nh-/, "").replace(/^nh-/, ""));
		return !this._config || !e ? R`${V}` : R`<ha-form .hass=${this.hass} .data=${this._config} .schema=${zn(e.schema)} .computeLabel=${(e) => e.name} @value-changed=${this.changed}></ha-form>`;
	}
}, er = Symbol.for(""), tr = (e) => {
	if (e?.r === er) return e?._$litStatic$;
}, nr = (e) => ({
	_$litStatic$: e,
	r: er
}), rr = /* @__PURE__ */ new Map(), ir = ((e) => (t, ...n) => {
	let r = n.length, i, a, o = [], s = [], c, l = 0, u = !1;
	for (; l < r;) {
		for (c = t[l]; l < r && (a = n[l], (i = tr(a)) !== void 0);) c += i + t[++l], u = !0;
		l !== r && s.push(a), o.push(c), l++;
	}
	if (l === r && o.push(t[r]), u) {
		let e = o.join("$$lit$$");
		(t = rr.get(e)) === void 0 && (o.raw = o, rr.set(e, t = o)), n = s;
	}
	return e(t, ...n);
})(R), ar = [
	"sun",
	"mon",
	"tue",
	"wed",
	"thu",
	"fri",
	"sat"
], or = (e) => e === void 0 ? void 0 : Array.isArray(e) ? e : [e];
function sr(e, t) {
	if (t === void 0) return;
	if (typeof t == "number") return t;
	let n = Number(e.states[t]?.state ?? t);
	return Number.isFinite(n) ? n : void 0;
}
function cr(e) {
	let [t = 0, n = 0, r = 0] = e.split(":").map(Number);
	return t * 3600 + n * 60 + r;
}
function lr(e, t) {
	switch (e.condition) {
		case "state": {
			let n = t.hass.states[e.entity]?.state;
			if (n === void 0) return !1;
			let r = or(e.state), i = or(e.state_not);
			return (!r || r.includes(n)) && (!i || !i.includes(n));
		}
		case "numeric_state": {
			let n = t.hass.states[e.entity]?.state, r = n === void 0 ? NaN : Number(n);
			if (!Number.isFinite(r)) return !1;
			let i = sr(t.hass, e.above), a = sr(t.hass, e.below);
			return (i === void 0 || r > i) && (a === void 0 || r < a);
		}
		case "user": return !!t.hass.user && e.users.includes(t.hass.user.id);
		case "screen": return (t.matchMedia ?? ((e) => typeof window < "u" && window.matchMedia ? window.matchMedia(e).matches : !1))(e.media_query);
		case "time": {
			let n = t.now ?? /* @__PURE__ */ new Date();
			if (e.weekday && !e.weekday.includes(ar[n.getDay()])) return !1;
			let r = n.getHours() * 3600 + n.getMinutes() * 60 + n.getSeconds(), i = e.after === void 0 ? void 0 : cr(e.after), a = e.before === void 0 ? void 0 : cr(e.before);
			return i !== void 0 && a !== void 0 && i > a ? r >= i || r < a : (i === void 0 || r >= i) && (a === void 0 || r < a);
		}
		case "and": return e.conditions.every((e) => lr(e, t));
		case "or": return e.conditions.some((e) => lr(e, t));
		case "not": return !e.conditions.some((e) => lr(e, t));
		default: return !1;
	}
}
function ur(e, t) {
	return !e || (Array.isArray(e) ? e : [e]).every((e) => lr(e, t));
}
// hosts/panel/nh-panel.ts
var dr = /^nh-[a-z0-9-]+$/, fr = class extends W {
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
		this.styles = d`
    :host { display: block; min-height: 100%; background: var(--nh-color-ground, var(--primary-background-color)); color: var(--primary-text-color); }
    nav { display: flex; gap: var(--nh-space-4, 8px); padding: var(--nh-space-4, 8px); flex-wrap: wrap; }
    .slots { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: var(--nh-space-6, 16px); padding: var(--nh-space-6, 16px); }
  `;
	}
	willUpdate() {
		let e = Sn(this, this.layout.font);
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
		if (!e) return R`${V}`;
		let t = Nn(e), n = { hass: e }, r = (this.layout.views ?? []).filter((e) => ur(e.visible, n));
		if (!r.length) return R`<p class="empty">${t("panel.empty")}</p>`;
		let i = r.find((e) => e.id === this._view) ?? r[0], a = (i.slots ?? []).filter((e) => dr.test(e.card) && ur(e.visible, n));
		return R`
      <nav>${r.map((e) => R`<button ?aria-current=${e.id === i.id} @click=${() => this._view = e.id}>${this.titleOf(e)}</button>`)}</nav>
      <div class="slots">${a.map((t) => this.mount(t, e))}</div>
    `;
	}
	mount(e, t) {
		let { card: n, visible: r, ...i } = e, a = nr(n);
		return ir`<${a} .hass=${t} .layoutMaterial=${this.layout.material} .config=${{
			type: `custom:${n}`,
			...i
		}}></${a}>`;
	}
}, pr = /* #__PURE__ */ Object.assign({ "../styles/neumorphic/index.ts": ut });
for (let e of Object.values(pr)) Vn(e.default);
for (let e of en) Yn(e, Zn), Qn(e.name, e.name);
q("nh-editor", $n), q("nh-panel", fr);
