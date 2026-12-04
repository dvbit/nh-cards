# Architettura

## Tre strati

```
                       config YAML (identica in ogni stile)
                                    │
                    ┌───────────────▼────────────────┐
  LOGICA            │ src/cards/forno/logic.ts        │  una per card
  (comune)          │ → view-model di controlli       │
                    │   power: toggle                 │
                    │   mode: mode-select (5 opzioni) │
                    │   temp: setpoint 50–250°        │
                    │   timer: duration               │
                    └───────┬─────────────────┬──────┘
                            │                 │
            ┌───────────────▼───┐     ┌───────▼────────────────┐
COMPOSIZIONE│ styles/rams/      │     │ styles/neumorphic/     │  una per card
(per stile) │ cards/forno.ts    │     │ cards/forno.ts         │  per stile
            │ mode → knob       │     │ mode → arc             │
            │ temp → scale      │     │ temp → arc             │
            └───────┬───────────┘     └───────┬────────────────┘
                    │                         │
            ┌───────▼───────────┐     ┌───────▼────────────────┐
PELLE       │ rams/tokens.css   │     │ neumorphic/tokens.css  │  una per stile
(per stile) │ rams/parts.css    │     │ neumorphic/parts.css   │
            └───────────────────┘     └────────────────────────┘
```

## Struttura del codice

```
src/
├── core/        base-card.ts · define.ts · actions.ts · schema.ts · style.ts · i18n.ts · hass-subscriptions.ts
├── controls/    tipi TypeScript dei controlli semantici (da controls/vocabulary.json) + helper per costruirli
├── cards/
│   └── <card>/  logic.ts (view-model) · schema.ts (config) · logic.test.ts
├── editor/      nh-editor.ts (generato dallo schema)
└── index.ts
styles/<stile>/
├── tokens.json · tokens.css · parts.css · controls.json · SOURCE.md · gallery.html
├── parts/       parti dello stile come custom element, quando servono (knob, arc…)
└── cards/       <card>.ts — una composizione per card
test/            mock-hass.ts · test visivi per stile
```

## Core

| Modulo | Responsabilità |
|---|---|
| `base-card.ts` | Config, validazione, `watched()`/`shouldUpdate`, stati comuni, isolamento errori, `getGridOptions`, `getStubConfig`, editor; chiama `logic` → view-model → composizione dello stile attivo |
| `define.ts` | Registrazione sicura dei custom element e di `window.customCards` |
| `actions.ts` | Gesture → `hass-action`; applica `confirm` dei controlli |
| `style.ts` | Registro degli stili (pelle + parti + composizioni), scelta da `material`, `data-mode` da `hass.themes.darkMode` |
| `schema.ts` | Schemi di config usati da `setConfig` e dall'editor |
| `i18n.ts` | Testi, italiano prima |
| `hass-subscriptions.ts` | History, statistiche, logbook via WebSocket |

### Config comune

```yaml
type: custom:nh-fan
entity: fan.camera
name: Ventola camera     # facoltativo
size: m                  # s | m | l
material: rams           # cambia composizione e pelle, non la config
tap_action: { action: toggle }
hold_action: { action: more-info }
```

### Stati comuni (ogni composizione li rappresenta)
| Stato | Quando |
|---|---|
| `off` / `on` | stato dell'entità |
| `pending` | comando inviato, stato non ancora aggiornato |
| `unavailable` | entità `unavailable`/`unknown` |
| `error` | config non valida, eccezione, composizione mancante per lo stile |

## Controlli semantici

Definiti in `controls/vocabulary.json`. Riassunto:

| Controllo | Significato | Casi |
|---|---|---|
| `toggle` | acceso/spento | — |
| `state` | testo di stato con tono | — |
| `reading` | valore in sola lettura | — |
| `level` | valore regolabile in una gamma | `continuous`, `discrete-few` (≤ 6 passi), `discrete-many` |
| `setpoint` | obiettivo distinto dal valore attuale | — |
| `mode-select` | scelta fra opzioni con nome | `few` (≤ 6), `many` |
| `action` | comando senza stato | `default`, `primary` |
| `duration` | timer, ritardo | — |
| `color` | colore o temperatura colore | — |
| `trend` | andamento storico | — |
| `summary` | indicatori brevi cliccabili | — |
| `events` | elenco cronologico | — |
| `transport` | comandi di riproduzione | — |
| `media-frame` | immagine o stream | — |
| `keypad` | inserimento codice | — |

Esempio — velocità della ventola:

```ts
// src/cards/fan/logic.ts
speed: level({
  value: attr.percentage, min: 0, max: 100,
  steps: stepsFrom(attr.percentage_step),     // es. [20,40,60,80,100] → caso discrete-few
  labels: ["1", "2", "3", "4", "5"],
  set: (v) => call("fan", "set_percentage", { percentage: v }),
})
// Rams       → level.discrete-few → scale (ago che scatta sui passi)
// Neumorphic → level.discrete-few → dots  (un tasto per velocità)
// Una ventola continua (100 passi) → caso continuous → scale / track in entrambi
```

## Catalogo delle card

Gli stili in cui esiste ogni card stanno in `catalog.json` (`"*"` = tutti; una lista = card esclusiva, CLAUDE.md §12).

| Card | Domini | Controlli principali |
|---|---|---|
| Entity Tile | switch, input_boolean, light on/off, lock* | toggle, state |
| Light | light | toggle, state, level, color |
| Cover | cover | level, action, state |
| Fan | fan | toggle, level, mode-select |
| Climate | climate | setpoint, mode-select, reading, state |
| Action Button | scene, script, button | action |
| Metric | sensor | reading, trend, state |
| Media | media_player | transport, level, media-frame, state |
| Camera | camera | media-frame, action |
| Alarm Panel (Combivox) | alarm_control_panel | state, mode-select, keypad, summary |
| Timeline | logbook | events |
| Alert Banner | template, binary_sensor | summary, state |
| Presence | person | state, summary |
| Energy Flow | sensor energia | reading, trend |
| Room Summary | area | summary, reading, toggle |
| Appliance (forno) | forno, lavatrice… | toggle, mode-select, setpoint, duration, state |

\* serrature sempre con `confirm`.

## Layout (nativo HA)

| Ricetta | Strumento HA |
|---|---|
| Griglia e taglie | vista **Sezioni**, `getGridOptions()` |
| Contesto temporale | visibilità condizionale sulla fascia oraria (Mattina…Notte) |
| Presenza / sicurezza | visibilità su `person`, `zone`, `alarm_control_panel` |
| Profili | dashboard separate + condizione `user` |
| Dispositivo | condizione `screen` |
| Tablet a muro | dashboard dedicata + kiosk |
| Dettaglio | sheet della card; fallback `more-info` |
