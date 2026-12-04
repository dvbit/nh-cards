# Checklist

Modello di checklist per sviluppare un set di card: parte tutta da fare e si spunta solo durante lo sviluppo, al superamento dei gate (docs/04-procedura.md).
Legenda: `[ ]` da fare · `[~]` in corso · `[x]` fatto (gate superato) · `—` non applicabile.
Per un nuovo stile: aggiungi la sua colonna in D, la sua tabella in E e le sue tre colonne in F.

## A. Avvio del progetto (Percorso A)

| # | Elemento | Stato | Fase |
|---|---|---|---|
| A1 | Stili da attivare scelti (A.1) | [ ] | F1 |
| A2 | Repository: Vite + TS + Lit, bundle unico, lint, test runner, `mock-hass` (A.2) | [ ] | F1 |
| A3 | Dashboard di test in HA con resource dal dev server (A.3, gate G-A) | [ ] | F1 |
| A4 | Repository GitHub privato, regole di `docs/05-github.md` applicate | [ ] | F1 |
| A4b | Script screenshot funzionante (`npm run screenshots`) | [ ] | F1 |
| A4c | Project Claude con istruzioni che rimandano al repository | [ ] | F1 |
| A5 | Release + HACS | [ ] | F2 |

## B. Core

| # | Modulo | Codice | Test | Fase |
|---|---|---|---|---|
| B1 | `BaseCard`: config, `watched`, stati comuni, isolamento errori | [ ] | [ ] | F1 |
| B2 | `define()` + `window.customCards` | [ ] | [ ] | F1 |
| B3 | Azioni → `hass-action`, applicazione di `confirm` | [ ] | [ ] | F1 |
| B4 | Schemi di config + validazione | [ ] | [ ] | F1 |
| B5 | `nh-editor` generato dallo schema | [ ] | [ ] | F1 |
| B6 | Registro stili: pelle + parti + composizioni, scelta da `material`, `data-mode` | [ ] | [ ] | F1 |
| B7 | Errore "composizione mancante per <stile>" | [ ] | [ ] | F1 |
| B8 | `getGridOptions` S/M/L + `getStubConfig` | [ ] | [ ] | F1 |
| B9 | i18n (it, en) | [ ] | [ ] | F1 |
| B10 | Subscription: history, statistiche | [ ] | [ ] | F2 |
| B11 | Subscription: logbook | [ ] | [ ] | F3 |

## C. Controlli semantici (lato logica)

Per ogni controllo: tipo TypeScript, helper di costruzione, calcolo del caso, test.

| # | Controllo | Casi | Tipo + helper | Test | Fase |
|---|---|---|---|---|---|
| C1 | `toggle` | — | [ ] | [ ] | F1 |
| C2 | `state` | — | [ ] | [ ] | F1 |
| C3 | `reading` | — | [ ] | [ ] | F1 |
| C4 | `level` | continuous, discrete-few, discrete-many | [ ] | [ ] | F1 |
| C5 | `setpoint` | — | [ ] | [ ] | F2 |
| C6 | `mode-select` | few, many | [ ] | [ ] | F2 |
| C7 | `action` | primary | [ ] | [ ] | F1 |
| C8 | `duration` | — | [ ] | [ ] | F2 |
| C9 | `color` | — | [ ] | [ ] | F2 |
| C10 | `trend` | — | [ ] | [ ] | F2 |
| C11 | `summary` | — | [ ] | [ ] | F2 |
| C12 | `events` | — | [ ] | [ ] | F3 |
| C13 | `transport` | — | [ ] | [ ] | F3 |
| C14 | `media-frame` | — | [ ] | [ ] | F3 |
| C15 | `keypad` | — | [ ] | [ ] | F3 |

## D. Stili (Percorso B)

| Passo | rams | neumorphic |
|---|---|---|
| B.1 Linguaggio riassunto e approvato (G-B1) | [ ] | [ ] |
| B.2 `tokens.json` + `SOURCE.md` | [ ] | [ ] |
| B.3 Parti e mappa `controls.json` approvate (G-B2) | [ ] | [ ] |
| B.4 `build-tokens` verde, `parts.css`, `parts/`, `gallery.html` | [ ] | [ ] |
| B.5 Galleria approvata (G-B3) | [ ] | [ ] |
| B.6 Design System allineato + "Mapping to Lovelace" | [ ] | [ ] |
| B.6 Tela di mockup dello stile | [ ] | [ ] |
| B.6 README di vetrina + screenshot galleria | [ ] | [ ] |
| B.6 Pull request fusa | [ ] | [ ] |

Materiale di partenza già presente (da verificare nei passi B, non conta come fatto): `tokens.json`, `SOURCE.md`, `controls.json` in bozza, `parts.css` e `gallery.html` parziali.

## E. Parti per stile

### rams

| Parte | Descrizione | CSS | Comportamento (`parts/`) | Galleria | Design System |
|---|---|---|---|---|---|
| `key` | tasto rotondo che sporge e si incassa arancione | [ ] | — | [ ] | [ ] |
| `key-primary` | tasto giallo, una sola azione primaria per vista | [ ] | — | [ ] | [ ] |
| `indicator` | LED + parola minuscola | [ ] | — | [ ] | [ ] |
| `hero` | lettura grande, peso light, cifre tabulari | [ ] | — | [ ] | [ ] |
| `scale` | scala graduata con ago | [ ] | [ ] | [ ] | [ ] |
| `scale-stepper` | scala graduata con ago e stepper − / + (obiettivo a passi) | [ ] | [ ] | [ ] | [ ] |
| `knob` | manopola con legende stampate intorno | [ ] | [ ] | [ ] | [ ] |
| `legend-row` | riga di legende selezionabili, quella attiva arancione | [ ] | [ ] | [ ] | [ ] |
| `stepper` | due tasti piccoli − / + con lettura | [ ] | [ ] | [ ] | [ ] |
| `swatch-row` | fila di campioni colore incassati | [ ] | [ ] | [ ] | [ ] |
| `sparkline` | linea ink-muted, ultimo punto accent | [ ] | [ ] | [ ] | [ ] |
| `chip` | etichetta con LED | [ ] | — | [ ] | [ ] |
| `log` | elenco a righe con orario e LED | [ ] | [ ] | [ ] | [ ] |
| `key-row` | fila di tasti | [ ] | — | [ ] | [ ] |
| `frame` | riquadro incassato per immagini e stream | [ ] | [ ] | [ ] | [ ] |
| `keypad` | tastierino a tasti rotondi | [ ] | [ ] | [ ] | [ ] |
| `grille` | texture forata (decorativa) | [ ] | — | [ ] | [ ] |

### neumorphic

| Parte | Descrizione | CSS | Comportamento (`parts/`) | Galleria | Design System |
|---|---|---|---|---|---|
| `key` | tasto estruso che si preme, icona arancione quando ON | [ ] | — | [ ] | [ ] |
| `pill` | pozzetto con testo di stato | [ ] | — | [ ] | [ ] |
| `hero` | lettura grande, peso bold | [ ] | — | [ ] | [ ] |
| `track` | pozzetto con riempimento sfumato | [ ] | [ ] | [ ] | [ ] |
| `dots` | fila di tasti piccoli, uno per passo (passi discreti pochi) | [ ] | [ ] | [ ] | [ ] |
| `arc` | arco trascinabile per obiettivi e modalità | [ ] | [ ] | [ ] | [ ] |
| `segment` | pill segmentata, un segmento per opzione | [ ] | [ ] | [ ] | [ ] |
| `stepper` | due tasti piccoli − / + con lettura | [ ] | [ ] | [ ] | [ ] |
| `swatch-row` | fila di campioni colore estrusi | [ ] | [ ] | [ ] | [ ] |
| `sparkline` | linea ink-muted in un pozzetto | [ ] | [ ] | [ ] | [ ] |
| `chip` | pill rialzata | [ ] | — | [ ] | [ ] |
| `log` | elenco in un pozzetto | [ ] | [ ] | [ ] | [ ] |
| `key-row` | fila di tasti estrusi | [ ] | — | [ ] | [ ] |
| `frame` | riquadro incassato per immagini e stream | [ ] | [ ] | [ ] | [ ] |
| `keypad` | tastierino a tasti estrusi | [ ] | [ ] | [ ] | [ ] |

## F. Card (Percorso C)

Card esclusive (`catalog.json`): `—` nelle colonne degli stili esclusi. Colonne per stile: **M** mockup approvato (G2) · **C** composizione con test visivi (G4) · **P** prova in HA (G5). **V** vetrina (screenshot, README, esempio) · **PR** pull request fusa.

| # | Card | Spec (G1) | Logica (G3) | rams M | rams C | rams P | neu M | neu C | neu P | V | PR | Fase |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F1 | Entity Tile | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F1 |
| F2 | Light | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F1 |
| F3 | Action Button | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F4 | Metric | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F5 | Cover | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F6 | Fan | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F7 | Climate | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F8 | Room Summary | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F9 | Alarm Panel (Combivox) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F3 |
| F10 | Timeline | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F3 |
| F11 | Alert Banner | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F3 |
| F12 | Presence | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F3 |
| F13 | Media | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F4 |
| F14 | Camera | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F4 |
| F15 | Energy Flow | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F4 |
| F16 | Appliance (forno) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F4 |

## G. Layout (ricette native HA)

| # | Ricetta | Esempio YAML | Prova HA | Fase |
|---|---|---|---|---|
| G1 | Vista Sezioni + taglie S/M/L | [ ] | [ ] | F1 |
| G2 | Stessa card affiancata in ogni stile (dashboard di test) | [ ] | [ ] | F1 |
| G3 | Visibilità per fascia oraria (Mattina…Notte) | [ ] | [ ] | F2 |
| G4 | Visibilità per presenza / allarme | [ ] | [ ] | F2 |
| G5 | Dashboard per profilo + condizione `user` | [ ] | [ ] | F3 |
| G6 | Script con controllo `context.user_id` | [ ] | [ ] | F3 |
| G7 | Condizione `screen` | [ ] | [ ] | F3 |
| G8 | Dashboard tablet a muro + kiosk | [ ] | [ ] | F4 |

## Fasi (ordine di lavoro)

- **F1 — Fondamenta:** A1–A4c, B1–B9, C (toggle, state, reading, level, action), D per gli stili attivi, E (parti usate dalle card F1), F1–F2, G1–G2.
- **F2 — Dashboard quotidiana:** A5, B10, C (setpoint, mode-select, duration, trend, summary, color), F3–F8, G3–G4.
- **F3 — Ciò che GlassHome non dà:** B11, C (events, keypad), F9–F12, G5–G7.
- **F4 — Rifinitura:** C (transport, media-frame), F13–F16, G8, nuovi stili.
