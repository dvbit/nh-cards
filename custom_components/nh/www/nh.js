// src/controls/index.ts
var e = (e) => ({
	available: e.available ?? !0,
	pending: e.pending ?? !1,
	confirm: e.confirm ?? "none"
}), t = (t) => ({
	...e(t),
	kind: "toggle",
	case: "default",
	on: t.on,
	toggle: t.toggle
}), n = (t) => ({
	...e(t),
	kind: "state",
	case: "default",
	text: t.text,
	tone: t.tone
});
// src/cards/dev-test/logic.ts
function r(e, r) {
	let i = r.entity ? e.states[r.entity] : void 0, a = !i || i.state === "unavailable" || i.state === "unknown", o = !a && i.state === "on", s = r.entity ?? "", c = s.split(".")[0] ?? "";
	return {
		state: a ? "unavailable" : o ? "on" : "off",
		title: r.name ?? r.label ?? i?.attributes.friendly_name ?? (s || "NH"),
		power: t({
			on: o,
			available: !a,
			toggle: () => void e.callService?.(c, "toggle", { entity_id: s })
		}),
		status: n({
			text: a ? "unavailable" : i.state,
			tone: a ? "unavailable" : o ? "on" : "off",
			available: !a
		})
	};
}
// src/cards/index.ts
var i = [{
	name: "dev-test",
	internal: !0,
	schema: [{
		name: "label",
		kind: "string"
	}],
	watched: (e) => e.entity ? [e.entity] : [],
	logic: r,
	stubConfig: () => ({
		entity: "light.example",
		label: "NH test card"
	})
}], a = (e) => i.find((t) => t.name === e), o = globalThis, s = o.ShadowRoot && (o.ShadyCSS === void 0 || o.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, c = Symbol(), l = /* @__PURE__ */ new WeakMap(), u = class {
	constructor(e, t, n) {
		if (this._$cssResult$ = !0, n !== c) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, t = this.t;
		if (s && e === void 0) {
			let n = t !== void 0 && t.length === 1;
			n && (e = l.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && l.set(t, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, d = (e) => new u(typeof e == "string" ? e : e + "", void 0, c), f = (e, ...t) => new u(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, c), ee = (e, t) => {
	if (s) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let n of t) {
		let t = document.createElement("style"), r = o.litNonce;
		r !== void 0 && t.setAttribute("nonce", r), t.textContent = n.cssText, e.appendChild(t);
	}
}, te = s ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return d(t);
})(e) : e, { is: ne, defineProperty: re, getOwnPropertyDescriptor: ie, getOwnPropertyNames: ae, getOwnPropertySymbols: oe, getPrototypeOf: se } = Object, p = globalThis, ce = p.trustedTypes, le = ce ? ce.emptyScript : "", ue = p.reactiveElementPolyfillSupport, m = (e, t) => e, h = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? le : null;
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
}, g = (e, t) => !ne(e, t), _ = {
	attribute: !0,
	type: String,
	converter: h,
	reflect: !1,
	useDefault: !1,
	hasChanged: g
};
Symbol.metadata ??= Symbol("metadata"), p.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var v = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = _) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && re(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = ie(this.prototype, e) ?? {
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
		return this.elementProperties.get(e) ?? _;
	}
	static _$Ei() {
		if (this.hasOwnProperty(m("elementProperties"))) return;
		let e = se(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(m("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(m("properties"))) {
			let e = this.properties, t = [...ae(e), ...oe(e)];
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
			for (let e of n) t.unshift(te(e));
		} else e !== void 0 && t.push(te(e));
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
		return ee(e, this.constructor.elementStyles), e;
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
v.elementStyles = [], v.shadowRootOptions = { mode: "open" }, v[m("elementProperties")] = /* @__PURE__ */ new Map(), v[m("finalized")] = /* @__PURE__ */ new Map(), ue?.({ ReactiveElement: v }), (p.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var y = globalThis, b = (e) => e, x = y.trustedTypes, de = x ? x.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, fe = "$lit$", S = `lit$${Math.random().toFixed(9).slice(2)}$`, pe = "?" + S, me = `<${pe}>`, C = document, w = () => C.createComment(""), T = (e) => e === null || typeof e != "object" && typeof e != "function", E = Array.isArray, he = (e) => E(e) || typeof e?.[Symbol.iterator] == "function", D = "[ 	\n\f\r]", O = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, k = /-->/g, A = />/g, j = RegExp(`>|${D}(?:([^\\s"'>=/]+)(${D}*=${D}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), M = /'/g, ge = /"/g, N = /^(?:script|style|textarea|title)$/i, P = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), F = Symbol.for("lit-noChange"), I = Symbol.for("lit-nothing"), L = /* @__PURE__ */ new WeakMap(), R = C.createTreeWalker(C, 129);
function z(e, t) {
	if (!E(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return de === void 0 ? t : de.createHTML(t);
}
var _e = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = O;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === O ? c[1] === "!--" ? o = k : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = j) : (N.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = j) : o = A : o === j ? c[0] === ">" ? (o = i ?? O, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? j : c[3] === "\"" ? ge : M) : o === ge || o === M ? o = j : o === k || o === A ? o = O : (o = j, i = void 0);
		let d = o === j && e[t + 1].startsWith("/>") ? " " : "";
		a += o === O ? n + me : l >= 0 ? (r.push(s), n.slice(0, l) + fe + n.slice(l) + S + d) : n + S + (l === -2 ? t : d);
	}
	return [z(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, B = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = _e(t, n);
		if (this.el = e.createElement(l, r), R.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = R.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(fe)) {
					let t = u[o++], n = i.getAttribute(e).split(S), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? ye : r[1] === "?" ? be : r[1] === "@" ? xe : U
					}), i.removeAttribute(e);
				} else e.startsWith(S) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (N.test(i.tagName)) {
					let e = i.textContent.split(S), t = e.length - 1;
					if (t > 0) {
						i.textContent = x ? x.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], w()), R.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], w());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === pe) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(S, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += S.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = C.createElement("template");
		return n.innerHTML = e, n;
	}
};
function V(e, t, n = e, r) {
	if (t === F) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = T(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = V(e, i._$AS(e, t.values), i, r)), t;
}
var ve = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? C).importNode(t, !0);
		R.currentNode = r;
		let i = R.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new H(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Se(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = R.nextNode(), a++);
		}
		return R.currentNode = C, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, H = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = I, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = V(this, e, t), T(e) ? e === I || e == null || e === "" ? (this._$AH !== I && this._$AR(), this._$AH = I) : e !== this._$AH && e !== F && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? he(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== I && T(this._$AH) ? this._$AA.nextSibling.data = e : this.T(C.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = B.createElement(z(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new ve(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = L.get(e.strings);
		return t === void 0 && L.set(e.strings, t = new B(e)), t;
	}
	k(t) {
		E(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(w()), this.O(w()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = b(e).nextSibling;
			b(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, U = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = I, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = I;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = V(this, e, t, 0), a = !T(e) || e !== this._$AH && e !== F, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = V(this, r[n + o], t, o), s === F && (s = this._$AH[o]), a ||= !T(s) || s !== this._$AH[o], s === I ? e = I : e !== I && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === I ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, ye = class extends U {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === I ? void 0 : e;
	}
}, be = class extends U {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== I);
	}
}, xe = class extends U {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = V(this, e, t, 0) ?? I) === F) return;
		let n = this._$AH, r = e === I && n !== I || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== I && (n === I || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, Se = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		V(this, e);
	}
};
(0, y.litHtmlPolyfillSupport)?.(B, H), (y.litHtmlVersions ??= []).push("3.3.3");
var Ce = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new H(t.insertBefore(w(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, W = globalThis, G = class extends v {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ce(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return F;
	}
};
G._$litElement$ = !0, G.finalized = !0, W.litElementHydrateSupport?.({ LitElement: G }), (0, W.litElementPolyfillSupport)?.({ LitElement: G }), (W.litElementVersions ??= []).push("4.2.2");
var we = {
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
}, Te = {
	tap: "tap_action",
	hold: "hold_action",
	double_tap: "double_tap_action"
};
function Ee(e, t) {
	return e[Te[t]] ?? { action: t === "tap" ? "more-info" : "none" };
}
var De = (e) => !!e && e !== "none";
function Oe(e, t, n, r = {}) {
	return Ee(t, n).action === "none" ? "none" : De(t.confirm) && !r.confirmed ? "needs-confirm" : (e.dispatchEvent(new CustomEvent("hass-action", {
		bubbles: !0,
		composed: !0,
		detail: {
			config: t,
			action: n
		}
	})), "fired");
}
// src/core/backdrop.ts
var ke = 1280, Ae = {
	x: 50,
	y: 50
};
function je(e) {
	let t = Math.max(1, Math.round(e.width * e.dpr)), n = Math.max(1, Math.round(e.height * e.dpr)), r = Math.min(1, ke / Math.max(t, n));
	return {
		width: Math.max(1, Math.round(t * r)),
		height: Math.max(1, Math.round(n * r))
	};
}
function Me(e, t) {
	let n = Math.max(t.width, t.height), r = [
		256,
		512,
		1024
	].find((e) => e >= n) ?? 1024;
	return e.replace(/^(\/api\/image\/serve\/[^/]+)\/(?:original|\d+x\d+)$/, `$1/${r}x${r}`);
}
function Ne(e, t) {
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
function Pe(e, t, n, r = {}) {
	if (!e) return;
	let { source: i, url: a } = Ne(e, t), o = {
		kind: "backdrop",
		case: "default",
		source: i,
		focus: e.focus ?? Ae,
		refresh: i === "entity" ? e.refresh ?? 0 : 0
	};
	return a ? {
		...o,
		src: Me(a, je(n)),
		status: r.loaded ? "ready" : "loading"
	} : {
		...o,
		status: "missing"
	};
}
// src/core/define.ts
function K(e, t) {
	return !customElements.get(e) && (customElements.define(e, t), !0);
}
var Fe = (e) => `nh-${e}`, Ie = "https://fonts.googleapis.com/css2", Le = /^family=[A-Za-z0-9+:;@.,=&-]+$/, Re = 600, ze = (e) => e.trim().replace(/^(["'])(.*)\1$/, "$2").trim();
function Be(e) {
	let t = ze(e ?? "");
	if (!(!t || t.toLowerCase() === "none" || t.length > Re || !Le.test(t))) return `${Ie}?${t}${/(^|&)display=/.test(t) ? "" : "&display=swap"}`;
}
function Ve(e) {
	return (Array.isArray(e) ? e : [e]).map((e) => e.trim()).filter(Boolean).map((e) => e.startsWith("family=") ? e : `family=${e.replace(/\s+/g, "+")}`).join("&");
}
function He(e, t) {
	let n = e.trim();
	return /[,"']/.test(n) ? n : t === "mono" ? `"${n}", ui-monospace, "SF Mono", Menlo, monospace` : `"${n}", ui-sans-serif, system-ui, sans-serif`;
}
function Ue(e) {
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
			t[`--nh-font-${n}-custom`] = He(r, n);
		}
	}
	let n = e.google;
	if (n === !1) t["--nh-font-google-custom"] = "none";
	else if (n !== void 0) {
		let e = typeof n == "string" || Array.isArray(n) ? Ve(n) : "";
		if (!Be(e)) return {
			vars: {},
			error: "font.google must be Google family names or a family=… query"
		};
		t["--nh-font-google-custom"] = JSON.stringify(e);
	}
	return { vars: t };
}
function We(e, t) {
	for (let t of [
		"--nh-font-sans-custom",
		"--nh-font-mono-custom",
		"--nh-font-google-custom"
	]) e.style.removeProperty(t);
	let { vars: n, error: r } = Ue(t);
	for (let [t, r] of Object.entries(n)) e.style.setProperty(t, r);
	return r;
}
function Ge(e, t = document) {
	let n = Be(getComputedStyle(e).getPropertyValue("--nh-font-google"));
	if (!n) return;
	let r = t.head;
	if (!r || [...r.querySelectorAll("link[data-nh-fonts]")].some((e) => e.getAttribute("href") === n)) return n;
	let i = t.createElement("link");
	return i.rel = "stylesheet", i.href = n, i.setAttribute("data-nh-fonts", ""), r.appendChild(i), n;
}
// i18n/en.json
var Ke = {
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
}, qe = {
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
}, Je = {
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
}, Ye = {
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
}, Xe = {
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
}, Ze = [
	"en",
	"it",
	"es",
	"de",
	"fr"
], Qe = {
	en: Ke,
	it: qe,
	es: Je,
	de: Ye,
	fr: Xe
};
function q(e) {
	let t = (e?.locale?.language ?? e?.language ?? "en").toLowerCase().split(/[-_]/)[0];
	return Ze.includes(t) ? t : "en";
}
function $e(e) {
	return (t, n) => {
		let r = Qe[e][t] ?? Qe.en[t] ?? t;
		return n ? r.replace(/\{(\w+)\}/g, (e, t) => t in n ? String(n[t]) : e) : r;
	};
}
var et = (e) => $e(q(e)), tt = [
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
], J = (e) => typeof e == "object" && !!e && !Array.isArray(e);
function nt(e) {
	if (e === void 0 || e === !1) return;
	if (!J(e)) return "background: expected an object or false";
	let t = [
		"image",
		"entity",
		"area"
	].filter((t) => e[t] !== void 0);
	if (t.length !== 1) return "background: exactly one of image, entity or area is required";
	for (let n of t) if (typeof e[n] != "string" || e[n] === "") return `background.${n}: expected a non-empty string`;
	if (e.focus !== void 0) {
		let t = e.focus;
		if (!(J(t) && [t.x, t.y].every((e) => typeof e == "number" && e >= 0 && e <= 100))) return "background.focus: x and y must be numbers from 0 to 100";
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
function rt(e, t) {
	if (t === void 0) return e.required ? `${e.name}: required` : void 0;
	switch (e.kind) {
		case "string":
		case "entity": return typeof t == "string" ? void 0 : `${e.name}: expected a string`;
		case "entities": return Array.isArray(t) && t.every((e) => typeof e == "string") ? void 0 : `${e.name}: expected a list of entity ids`;
		case "select": return typeof t == "string" && (e.options ?? []).includes(t) ? void 0 : `${e.name}: expected one of ${(e.options ?? []).join(", ")}`;
		case "boolean": return typeof t == "boolean" ? void 0 : `${e.name}: expected true or false`;
		case "number": return typeof t == "number" ? void 0 : `${e.name}: expected a number`;
		case "action": return J(t) && typeof t.action == "string" ? void 0 : `${e.name}: expected an object with an action`;
		case "background": return nt(t);
	}
}
function it(e, t = []) {
	if (!J(e)) return {
		ok: !1,
		message: "config: expected an object"
	};
	let n = [...tt, ...t];
	for (let t of n) {
		let n = rt(t, e[t.name]);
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
function at(e = []) {
	return [...tt, ...e].filter((e) => e.kind !== "background" && e.kind !== "action").map((e) => {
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
var Y = /* @__PURE__ */ new Map();
function ot(e) {
	Y.set(e.id, e);
}
var st = (e) => Y.get(e), ct = () => [...Y.values()].sort((e, t) => e.id.localeCompare(t.id));
function lt(e) {
	let t = e?.themes, n = t?.theme, r = n ? t?.themes?.[n]?.["nh-material"] : void 0;
	return typeof r == "string" && r ? r : void 0;
}
function ut({ card: e, layout: t, hass: n }) {
	return e || t || lt(n) || ct()[0]?.id;
}
var X = (e) => e?.themes?.darkMode ? "dark" : "light";
// src/core/card-element.ts
function dt(e, t) {
	if (e.internal) return !0;
	let n = we.cards[e.name];
	return n ? n.styles === "*" || n.styles.includes(t) : !1;
}
var Z = class extends G {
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
		let t = it(e, this.definition.schema);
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
		return !t || !n || !this._config || q(t) !== q(n) || X(t) !== X(n) || t.themes?.theme !== n.themes?.theme || t.areas !== n.areas && this._config.background ? !0 : this.definition.watched(this._config).some((e) => t.states[e] !== n.states[e]);
	}
	render() {
		let e = this.hass, t = et(e), n = (e) => (this.setAttribute("data-state", "error"), P`<div class="nh-error" role="alert" data-error=${e.kind}>${t(this.errorKey(e.kind), e.params)}</div>`);
		if (this.configError) return n({
			kind: "invalid_config",
			params: { message: this.configError }
		});
		if (!this._config || !e) return P`${I}`;
		try {
			let r = this._config, i = ut({
				card: r.material,
				layout: this.layoutMaterial,
				hass: e
			}), a = i ? st(i) : void 0;
			if (!a) return n({ kind: "no_style" });
			if (!dt(this.definition, a.id)) return n({
				kind: "not_available",
				params: { style: a.id }
			});
			let o = a.compositions[this.definition.name];
			if (!o) return n({
				kind: "composition_missing",
				params: { style: a.id }
			});
			let s = this.definition.logic(e, r), c = r.frame ?? "default", l = r.size ?? "m", u = X(e);
			this.setAttribute("data-state", s.state), this.setAttribute("data-mode", u), this.setAttribute("data-frame", c);
			let f = {
				config: r,
				hass: e,
				t,
				state: s.state,
				size: l,
				frame: c,
				mode: u,
				backdrop: Pe(r.background, e, {
					width: this.clientWidth || 320,
					height: this.clientHeight || 180,
					dpr: globalThis.devicePixelRatio || 1
				}),
				act: (e, t) => Oe(this, r, e, t)
			};
			return P`${a.css ? P`<style>${d(a.css)}</style>` : I}<div class="nh-root" data-material=${a.id} data-frame=${c} data-mode=${u} data-state=${s.state} data-size=${l}>${o(s, f)}</div>`;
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
		t !== this.fontKey && this._config && (this.fontKey = t, Ge(this));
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
function ft(e, t = Z) {
	let n = class extends t {
		static {
			this.definition = e;
		}
	};
	return K(Fe(e.name), n), n;
}
// hosts/lovelace/base-card.ts
var Q = {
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
}, pt = class extends Z {
	static {
		this.styles = [Z.styles, f`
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
		return Q[this.config?.size ?? "m"].rows;
	}
	getGridOptions() {
		return Q[this.config?.size ?? "m"];
	}
};
function mt(e, t) {
	window.customCards = window.customCards ?? [];
	let n = `nh-${e}`;
	window.customCards.some((e) => e.type === n) || window.customCards.push({
		type: n,
		name: t,
		preview: !1
	});
}
// hosts/lovelace/editor.ts
var ht = class extends G {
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
		let e = a(String(this._config?.type ?? "").replace(/^custom:nh-/, "").replace(/^nh-/, ""));
		return !this._config || !e ? P`${I}` : P`<ha-form .hass=${this.hass} .data=${this._config} .schema=${at(e.schema)} .computeLabel=${(e) => e.name} @value-changed=${this.changed}></ha-form>`;
	}
}, gt = Symbol.for(""), _t = (e) => {
	if (e?.r === gt) return e?._$litStatic$;
}, vt = (e) => ({
	_$litStatic$: e,
	r: gt
}), yt = /* @__PURE__ */ new Map(), bt = ((e) => (t, ...n) => {
	let r = n.length, i, a, o = [], s = [], c, l = 0, u = !1;
	for (; l < r;) {
		for (c = t[l]; l < r && (a = n[l], (i = _t(a)) !== void 0);) c += i + t[++l], u = !0;
		l !== r && s.push(a), o.push(c), l++;
	}
	if (l === r && o.push(t[r]), u) {
		let e = o.join("$$lit$$");
		(t = yt.get(e)) === void 0 && (o.raw = o, yt.set(e, t = o)), n = s;
	}
	return e(t, ...n);
})(P), xt = [
	"sun",
	"mon",
	"tue",
	"wed",
	"thu",
	"fri",
	"sat"
], St = (e) => e === void 0 ? void 0 : Array.isArray(e) ? e : [e];
function Ct(e, t) {
	if (t === void 0) return;
	if (typeof t == "number") return t;
	let n = Number(e.states[t]?.state ?? t);
	return Number.isFinite(n) ? n : void 0;
}
function wt(e) {
	let [t = 0, n = 0, r = 0] = e.split(":").map(Number);
	return t * 3600 + n * 60 + r;
}
function $(e, t) {
	switch (e.condition) {
		case "state": {
			let n = t.hass.states[e.entity]?.state;
			if (n === void 0) return !1;
			let r = St(e.state), i = St(e.state_not);
			return (!r || r.includes(n)) && (!i || !i.includes(n));
		}
		case "numeric_state": {
			let n = t.hass.states[e.entity]?.state, r = n === void 0 ? NaN : Number(n);
			if (!Number.isFinite(r)) return !1;
			let i = Ct(t.hass, e.above), a = Ct(t.hass, e.below);
			return (i === void 0 || r > i) && (a === void 0 || r < a);
		}
		case "user": return !!t.hass.user && e.users.includes(t.hass.user.id);
		case "screen": return (t.matchMedia ?? ((e) => typeof window < "u" && window.matchMedia ? window.matchMedia(e).matches : !1))(e.media_query);
		case "time": {
			let n = t.now ?? /* @__PURE__ */ new Date();
			if (e.weekday && !e.weekday.includes(xt[n.getDay()])) return !1;
			let r = n.getHours() * 3600 + n.getMinutes() * 60 + n.getSeconds(), i = e.after === void 0 ? void 0 : wt(e.after), a = e.before === void 0 ? void 0 : wt(e.before);
			return i !== void 0 && a !== void 0 && i > a ? r >= i || r < a : (i === void 0 || r >= i) && (a === void 0 || r < a);
		}
		case "and": return e.conditions.every((e) => $(e, t));
		case "or": return e.conditions.some((e) => $(e, t));
		case "not": return !e.conditions.some((e) => $(e, t));
		default: return !1;
	}
}
function Tt(e, t) {
	return !e || (Array.isArray(e) ? e : [e]).every((e) => $(e, t));
}
// hosts/panel/nh-panel.ts
var Et = /^nh-[a-z0-9-]+$/, Dt = class extends G {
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
		let e = We(this, this.layout.font);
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
		if (!e) return P`${I}`;
		let t = et(e), n = { hass: e }, r = (this.layout.views ?? []).filter((e) => Tt(e.visible, n));
		if (!r.length) return P`<p class="empty">${t("panel.empty")}</p>`;
		let i = r.find((e) => e.id === this._view) ?? r[0], a = (i.slots ?? []).filter((e) => Et.test(e.card) && Tt(e.visible, n));
		return P`
      <nav>${r.map((e) => P`<button ?aria-current=${e.id === i.id} @click=${() => this._view = e.id}>${this.titleOf(e)}</button>`)}</nav>
      <div class="slots">${a.map((t) => this.mount(t, e))}</div>
    `;
	}
	mount(e, t) {
		let { card: n, visible: r, ...i } = e, a = vt(n);
		return bt`<${a} .hass=${t} .layoutMaterial=${this.layout.material} .config=${{
			type: `custom:${n}`,
			...i
		}}></${a}>`;
	}
}, Ot = /* #__PURE__ */ Object.assign({});
for (let e of Object.values(Ot)) ot(e.default);
for (let e of i) ft(e, pt), mt(e.name, e.name);
K("nh-editor", ht), K("nh-panel", Dt);
