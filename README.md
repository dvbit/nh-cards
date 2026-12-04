# NH Cards

Libreria di card Lovelace per Home Assistant con **più stili** (Rams, Neumorphic, …).
Uno stile non è solo un colore: decide **disposizione, controlli e pelle**. Per questo ogni card ha tre strati:

| Strato | Cosa | Dove |
|---|---|---|
| **Logica** | entità, config, stati, azioni → un view-model di *controlli semantici* | `src/cards/<card>/` — una per card |
| **Composizione** | disposizione e scelta delle parti (manopola, arco, slider, tasti…) | `styles/<stile>/cards/` — una per card per stile |
| **Pelle** | colori, ombre, tipografia, misure | `styles/<stile>/tokens.json` + `parts.css` |

La config YAML di una card è identica in ogni stile in cui la card esiste: cambiando `material:` cambiano disposizione, controlli e aspetto. Una card può anche essere **esclusiva** di alcuni stili (`catalog.json`), sempre nel loro linguaggio visivo.
I mockup si fanno in Claude Design, sulla tela di ogni stile, con le stesse classi e lo stesso CSS delle composizioni finali.

> Il prefisso `nh` (tag `nh-*`, card `custom:nh-*`, variabili `--nh-*`) è un segnaposto: se lo cambi, cambialo ovunque in un colpo solo.

## Come è organizzato

```
nh-cards/
├── CLAUDE.md               ← le REGOLE (vincolanti, anche per Claude)
├── STATO.md                ← dove siamo: elemento attivo, passo, attese, diario
├── CHECKLIST.md            ← modello di lavoro: tutto ciò che va realizzato, per livello e per stile
├── docs/
│   ├── 01-architettura.md  ← tre strati, core, controlli semantici, catalogo card, layout HA
│   ├── 02-stili.md         ← pelle, parti e mappa dei controlli, composizione, nuovo stile
│   ├── 03-workflow.md      ← dal mockup alla composizione, sincronizzazione con i Design System
│   ├── 04-procedura.md     ← la sequenza fissa di passi e gate che Claude propone
│   ├── 05-github.md        ← branch, commit, pull request, vetrine ed esempi
│   └── specs/_template.md  ← modello di specifica di una card
├── catalog.json            ← le card e gli stili in cui esistono ("*" o card esclusive)
├── tokens/contract.json    ← token obbligatori della pelle
├── controls/vocabulary.json← controlli semantici (toggle, level, setpoint, mode-select…) con i loro casi
├── styles/
│   ├── _template/          ← punto di partenza per un nuovo stile
│   ├── rams/               ← README (vetrina) · tokens · parts.css · controls.json · gallery.html · screenshots/ · SOURCE.md
│   └── neumorphic/         ← idem
├── examples/               ← config YAML di ogni card + dashboard di confronto fra stili
└── scripts/
    ├── build-tokens.mjs    ← valida pelle e completezza dei controlli di ogni stile, genera tokens.css
    └── screenshots.mjs     ← genera gli screenshot delle vetrine (gallerie e showcase delle card)
```

`src/` e le cartelle `styles/<stile>/cards|parts|showcase/` nascono durante i Percorsi A, B e C.

## Comandi

```bash
npm install                 # una volta (playwright-core per gli screenshot)
npm run tokens              # valida tutti gli stili e genera styles/*/tokens.css
npm run screenshots         # rigenera gli screenshot delle vetrine
npm run check               # entrambi: da eseguire prima di ogni pull request
```

Per gli screenshot serve un Chrome/Chromium: `CHROME_PATH=/percorso/chrome npm run screenshots`, oppure una volta `npx playwright-core install chromium`.

## Stili presenti

| Stile | Design System (Claude Design) | Vetrina |
|---|---|---|
| `rams` | GlassHome Rams | [styles/rams](styles/rams/README.md) |
| `neumorphic` | GlassHome Neumorphic | [styles/neumorphic](styles/neumorphic/README.md) |

## Confronto

Stesse informazioni, linguaggio e disposizione diversi.

| Rams | Neumorphic |
|---|---|
| ![Rams](styles/rams/screenshots/gallery-light.png) | ![Neumorphic](styles/neumorphic/screenshots/gallery-light.png) |

### Card

| Card | Rams | Neumorphic | Esempio |
|---|---|---|---|
| *(nessuna card ancora chiusa)* | | | |

I loro file sono **materiale di partenza**: token copiati dai Design System, mappa dei controlli in bozza, `parts.css` e galleria parziali. Mostrano che lo schema regge due linguaggi diversi; vanno verificati nel Percorso B e non contano come lavoro completato.

## Da dove si parte

1. Leggi `CLAUDE.md`.
2. Apri una chat con il progetto e scrivi **"procediamo"**: Claude legge `STATO.md` e propone il primo passo secondo `docs/04-procedura.md`.
3. Una chat per percorso o per card; un commit per passo; una pull request per elemento, che fondi tu (`docs/05-github.md`).
