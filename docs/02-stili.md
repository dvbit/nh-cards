# Stili

Uno stile non è solo un colore: decide **disposizione, controlli e pelle**.

```
styles/<stile>/
├── tokens.json     valori semantici della pelle, chiaro/scuro (copia dal Design System)
├── tokens.css      generato da scripts/build-tokens.mjs — non modificare
├── parts.css       pelle delle parti dello stile
├── controls.json   parti dello stile + mappa controllo semantico → parte
├── parts/          parti che richiedono comportamento (manopola, arco…) come custom element
├── cards/          una composizione per card: disposizione + scelta delle parti
├── gallery.html    galleria delle parti nella composizione tipica dello stile
└── SOURCE.md       link al Design System e alla tela, tabella nomi DS → nomi semantici
```

## 1. Pelle: il contratto dei token

`tokens/contract.json`. Ogni token diventa `--nh-<gruppo>-<nome>`.

| Gruppo | Token |
|---|---|
| `color` (chiaro + scuro) | `ground`, `surface`, `surface-sunk`, `line`, `key-face`, `ink`, `ink-muted`, `accent`, `accent-soft`, `accent-text`, `on-accent`, `primary-action`, `danger` |
| `elevation` (chiaro + scuro) | `tile`, `rest`, `rest-sm`, `pressed`, `well` |
| `font`, `type` | `sans`; `hero`, `title`, `body`, `label`, `state`, `numeral` (size, line-height, weight, letter-spacing) |
| `space`, `radius` | `1…5`; `sm`, `tile`, `pill`, `round` |
| `size` | `key`, `key-compact`, `icon`, `range-height`, `compact-below` |
| `behavior` | `icon-on` (`same` / `filled`), `unavailable-opacity` |

Corrispondenze con i Design System: `styles/<stile>/SOURCE.md`.

## 2. Parti e mappa dei controlli

Ogni stile ha **il suo vocabolario di parti**: Rams ha `knob`, `scale`, `indicator`; Neumorphic ha `arc`, `track`, `pill`, `dots`. In `controls.json` lo stile dichiara le sue parti e quale parte disegna ogni controllo semantico, caso per caso.

| Controllo | Caso | Rams | Neumorphic |
|---|---|---|---|
| `toggle` | | key | key |
| `state` | | indicator | pill |
| `reading` | | hero (light) | hero (bold) |
| `level` | continuous | scale | track |
| `level` | discrete-few | scale (scatta sui passi) | dots (un tasto per passo) |
| `level` | discrete-many | scale | track |
| `setpoint` | | scale-stepper | arc |
| `mode-select` | few | knob | arc |
| `mode-select` | many | legend-row | segment |
| `action` | default / primary | key / key-primary | key / key |
| `duration` | | stepper | stepper |
| `color` | | swatch-row | swatch-row |
| `trend` | | sparkline | sparkline |
| `summary` | | chip | chip |
| `events` | | log | log |
| `transport` | | key-row | key-row |
| `media-frame` | | frame | frame |
| `keypad` | | keypad | keypad |

Regole (CLAUDE.md §3):
- la mappa è **completa**: ogni controllo e ogni caso ha una parte (lo script lo verifica);
- è un **default**: una composizione può scegliere un'altra parte dello stile per un controllo, motivandolo nella specifica (es. "in Neumorphic la luminosità resta `track` anche a passi");
- un caso che una parte non regge (es. 100 velocità con i tasti) va coperto dalla mappa con un altro caso, non lasciato al caso.

Le classi CSS sono `.nh-<parte>` (`.nh-indicator`, `.nh-track__fill`); lo stato va in `data-state`; un valore 0–100 arriva come `--nh-value`.

## 3. Composizione

`styles/<stile>/cards/<card>.ts` riceve il view-model e restituisce il markup:

```ts
// styles/rams/cards/fan.ts — legenda e key in alto, indicator al centro, scala in basso
export const fan: Composition<FanVM> = (vm, size) => html`
  <div class="nh-tile" data-state=${vm.tone}>
    <header class="nh-tile__head">
      <span class="nh-label">${t("fan")}</span>
      ${part("toggle", vm.power)}
    </header>
    <div class="nh-tile__body">
      <span class="nh-title">${vm.name}</span>
      ${part("state", vm.state)}
    </div>
    ${size !== "s" ? part("level", vm.speed) : nothing}
  </div>`;

// styles/neumorphic/cards/fan.ts — key a sinistra, titolo e pill a destra, tasti velocità in basso
```

`part(kind, control)` sceglie la parte dalla mappa dello stile in base a controllo e caso; per un'eccezione si chiama direttamente la parte (`scale(vm.speed)`).

## 4. Nuovo stile

1. **Design System** in Claude Design: token (nomi semantici o tabella in `SOURCE.md`), principi, componenti per ogni parte.
2. `cp -r styles/_template styles/<stile>`; compila `tokens.json` e `SOURCE.md`.
3. Decidi le **parti** e compila `controls.json` per tutti i controlli e i casi.
4. `node scripts/build-tokens.mjs <stile>` finché passa.
5. Scrivi `parts.css` (e `parts/` per le parti con comportamento) e `gallery.html`.
6. Copia `tokens.css` e `parts.css` nel Design System; crea la **tela di mockup** dello stile.
7. Aggiungi le colonne dello stile in `CHECKLIST.md`; per ogni card già chiusa: mockup → composizione → test → prova (Percorso C dal passo C.2).
