# Procedura fissa

La sequenza di lavoro che Claude segue e **propone passo per passo**.
Claude non salta passi, non apre due elementi insieme e non supera un *gate* senza un tuo "ok" esplicito.
Lo stato sta in `STATO.md`; l'avanzamento in `CHECKLIST.md`.

## 1. All'inizio di ogni sessione
1. Claude legge `CLAUDE.md`, `STATO.md`, `CHECKLIST.md`.
2. Ti scrive **dove siamo** e **cosa propone**, nel formato del § 6.
3. Aspetta la tua risposta prima di modificare file.

Se `STATO.md` è all'inizio, si parte dal **Percorso A**.

## 2. Percorso A — Avvio del progetto (una volta)

| Passo | Claude propone e fa | Tu | Gate |
|---|---|---|---|
| A.1 | Riepiloga lo schema e chiede quali stili attivare | scegli gli stili | — |
| A.2 | Prepara il repository sul branch `setup` (Vite + TS + Lit, bundle unico, test, `mock-hass`) e il core (`BaseCard`, `define`, azioni, schema, registro stili) | — | build e test passano |
| A.3 | Ti guida a creare la dashboard di test in HA con la resource dal dev server | la crei | **G-A:** una card di prova appare e cambia stile con `material:` |
| A.4 | Apre la pull request di `setup` | fondi la PR | merge |
| A.5 | Avvia il Percorso B per ogni stile scelto, uno alla volta | — | — |

## 3. Percorso B — Avvio di uno stile (una volta per stile)

| Passo | Claude propone e fa | Tu | Gate |
|---|---|---|---|
| B.1 | Legge il Design System dello stile (o ne propone uno) e ne riassume il linguaggio: principi, disposizione tipica, parti | approvi o correggi | **G-B1:** linguaggio approvato |
| B.2 | Compila `tokens.json` e `SOURCE.md` | — | — |
| B.3 | Propone le **parti** dello stile e la mappa `controls.json` (ogni controllo, ogni caso) | approvi la mappa | **G-B2:** mappa approvata |
| B.4 | Esegue `build-tokens`; scrive `parts.css`, le parti con comportamento in `parts/`, `gallery.html`; genera gli screenshot della galleria | — | lo script passa |
| B.5 | Ti mostra gli screenshot della galleria in chiaro e scuro | confronti con il Design System | **G-B3:** parti approvate |
| B.6 | Allinea il Design System (CSS, componenti, "Mapping to Lovelace"), crea la tela di mockup, scrive il README di vetrina dello stile e apre la pull request di `style/<stile>` | fondi la PR | merge |
| B.7 | Per ogni card già chiusa apre il Percorso C dal passo C.2 per questo stile | — | — |

## 4. Percorso C — Sviluppo di una card (si ripete per ogni card della checklist)

Ordine: quello di `CHECKLIST.md`, fase per fase. Un'eccezione all'ordine solo per una dipendenza diretta, e chiedendo.

| Passo | Claude propone e fa | Tu | Gate |
|---|---|---|---|
| C.1 **Specifica** | `docs/specs/<card>.md` dal modello: **stili della card** (tutti o esclusiva, con motivo), domini, config, stati, **view-model** (controlli e casi), azioni, casi limite; aggiorna `catalog.json` | leggi | **G1:** specifica e stili approvati |
| C.2 **Mockup** | Per **ogni stile della card**, sulla tela dello stile: composizione in tutti gli stati × S/M/L × chiaro/scuro × casi dei controlli. Usa la mappa dello stile; segnala ogni eccezione proposta | guardi | **G2:** mockup approvati (per stile) |
| C.3 **Parti** | Solo se un mockup approvato ha richiesto parti nuove: le aggiunge allo stile (`controls.json`, `parts.css`, `parts/`, galleria, Design System) | — | script verde |
| C.4 **Logica** | `src/cards/<card>/logic.ts` + schema + i18n + test del view-model su tutti gli stati e i casi | — | **G3:** test verdi |
| C.5 **Composizioni** | `styles/<stile>/cards/<card>.ts` per ogni stile della card, fedeli ai mockup; test visivi; `showcase/<card>.html` per ogni stile della card | — | **G4:** test visivi verdi, nessun valore letterale |
| C.6 **Prova in HA** | Ti dà la config YAML e cosa verificare: stati, taglie, chiaro/scuro, **ogni stile della card** cambiando `material:` (e il messaggio "non disponibile" in uno stile escluso), telefono/tablet, utente non admin | provi | **G5:** prova superata |
| C.7 **Chiusura** | `npm run check`; screenshot della card per ogni stile; righe nelle vetrine e nel confronto; `examples/<card>.yaml` e dashboard di confronto; `CHECKLIST.md`, `STATO.md`, changelog; apre la pull request con la vetrina | guardi la PR e la fondi | **merge** |
| C.8 | Dopo il merge propone la card successiva | confermi | — |

Un "no" a un gate riporta al passo che la correzione indica: un problema di disposizione torna a C.2, un comportamento sbagliato a C.4, una parte che non regge a C.3. Claude lo annota in `STATO.md`.

## 5. Chat, branch e commit
- Percorso A: una chat, branch `setup`. Percorso B: una chat per stile, branch `style/<stile>`. Percorso C: **una chat per card**, branch `card/<card>`.
- Si apre una chat nuova quando cambia l'elemento o quando la chat è lunga (tipicamente dopo C.2 o C.4): prima si chiude il passo, si aggiorna `STATO.md` e si fa il commit.
- Ogni passo chiuso = un commit. Ogni elemento chiuso = una pull request che fondi tu. Dettagli in `docs/05-github.md`.

## 6. Formato di ogni proposta

```
📍 Dove siamo   Fan · passo C.2 Mockup · stili attivi: rams, neumorphic
✅ Fatto finora  G1 approvato il 04/12 (docs/specs/fan.md)
➡️ Propongo      Tela Rams: 5 stati × S/M/L × chiaro/scuro, casi 5 velocità e continua (level → scale)
                 Tela Neumorphic: idem (level.discrete-few → dots, continuous → track)
🙋 Ti serve      Guardare le due tele e dirmi "ok" o cosa cambiare
🚦 Gate          G2 — mockup approvati
```

## 7. Cosa Claude non fa
- Non scrive logica prima di G2, né composizioni prima di G3.
- Non rende esclusiva una card senza che la scelta sia nella specifica approvata.
- Non mette condizioni sullo stile nella logica.
- Non aggiunge un controllo al vocabolario senza mapparlo in ogni stile.
- Non segna `[x]` prima di G5, non fa merge e non fa push su `main`.
- Non lavora su due elementi in parallelo.

## 8. Eccezioni
- **Correzione** di una card chiusa: elemento nuovo "fix: …", C.1 ridotto a una riga; C.2 si salta solo se il difetto non è visivo.
- **Card solo per alcuni stili**: ammessa come **card esclusiva** (CLAUDE.md §12), dichiarata in `catalog.json` e approvata a G1. La logica resta comune; i passi C.2 e C.5 riguardano solo gli stili della card.
- **Estendere una card esclusiva a un altro stile**: elemento nuovo sul branch `card/<card>`, Percorso C dal passo C.2 per il nuovo stile; `catalog.json` aggiornato.
