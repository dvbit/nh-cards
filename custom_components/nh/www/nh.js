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
})(e) : e, { is: m, defineProperty: h, getOwnPropertyDescriptor: g, getOwnPropertyNames: _, getOwnPropertySymbols: v, getPrototypeOf: y } = Object, b = globalThis, x = b.trustedTypes, ee = x ? x.emptyScript : "", te = b.reactiveElementPolyfillSupport, S = (e, t) => e, C = {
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
}, ne = (e, t) => !m(e, t), re = {
	attribute: !0,
	type: String,
	converter: C,
	reflect: !1,
	useDefault: !1,
	hasChanged: ne
};
Symbol.metadata ??= Symbol("metadata"), b.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var w = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = re) {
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
		return this.elementProperties.get(e) ?? re;
	}
	static _$Ei() {
		if (this.hasOwnProperty(S("elementProperties"))) return;
		let e = y(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(S("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(S("properties"))) {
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
			let i = (n.converter?.toAttribute === void 0 ? C : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? C : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? ne)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
w.elementStyles = [], w.shadowRootOptions = { mode: "open" }, w[S("elementProperties")] = /* @__PURE__ */ new Map(), w[S("finalized")] = /* @__PURE__ */ new Map(), te?.({ ReactiveElement: w }), (b.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var ie = globalThis, ae = (e) => e, T = ie.trustedTypes, oe = T ? T.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, se = "$lit$", E = `lit$${Math.random().toFixed(9).slice(2)}$`, ce = "?" + E, le = `<${ce}>`, D = document, O = () => D.createComment(""), k = (e) => e === null || typeof e != "object" && typeof e != "function", ue = Array.isArray, de = (e) => ue(e) || typeof e?.[Symbol.iterator] == "function", fe = "[ 	\n\f\r]", A = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, pe = /-->/g, me = />/g, j = RegExp(`>|${fe}(?:([^\\s"'>=/]+)(${fe}*=${fe}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), he = /'/g, ge = /"/g, _e = /^(?:script|style|textarea|title)$/i, ve = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), M = ve(1), N = ve(2), P = Symbol.for("lit-noChange"), F = Symbol.for("lit-nothing"), ye = /* @__PURE__ */ new WeakMap(), I = D.createTreeWalker(D, 129);
function be(e, t) {
	if (!ue(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return oe === void 0 ? t : oe.createHTML(t);
}
var xe = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = A;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === A ? c[1] === "!--" ? o = pe : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = j) : (_e.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = j) : o = me : o === j ? c[0] === ">" ? (o = i ?? A, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? j : c[3] === "\"" ? ge : he) : o === ge || o === he ? o = j : o === pe || o === me ? o = A : (o = j, i = void 0);
		let d = o === j && e[t + 1].startsWith("/>") ? " " : "";
		a += o === A ? n + le : l >= 0 ? (r.push(s), n.slice(0, l) + se + n.slice(l) + E + d) : n + E + (l === -2 ? t : d);
	}
	return [be(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, Se = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = xe(t, n);
		if (this.el = e.createElement(l, r), I.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = I.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(se)) {
					let t = u[o++], n = i.getAttribute(e).split(E), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? Te : r[1] === "?" ? Ee : r[1] === "@" ? De : R
					}), i.removeAttribute(e);
				} else e.startsWith(E) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (_e.test(i.tagName)) {
					let e = i.textContent.split(E), t = e.length - 1;
					if (t > 0) {
						i.textContent = T ? T.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], O()), I.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], O());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ce) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(E, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += E.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = D.createElement("template");
		return n.innerHTML = e, n;
	}
};
function L(e, t, n = e, r) {
	if (t === P) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = k(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = L(e, i._$AS(e, t.values), i, r)), t;
}
var Ce = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? D).importNode(t, !0);
		I.currentNode = r;
		let i = I.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new we(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Oe(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = I.nextNode(), a++);
		}
		return I.currentNode = D, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, we = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = F, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = L(this, e, t), k(e) ? e === F || e == null || e === "" ? (this._$AH !== F && this._$AR(), this._$AH = F) : e !== this._$AH && e !== P && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? de(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== F && k(this._$AH) ? this._$AA.nextSibling.data = e : this.T(D.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Se.createElement(be(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new Ce(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = ye.get(e.strings);
		return t === void 0 && ye.set(e.strings, t = new Se(e)), t;
	}
	k(t) {
		ue(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(O()), this.O(O()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = ae(e).nextSibling;
			ae(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, R = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = F, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = F;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = L(this, e, t, 0), a = !k(e) || e !== this._$AH && e !== P, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = L(this, r[n + o], t, o), s === P && (s = this._$AH[o]), a ||= !k(s) || s !== this._$AH[o], s === F ? e = F : e !== F && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === F ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, Te = class extends R {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === F ? void 0 : e;
	}
}, Ee = class extends R {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== F);
	}
}, De = class extends R {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = L(this, e, t, 0) ?? F) === P) return;
		let n = this._$AH, r = e === F && n !== F || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== F && (n === F || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, Oe = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		L(this, e);
	}
};
(0, ie.litHtmlPolyfillSupport)?.(Se, we), (ie.litHtmlVersions ??= []).push("3.3.3");
var ke = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new we(t.insertBefore(O(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, Ae = globalThis, z = class extends w {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ke(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return P;
	}
};
z._$litElement$ = !0, z.finalized = !0, Ae.litElementHydrateSupport?.({ LitElement: z }), (0, Ae.litElementPolyfillSupport)?.({ LitElement: z }), (Ae.litElementVersions ??= []).push("4.2.2");
// node_modules/lit-html/directive.js
var je = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, Me = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), Ne = class {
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
}, Pe = "important", Fe = " !" + Pe, Ie = Me(class extends Ne {
	constructor(e) {
		if (super(e), e.type !== je.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
				let t = typeof r == "string" && r.endsWith(Fe);
				e.includes("-") || t ? n.setProperty(e, t ? r.slice(0, -11) : r, t ? Pe : "") : n[e] = r;
			}
		}
		return P;
	}
}), Le = {
	tap: "tap_action",
	hold: "hold_action",
	double_tap: "double_tap_action"
};
function Re(e, t) {
	return e[Le[t]] ?? { action: t === "tap" ? "more-info" : "none" };
}
var ze = (e) => !!e && e !== "none";
function Be(e, t, n, r = {}) {
	return Re(t, n).action === "none" ? "none" : ze(t.confirm) && !r.confirmed ? "needs-confirm" : (e.dispatchEvent(new CustomEvent("hass-action", {
		bubbles: !0,
		composed: !0,
		detail: {
			config: t,
			action: n
		}
	})), "fired");
}
var Ve = "button, a, input, select, textarea, [role=switch], [role=slider], [role=radio], [role=button], [data-nh-control]", He = (e) => e.composedPath().some((t) => t instanceof Element && t !== e.currentTarget && t.matches(Ve));
function Ue(e, t) {
	let n = /* @__PURE__ */ new WeakMap(), r = (e) => {
		let t = e.currentTarget, r = n.get(t);
		return r || n.set(t, r = { held: !1 }), r;
	}, i = (e) => {
		e.holdTimer && clearTimeout(e.holdTimer), e.holdTimer = void 0;
	}, a = (t) => Re(e.config, t).action !== "none";
	return {
		onPointerDown: (t) => {
			if (He(t) || !a("hold")) return;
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
			if (He(n)) return;
			let i = r(n);
			i.held ? i.held = !1 : a("double_tap") ? i.tapTimer ? (clearTimeout(i.tapTimer), i.tapTimer = void 0, e.act("double_tap")) : i.tapTimer = setTimeout(() => {
				i.tapTimer = void 0, t();
			}, 250) : t();
		}
	};
}
// styles/neumorphic/cards/icons.ts
var B = (e) => M`<svg class="nh-key-icon et-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`, We = {
	"mdi:lightbulb": () => B(N`<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>`),
	"mdi:lock": () => B(N`<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>`),
	"mdi:lock-open-variant": () => B(N`<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>`),
	"mdi:toggle-switch": () => B(N`<rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="16" cy="12" r="2.5"/>`),
	"mdi:toggle-switch-outline": () => B(N`<rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="8" cy="12" r="2.5"/>`),
	"mdi:help-circle": () => B(N`<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>`)
};
function Ge(e, t = {}) {
	let n = We[e === "mdi:lock" && t.unlocked ? "mdi:lock-open-variant" : e];
	return n ? n() : typeof customElements < "u" && customElements.get("ha-icon") ? M`<ha-icon class="nh-key-icon et-icon" icon=${e} aria-hidden="true"></ha-icon>` : We["mdi:help-circle"]();
}
// styles/neumorphic/cards/entity-tile.ts
var V = (e) => e && e[0].toUpperCase() + e.slice(1), Ke = (e) => e === "pending" || e === "unavailable" || e === "error" ? e : e === "on" ? "on" : "off", qe = (e, t) => {
	let { t: n, size: r, state: i } = t, a = t.config.entity?.startsWith("lock.") ?? !1, o = e.power.confirm, s = a && i === "off", c = Ge(e.icon, { unlocked: s }), l = M`<span class="nh-title et-name">${e.title}</span>`, u = i === "pending" || i === "unavailable" || i === "error" ? i : void 0, d = `${e.title}, ${e.status.text}`, f = () => {
		let s = i === "pending" ? "true" : void 0, c = e.power.available ? void 0 : "true";
		if (!a && (o === "none" || o === "tap")) return M`<button class="nh-switch" type="button" role="switch" aria-checked=${e.power.on ? "true" : "false"} data-state=${u ?? F}
        aria-busy=${s ?? F} aria-disabled=${c ?? F} aria-label=${d}
        @click=${() => {
			e.power.available && !e.power.pending && e.power.toggle();
		}}><span class="nh-switch-thumb"></span></button>`;
		if (o === "pin") {
			let i = r === "l" && e.keypad;
			return M`<button class="nh-key" type="button" aria-label=${n("confirm.enter_code")} aria-disabled=${c ?? F} data-state=${u ?? F}
        @click=${(n) => {
				if (!e.power.available) return;
				if (!i) {
					t.act("tap", { confirmed: !0 });
					return;
				}
				let r = n.currentTarget.closest(".et");
				r?.setAttribute("data-keypad", ""), queueMicrotask(() => r?.querySelector(".et-keypad .nh-key")?.focus());
			}}>${V(n("confirm.enter_code"))}</button>`;
		}
		let l = i !== "off", f = n(l ? "confirm.unlock" : "confirm.lock");
		return M`<nh-neumorphic-confirm-hold .label=${r === "s" ? n(l ? "confirm.unlock_short" : "confirm.lock_short") : V(f)} .state=${Ke(u ?? "off")} @nh-confirmed=${() => e.power.toggle()}></nh-neumorphic-confirm-hold>`;
	}, p = () => M`<div class="nh-well" data-tone=${e.status.tone}><span class="nh-dot"></span><span class="nh-state-text">${e.status.text}</span></div>`, m = (t) => t.status !== "ready" || !t.src ? M`<div class="nh-backdrop-frame" data-status=${t.status}><div class="nh-backdrop-inner"><div class="et-cap"><span class="nh-state-text">${e.title}</span><span class="nh-state-text">${e.status.text}</span></div></div></div>` : M`<div class="nh-backdrop-frame" data-status="ready" style=${Ie({
		"--nh-focus-x": `${t.focus.x}%`,
		"--nh-focus-y": `${t.focus.y}%`
	})}>
      <img class="nh-backdrop-image" src=${t.src} alt=${t.label ?? ""} loading="lazy" decoding="async" aria-hidden=${t.label ? F : "true"} />
      <div class="nh-backdrop-caption">${i === "error" ? F : M`<span class="nh-dot" data-tone=${e.status.tone}></span>`}${l}<span class="nh-state-text">${e.status.text}</span></div>
    </div>`, h;
	if (r === "s") h = M`<div class="et-head">${c}${l}${f()}</div>`;
	else if (t.backdrop) h = M`${m(t.backdrop)}<div class="et-foot">${c}${f()}</div>`;
	else if (a) h = M`<div class="et-head">${c}${l}${p()}</div><div class="et-foot et-wide">${f()}</div>`;
	else {
		let t = r === "l";
		h = M`<div class="et-head">${c}${l}</div>
      ${t ? M`<div class="et-hero"><span class="nh-hero">${e.status.text}</span></div>` : F}
      <div class="et-foot">${t ? M`<span></span>` : p()}${f()}</div>`;
	}
	let g = r === "l" && e.keypad ? M`<div class="et-keypad">
        <div class="et-head">${c}${l}<button class="nh-key" type="button" aria-label=${V(n("keypad.cancel"))}
          @click=${(e) => {
		let t = e.currentTarget.closest(".et");
		t?.removeAttribute("data-keypad"), t?.querySelector(".et-main .nh-key")?.focus();
	}}>✕</button></div>
        <nh-neumorphic-keypad .length=${e.keypad.length} .state=${Ke(u ?? "on")}
          .labels=${{
		clear: V(n("keypad.clear")),
		enter: V(n("keypad.enter")),
		display: V(n("keypad.display"))
	}}
          @nh-submit=${(t) => {
		t.currentTarget.closest(".et")?.removeAttribute("data-keypad"), e.keypad?.submit(t.detail.code);
	}}></nh-neumorphic-keypad>
      </div>` : F, _ = Re(t.config, "tap").action, v = Ue(t, () => {
		_ === "toggle" && o === "none" ? e.power.available && !e.power.pending && e.power.toggle() : _ === "more-info" ? t.act("tap", { confirmed: !0 }) : t.act("tap");
	});
	return M`<article class="nh-tile et" data-size=${r} data-state=${i} data-kind=${a ? "lock" : "switch"} aria-label=${d}
    @pointerdown=${v.onPointerDown} @pointerup=${v.onPointerUp} @pointercancel=${v.onPointerCancel} @click=${v.onClick}
    ><div class="et-main">${h}</div>${g}</article>`;
};
// src/core/define.ts
function H(e, t) {
	return !customElements.get(e) && (customElements.define(e, t), !0);
}
var Je = (e) => `nh-${e}`, U = (e, t) => `nh-${e}-${t}`, Ye = {
	attribute: !0,
	type: String,
	converter: C,
	reflect: !1,
	hasChanged: ne
}, Xe = (e = Ye, t, n) => {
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
function W(e) {
	return (t, n) => typeof n == "object" ? Xe(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function G(e) {
	return W({
		...e,
		state: !0,
		attribute: !1
	});
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/decorate.js
function K(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// styles/neumorphic/parts/confirm-hold.ts
var q = class extends z {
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
		return M`<button
      class="nh-confirm-hold"
      type="button"
      style=${`--nh-hold: ${this.holding ? 100 : 0}; --nh-hold-ms: ${this.holdMs}ms;`}
      data-state=${this.state}
      ?data-holding=${this.holding}
      aria-label=${this.label || F}
      aria-busy=${this.state === "pending" ? "true" : F}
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
K([W()], q.prototype, "label", void 0), K([W({
	type: Number,
	attribute: "hold-ms"
})], q.prototype, "holdMs", void 0), K([W({ reflect: !0 })], q.prototype, "state", void 0), K([G()], q.prototype, "holding", void 0);
// styles/neumorphic/parts/range.ts
var J = (e, t, n) => Math.min(n, Math.max(t, e)), Ze = (e, t) => t.max === t.min ? 0 : J((e - t.min) / (t.max - t.min), 0, 1);
function Y(e, t) {
	if (t.steps?.length) return t.steps.reduce((t, n) => Math.abs(n - e) < Math.abs(t - e) ? n : t, t.steps[0]);
	let n = t.step > 0 ? t.step : 1, r = Math.round((J(e, t.min, t.max) - t.min) / n), i = (String(n).split(".")[1] ?? "").length;
	return J(Number((t.min + r * n).toFixed(i)), t.min, t.max);
}
var Qe = (e, t) => Y(t.min + J(e, 0, 1) * (t.max - t.min), t);
function $e(e, t, n) {
	if (n.steps?.length) {
		let r = [...n.steps].sort((e, t) => e - t);
		return r[J(r.indexOf(Y(e, n)) + t, 0, r.length - 1)];
	}
	return Y(e + t * (n.step > 0 ? n.step : 1), n);
}
function et(e, t, n) {
	switch (e) {
		case "ArrowRight":
		case "ArrowUp": return $e(t, 1, n);
		case "ArrowLeft":
		case "ArrowDown": return $e(t, -1, n);
		case "PageUp": return $e(t, 10, n);
		case "PageDown": return $e(t, -10, n);
		case "Home": return Y(n.min, n);
		case "End": return Y(n.max, n);
		default: return;
	}
}
function tt(e, t) {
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
var X = class extends z {
	constructor(...e) {
		super(...e), this.value = 0, this.min = 0, this.max = 100, this.step = 1, this.label = "", this.valueText = "", this.state = "on", this.dragging = !1, this.emit = tt((e) => this.fire("nh-change", e), 150), this.down = (e) => {
			this.state !== "unavailable" && (this.dragging = !0, e.currentTarget.setPointerCapture?.(e.pointerId), this.move(this.at(e), !1));
		}, this.moveEv = (e) => {
			this.dragging && this.move(this.at(e), !1);
		}, this.up = (e) => {
			this.dragging && (this.dragging = !1, this.move(this.at(e), !0));
		}, this.key = (e) => {
			let t = et(e.key, Y(this.value, this.range), this.range);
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
		return Qe((e.clientX - t.left - 14) / n, this.range);
	}
	render() {
		let e = Ze(this.value, this.range) * 100, t = this.steps?.length;
		return M`<div
      class="nh-slider"
      style=${`--nh-value: ${e};${t ? ` --nh-steps: ${t};` : ""}`}
      data-state=${this.state}
      ?data-steps=${!!t}
      ?data-dragging=${this.dragging}
      role="slider"
      tabindex=${this.state === "unavailable" ? -1 : 0}
      aria-label=${this.label || F}
      aria-valuemin=${this.min}
      aria-valuemax=${this.max}
      aria-valuenow=${this.value}
      aria-valuetext=${this.valueText || F}
      aria-orientation="horizontal"
      aria-disabled=${this.state === "unavailable" ? "true" : F}
      aria-busy=${this.state === "pending" ? "true" : F}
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
K([W({ type: Number })], X.prototype, "value", void 0), K([W({ type: Number })], X.prototype, "min", void 0), K([W({ type: Number })], X.prototype, "max", void 0), K([W({ type: Number })], X.prototype, "step", void 0), K([W({ attribute: !1 })], X.prototype, "steps", void 0), K([W()], X.prototype, "label", void 0), K([W({ attribute: "value-text" })], X.prototype, "valueText", void 0), K([W({ reflect: !0 })], X.prototype, "state", void 0), K([G()], X.prototype, "dragging", void 0);
// styles/neumorphic/parts/dial.ts
var nt = 270;
function rt(e, t) {
	let n = ((Math.atan2(e, -t) * 180 / Math.PI + 360) % 360 + nt / 2) % 360;
	return n <= nt ? n / nt : +(n - nt < 45);
}
var Z = class extends z {
	constructor(...e) {
		super(...e), this.value = 0, this.min = 0, this.max = 100, this.step = 1, this.label = "", this.unit = "", this.valueText = "", this.state = "on", this.dragging = !1, this.emit = tt((e) => this.fire("nh-change", e), 150), this.down = (e) => {
			this.state !== "unavailable" && (this.dragging = !0, e.currentTarget.setPointerCapture?.(e.pointerId), this.move(this.at(e), !1));
		}, this.moveEv = (e) => {
			this.dragging && this.move(this.at(e), !1);
		}, this.up = (e) => {
			this.dragging && (this.dragging = !1, this.move(this.at(e), !0));
		}, this.key = (e) => {
			let t = et(e.key, Y(this.value, this.range), this.range);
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
		return Qe(rt(e.clientX - (t.left + t.width / 2), e.clientY - (t.top + t.height / 2)), this.range);
	}
	render() {
		return M`<div
      class="nh-dial"
      style=${`--nh-value: ${Ze(this.value, this.range) * 100};`}
      data-state=${this.state}
      ?data-dragging=${this.dragging}
      role="slider"
      tabindex=${this.state === "unavailable" ? -1 : 0}
      aria-label=${this.label || F}
      aria-valuemin=${this.min}
      aria-valuemax=${this.max}
      aria-valuenow=${this.value}
      aria-valuetext=${this.valueText || `${this.value}${this.unit ? ` ${this.unit}` : ""}`}
      aria-disabled=${this.state === "unavailable" ? "true" : F}
      aria-busy=${this.state === "pending" ? "true" : F}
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
K([W({ type: Number })], Z.prototype, "value", void 0), K([W({ type: Number })], Z.prototype, "current", void 0), K([W({ type: Number })], Z.prototype, "min", void 0), K([W({ type: Number })], Z.prototype, "max", void 0), K([W({ type: Number })], Z.prototype, "step", void 0), K([W()], Z.prototype, "label", void 0), K([W()], Z.prototype, "unit", void 0), K([W({ attribute: "value-text" })], Z.prototype, "valueText", void 0), K([W({ reflect: !0 })], Z.prototype, "state", void 0), K([G()], Z.prototype, "dragging", void 0);
// styles/neumorphic/parts/keypad.ts
var Q = class extends z {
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
		return M`<div class="nh-keypad" data-state=${this.state} aria-busy=${this.state === "pending" ? "true" : F}>
      <div class="nh-well nh-keypad-display" role="status" aria-label=${this.labels.display || F}>${e || M`&nbsp;`}</div>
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
		].map((e) => M`<button class="nh-key" type="button" @click=${() => this.add(e)}>${e}</button>`)}
        <button class="nh-key" type="button" aria-label=${this.labels.clear || F} @click=${() => this.reset()}>⌫</button>
        <button class="nh-key" type="button" @click=${() => this.add("0")}>0</button>
        <button class="nh-key" data-variant="primary" type="button" aria-label=${this.labels.enter || F} @click=${() => this.submit()}>↵</button>
      </div>
    </div>`;
	}
};
K([W({ type: Number })], Q.prototype, "length", void 0), K([W({ attribute: !1 })], Q.prototype, "labels", void 0), K([W({ reflect: !0 })], Q.prototype, "state", void 0), K([G()], Q.prototype, "count", void 0);
// styles/neumorphic/parts/index.ts
function it() {
	H(U("neumorphic", "slider"), X), H(U("neumorphic", "dial"), Z), H(U("neumorphic", "confirm-hold"), q), H(U("neumorphic", "keypad"), Q);
}
// styles/neumorphic/index.ts
var at = /* @__PURE__ */ t({ default: () => ot });
it();
var ot = {
	id: "neumorphic",
	css: `${n}\n${r}\n${i}`,
	compositions: { "entity-tile": qe }
}, st = (e) => ({
	available: e.available ?? !0,
	pending: e.pending ?? !1,
	confirm: e.confirm ?? "none"
}), ct = (e) => ({
	...st(e),
	kind: "toggle",
	case: "default",
	on: e.on,
	toggle: e.toggle
}), lt = (e) => ({
	...st(e),
	kind: "state",
	case: "default",
	text: e.text,
	tone: e.tone
}), ut = (e) => ({
	...st(e),
	kind: "keypad",
	case: "default",
	length: e.length,
	submit: e.submit
});
// src/cards/dev-test/logic.ts
function dt(e, t) {
	let n = t.entity ? e.states[t.entity] : void 0, r = !n || n.state === "unavailable" || n.state === "unknown", i = !r && n.state === "on", a = t.entity ?? "", o = a.split(".")[0] ?? "";
	return {
		state: r ? "unavailable" : i ? "on" : "off",
		title: t.name ?? t.label ?? n?.attributes.friendly_name ?? (a || "NH"),
		power: ct({
			on: i,
			available: !r,
			toggle: () => void e.callService?.(o, "toggle", { entity_id: a })
		}),
		status: lt({
			text: r ? "unavailable" : n.state,
			tone: r ? "unavailable" : i ? "on" : "off",
			available: !r
		})
	};
}
var ft = {
	name: "dev-test",
	internal: !0,
	schema: [{
		name: "label",
		kind: "string"
	}],
	watched: (e) => e.entity ? [e.entity] : [],
	logic: dt,
	stubConfig: () => ({
		entity: "light.example",
		label: "NH test card"
	})
}, pt = 15e3, mt = [
	"switch",
	"input_boolean",
	"light",
	"lock"
], ht = (e) => mt.includes(e), gt = (e) => e.split(".")[0] ?? "", _t = {
	none: 0,
	tap: 1,
	hold: 2,
	pin: 3
};
function vt(e, t, n) {
	let r = n ?? "none";
	if (e !== "lock") return r;
	let i = t?.attributes.code_format ? "pin" : "hold";
	return _t[r] > _t[i] ? r : i;
}
function yt(e, t) {
	let n = gt(e.entity ?? ""), r = n === "lock";
	return {
		...e,
		tap_action: e.tap_action ?? { action: r ? "more-info" : "toggle" },
		hold_action: e.hold_action ?? { action: r ? "none" : "more-info" },
		double_tap_action: e.double_tap_action ?? { action: "none" },
		confirm: vt(n, e.entity ? t?.states[e.entity] : void 0, e.confirm)
	};
}
var bt = (e) => e.local;
function $(e) {
	e.pending?.timer !== void 0 && clearTimeout(e.pending.timer), e.pending = void 0;
}
var xt = (e) => e instanceof Error ? e.message : typeof e == "object" && e && "message" in e ? String(e.message) : String(e), St = {
	switch: "mdi:toggle-switch",
	input_boolean: "mdi:toggle-switch-outline",
	light: "mdi:lightbulb",
	lock: "mdi:lock"
};
function Ct(e, t, n) {
	let r = t.entity ?? "", i = gt(r), a = e.states[r], o = bt(n), s = n.t, c = t.name ?? a?.attributes.friendly_name ?? r, l = ht(i), u = t.icon ?? a?.attributes.icon ?? (l ? St[i] : "mdi:help-circle"), d = ct({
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
		status: lt({
			text: e,
			tone: "alarm",
			available: !1
		})
	});
	if (!l) return f(s("entity-tile.unsupported", { domain: i }));
	let p = a?.state, m = !a || p === "unavailable" || p === "unknown";
	o.pending && a && !o.pending.timedOut && p !== o.pending.from && $(o), o.pending?.timedOut && a !== o.pending.ref && $(o), o.failure && a !== o.failure.ref && (o.failure = void 0);
	let h = i === "lock", g = h ? p === "locked" : p === "on", _ = g ? "on" : "off", v, y = g ? "on" : "off", b = !1;
	if (h && (p === "locked" || p === "unlocked" || p === "open") && (o.lastLock = p === "locked" ? "on" : "off"), m ? (g = !1, y = "unavailable", _ = "unavailable", v = s("state.unavailable")) : h ? (p === "locking" ? (b = !0, g = !0, v = s("state.locking")) : p === "unlocking" ? (b = !0, g = !1, v = s("state.unlocking")) : p === "opening" ? (b = !0, g = !1, v = s("state.opening")) : p === "jammed" ? (g = (o.lastLock ?? "off") === "on", _ = "alarm", v = s("state.jammed")) : v = s(p === "open" ? "state.open" : g ? "state.locked" : "state.unlocked"), y = b ? "pending" : g ? "on" : "off") : v = s(g ? "state.on" : "state.off"), !m && o.pending && !o.pending.timedOut && (b = !0, y = "pending", g = !g, v = s("state.pending")), !m && o.failure) return f(s("entity-tile.failed", { message: o.failure.message }), g);
	if (!m && o.pending?.timedOut) return f(s("entity-tile.no_response", { name: c }), g);
	let x = vt(i, a, t.confirm), ee = h && x === "pin", te = (t, s) => {
		if (m) return;
		$(o), o.failure = void 0;
		let c = a, l = setTimeout(() => {
			o.pending && (o.pending.timedOut = !0), n.rerender();
		}, pt);
		o.pending = {
			from: p ?? "",
			ref: c,
			timedOut: !1,
			timer: l
		}, n.onDispose(() => $(o)), n.rerender(), Promise.resolve(e.callService?.(i, t, {
			entity_id: r,
			...s
		})).catch((t) => {
			$(o), o.failure = {
				message: xt(t),
				ref: e.states[r]
			}, n.rerender();
		});
	}, S = (e) => {
		h ? te(g ? "unlock" : "lock", e ? { code: e } : void 0) : te("toggle");
	}, C = {
		state: y,
		title: c,
		icon: u,
		power: ct({
			on: g,
			available: !m,
			pending: b,
			confirm: x,
			toggle: () => S()
		}),
		status: lt({
			text: v,
			tone: _,
			available: !m,
			pending: b
		})
	};
	return ee && (C.keypad = ut({
		available: !m,
		confirm: "pin",
		submit: (e) => S(e)
	})), C;
}
// src/cards/index.ts
var wt = [ft, {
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
	resolveConfig: (e) => yt(e),
	logic: Ct,
	stubConfig: (e) => ({ entity: Object.keys(e.states).find((e) => ht(gt(e))) ?? "switch.example" })
}], Tt = (e) => wt.find((t) => t.name === e), Et = {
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
}, Dt = 1280, Ot = {
	x: 50,
	y: 50
};
function kt(e) {
	let t = Math.max(1, Math.round(e.width * e.dpr)), n = Math.max(1, Math.round(e.height * e.dpr)), r = Math.min(1, Dt / Math.max(t, n));
	return {
		width: Math.max(1, Math.round(t * r)),
		height: Math.max(1, Math.round(n * r))
	};
}
function At(e, t) {
	let n = Math.max(t.width, t.height), r = [
		256,
		512,
		1024
	].find((e) => e >= n) ?? 1024;
	return e.replace(/^(\/api\/image\/serve\/[^/]+)\/(?:original|\d+x\d+)$/, `$1/${r}x${r}`);
}
function jt(e, t) {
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
function Mt(e, t, n, r = {}) {
	if (!e) return;
	let { source: i, url: a } = jt(e, t), o = {
		kind: "backdrop",
		case: "default",
		source: i,
		focus: e.focus ?? Ot,
		refresh: i === "entity" ? e.refresh ?? 0 : 0
	};
	return a ? {
		...o,
		src: At(a, kt(n)),
		status: r.loaded ? "ready" : "loading"
	} : {
		...o,
		status: "missing"
	};
}
var Nt = class {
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
}, Pt = async (e) => {
	let t = new Image();
	t.decoding = "async", t.src = e, await t.decode();
}, Ft = (e, t) => t ? `${e}${e.includes("?") ? "&" : "?"}_nh=${t}` : e, It = class {
	constructor(e, t = Pt) {
		this.changed = e, this.load = t, this.missing = !1, this.visible = !1;
	}
	resolve(e, t, n) {
		let r = Mt(e, t, n);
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
		t !== this.key && (this.loader?.dispose(), this.loader = void 0, this.key = t, e ? (this.loader = new Nt({
			refresh: e.refresh,
			url: (t) => Ft(e.src, t),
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
}, Lt = "https://fonts.googleapis.com/css2", Rt = /^family=[A-Za-z0-9+:;@.,=&-]+$/, zt = 600, Bt = (e) => e.trim().replace(/^(["'])(.*)\1$/, "$2").trim();
function Vt(e) {
	let t = Bt(e ?? "");
	if (!(!t || t.toLowerCase() === "none" || t.length > zt || !Rt.test(t))) return `${Lt}?${t}${/(^|&)display=/.test(t) ? "" : "&display=swap"}`;
}
function Ht(e) {
	return (Array.isArray(e) ? e : [e]).map((e) => e.trim()).filter(Boolean).map((e) => e.startsWith("family=") ? e : `family=${e.replace(/\s+/g, "+")}`).join("&");
}
function Ut(e, t) {
	let n = e.trim();
	return /[,"']/.test(n) ? n : t === "mono" ? `"${n}", ui-monospace, "SF Mono", Menlo, monospace` : `"${n}", ui-sans-serif, system-ui, sans-serif`;
}
function Wt(e) {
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
			t[`--nh-font-${n}-custom`] = Ut(r, n);
		}
	}
	let n = e.google;
	if (n === !1) t["--nh-font-google-custom"] = "none";
	else if (n !== void 0) {
		let e = typeof n == "string" || Array.isArray(n) ? Ht(n) : "";
		if (!Vt(e)) return {
			vars: {},
			error: "font.google must be Google family names or a family=… query"
		};
		t["--nh-font-google-custom"] = JSON.stringify(e);
	}
	return { vars: t };
}
function Gt(e, t) {
	for (let t of [
		"--nh-font-sans-custom",
		"--nh-font-mono-custom",
		"--nh-font-google-custom"
	]) e.style.removeProperty(t);
	let { vars: n, error: r } = Wt(t);
	for (let [t, r] of Object.entries(n)) e.style.setProperty(t, r);
	return r;
}
function Kt(e, t = document) {
	let n = Vt(getComputedStyle(e).getPropertyValue("--nh-font-google"));
	if (!n) return;
	let r = t.head;
	if (!r || [...r.querySelectorAll("link[data-nh-fonts]")].some((e) => e.getAttribute("href") === n)) return n;
	let i = t.createElement("link");
	return i.rel = "stylesheet", i.href = n, i.setAttribute("data-nh-fonts", ""), r.appendChild(i), n;
}
// i18n/en.json
var qt = {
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
}, Jt = {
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
}, Yt = {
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
}, Xt = {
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
}, Zt = {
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
}, Qt = [
	"en",
	"it",
	"es",
	"de",
	"fr"
], $t = {
	en: qt,
	it: Jt,
	es: Yt,
	de: Xt,
	fr: Zt
};
function en(e) {
	let t = (e?.locale?.language ?? e?.language ?? "en").toLowerCase().split(/[-_]/)[0];
	return Qt.includes(t) ? t : "en";
}
function tn(e) {
	return (t, n) => {
		let r = $t[e][t] ?? $t.en[t] ?? t;
		return n ? r.replace(/\{(\w+)\}/g, (e, t) => t in n ? String(n[t]) : e) : r;
	};
}
var nn = (e) => tn(en(e)), rn = [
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
], an = (e) => typeof e == "object" && !!e && !Array.isArray(e);
function on(e) {
	if (e === void 0 || e === !1) return;
	if (!an(e)) return "background: expected an object or false";
	let t = [
		"image",
		"entity",
		"area"
	].filter((t) => e[t] !== void 0);
	if (t.length !== 1) return "background: exactly one of image, entity or area is required";
	for (let n of t) if (typeof e[n] != "string" || e[n] === "") return `background.${n}: expected a non-empty string`;
	if (e.focus !== void 0) {
		let t = e.focus;
		if (!(an(t) && [t.x, t.y].every((e) => typeof e == "number" && e >= 0 && e <= 100))) return "background.focus: x and y must be numbers from 0 to 100";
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
function sn(e, t) {
	if (t === void 0) return e.required ? `${e.name}: required` : void 0;
	switch (e.kind) {
		case "string":
		case "entity": return typeof t == "string" ? void 0 : `${e.name}: expected a string`;
		case "entities": return Array.isArray(t) && t.every((e) => typeof e == "string") ? void 0 : `${e.name}: expected a list of entity ids`;
		case "select": return typeof t == "string" && (e.options ?? []).includes(t) ? void 0 : `${e.name}: expected one of ${(e.options ?? []).join(", ")}`;
		case "boolean": return typeof t == "boolean" ? void 0 : `${e.name}: expected true or false`;
		case "number": return typeof t == "number" ? void 0 : `${e.name}: expected a number`;
		case "action": return an(t) && typeof t.action == "string" ? void 0 : `${e.name}: expected an object with an action`;
		case "background": return on(t);
	}
}
function cn(e, t = []) {
	if (!an(e)) return {
		ok: !1,
		message: "config: expected an object"
	};
	let n = [...rn, ...t];
	for (let t of n) {
		let n = sn(t, e[t.name]);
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
function ln(e = []) {
	return [...rn, ...e].filter((e) => e.kind !== "background" && e.kind !== "action").map((e) => {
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
var un = /* @__PURE__ */ new Map();
function dn(e) {
	un.set(e.id, e);
}
var fn = (e) => un.get(e), pn = () => [...un.values()].sort((e, t) => e.id.localeCompare(t.id));
function mn(e) {
	let t = e?.themes, n = t?.theme, r = n ? t?.themes?.[n]?.["nh-material"] : void 0;
	return typeof r == "string" && r ? r : void 0;
}
function hn({ card: e, layout: t, hass: n }) {
	return e || t || mn(n) || pn()[0]?.id;
}
var gn = (e) => e?.themes?.darkMode ? "dark" : "light";
// src/core/card-element.ts
function _n(e, t) {
	if (e.internal) return !0;
	let n = Et.cards[e.name];
	return n ? n.styles === "*" || n.styles.includes(t) : !1;
}
var vn = class extends z {
	constructor(...e) {
		super(...e), this.local = {}, this.disposers = [], this.backdrops = new It(() => this.requestUpdate()), this.onScreen = !0, this.updateVisibility = () => this.backdrops.setVisible(this.isConnected && this.onScreen && document.visibilityState !== "hidden");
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
		let t = cn(e, this.definition.schema);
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
		return !t || !n || !this._config || en(t) !== en(n) || gn(t) !== gn(n) || t.themes?.theme !== n.themes?.theme || t.areas !== n.areas && this._config.background ? !0 : this.definition.watched(this._config).some((e) => t.states[e] !== n.states[e]);
	}
	render() {
		let e = this.hass, t = nn(e), n = (e) => (this.setAttribute("data-state", "error"), M`<div class="nh-error" role="alert" data-error=${e.kind}>${t(this.errorKey(e.kind), e.params)}</div>`);
		if (this.configError) return n({
			kind: "invalid_config",
			params: { message: this.configError }
		});
		if (!this._config || !e) return M`${F}`;
		try {
			let r = this.definition.resolveConfig?.(this._config) ?? this._config, i = hn({
				card: r.material,
				layout: this.layoutMaterial,
				hass: e
			}), a = i ? fn(i) : void 0;
			if (!a) return n({ kind: "no_style" });
			if (!_n(this.definition, a.id)) return n({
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
			}), c = r.frame ?? "default", l = r.size ?? "m", d = gn(e);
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
				act: (e, t) => Be(this, r, e, t)
			};
			return M`${a.css ? M`<style>${u(a.css)}</style>` : F}<div class="nh-root" data-material=${a.id} data-frame=${c} data-mode=${d} data-state=${s.state} data-size=${l}>${o(s, f)}</div>`;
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
		t !== this.fontKey && this._config && (this.fontKey = t, Kt(this));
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
function yn(e, t = vn) {
	let n = class extends t {
		static {
			this.definition = e;
		}
	};
	return H(Je(e.name), n), n;
}
// hosts/lovelace/base-card.ts
var bn = {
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
}, xn = class extends vn {
	static {
		this.styles = [vn.styles, d`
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
		return bn[this.config?.size ?? "m"].rows;
	}
	getGridOptions() {
		return bn[this.config?.size ?? "m"];
	}
};
function Sn(e, t) {
	window.customCards = window.customCards ?? [];
	let n = `nh-${e}`;
	window.customCards.some((e) => e.type === n) || window.customCards.push({
		type: n,
		name: t,
		preview: !1
	});
}
// hosts/lovelace/editor.ts
var Cn = class extends z {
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
		let e = Tt(String(this._config?.type ?? "").replace(/^custom:nh-/, "").replace(/^nh-/, ""));
		return !this._config || !e ? M`${F}` : M`<ha-form .hass=${this.hass} .data=${this._config} .schema=${ln(e.schema)} .computeLabel=${(e) => e.name} @value-changed=${this.changed}></ha-form>`;
	}
}, wn = Symbol.for(""), Tn = (e) => {
	if (e?.r === wn) return e?._$litStatic$;
}, En = (e) => ({
	_$litStatic$: e,
	r: wn
}), Dn = /* @__PURE__ */ new Map(), On = ((e) => (t, ...n) => {
	let r = n.length, i, a, o = [], s = [], c, l = 0, u = !1;
	for (; l < r;) {
		for (c = t[l]; l < r && (a = n[l], (i = Tn(a)) !== void 0);) c += i + t[++l], u = !0;
		l !== r && s.push(a), o.push(c), l++;
	}
	if (l === r && o.push(t[r]), u) {
		let e = o.join("$$lit$$");
		(t = Dn.get(e)) === void 0 && (o.raw = o, Dn.set(e, t = o)), n = s;
	}
	return e(t, ...n);
})(M), kn = [
	"sun",
	"mon",
	"tue",
	"wed",
	"thu",
	"fri",
	"sat"
], An = (e) => e === void 0 ? void 0 : Array.isArray(e) ? e : [e];
function jn(e, t) {
	if (t === void 0) return;
	if (typeof t == "number") return t;
	let n = Number(e.states[t]?.state ?? t);
	return Number.isFinite(n) ? n : void 0;
}
function Mn(e) {
	let [t = 0, n = 0, r = 0] = e.split(":").map(Number);
	return t * 3600 + n * 60 + r;
}
function Nn(e, t) {
	switch (e.condition) {
		case "state": {
			let n = t.hass.states[e.entity]?.state;
			if (n === void 0) return !1;
			let r = An(e.state), i = An(e.state_not);
			return (!r || r.includes(n)) && (!i || !i.includes(n));
		}
		case "numeric_state": {
			let n = t.hass.states[e.entity]?.state, r = n === void 0 ? NaN : Number(n);
			if (!Number.isFinite(r)) return !1;
			let i = jn(t.hass, e.above), a = jn(t.hass, e.below);
			return (i === void 0 || r > i) && (a === void 0 || r < a);
		}
		case "user": return !!t.hass.user && e.users.includes(t.hass.user.id);
		case "screen": return (t.matchMedia ?? ((e) => typeof window < "u" && window.matchMedia ? window.matchMedia(e).matches : !1))(e.media_query);
		case "time": {
			let n = t.now ?? /* @__PURE__ */ new Date();
			if (e.weekday && !e.weekday.includes(kn[n.getDay()])) return !1;
			let r = n.getHours() * 3600 + n.getMinutes() * 60 + n.getSeconds(), i = e.after === void 0 ? void 0 : Mn(e.after), a = e.before === void 0 ? void 0 : Mn(e.before);
			return i !== void 0 && a !== void 0 && i > a ? r >= i || r < a : (i === void 0 || r >= i) && (a === void 0 || r < a);
		}
		case "and": return e.conditions.every((e) => Nn(e, t));
		case "or": return e.conditions.some((e) => Nn(e, t));
		case "not": return !e.conditions.some((e) => Nn(e, t));
		default: return !1;
	}
}
function Pn(e, t) {
	return !e || (Array.isArray(e) ? e : [e]).every((e) => Nn(e, t));
}
// hosts/panel/nh-panel.ts
var Fn = /^nh-[a-z0-9-]+$/, In = class extends z {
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
		let e = Gt(this, this.layout.font);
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
		if (!e) return M`${F}`;
		let t = nn(e), n = { hass: e }, r = (this.layout.views ?? []).filter((e) => Pn(e.visible, n));
		if (!r.length) return M`<p class="empty">${t("panel.empty")}</p>`;
		let i = r.find((e) => e.id === this._view) ?? r[0], a = (i.slots ?? []).filter((e) => Fn.test(e.card) && Pn(e.visible, n));
		return M`
      <nav>${r.map((e) => M`<button ?aria-current=${e.id === i.id} @click=${() => this._view = e.id}>${this.titleOf(e)}</button>`)}</nav>
      <div class="slots">${a.map((t) => this.mount(t, e))}</div>
    `;
	}
	mount(e, t) {
		let { card: n, visible: r, ...i } = e, a = En(n);
		return On`<${a} .hass=${t} .layoutMaterial=${this.layout.material} .config=${{
			type: `custom:${n}`,
			...i
		}}></${a}>`;
	}
}, Ln = /* #__PURE__ */ Object.assign({ "../styles/neumorphic/index.ts": at });
for (let e of Object.values(Ln)) dn(e.default);
for (let e of wt) yn(e, xn), Sn(e.name, e.name);
H("nh-editor", Cn), H("nh-panel", In);
