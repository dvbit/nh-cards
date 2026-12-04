# GitHub

Il repository è la **fonte di verità** del progetto: regole, stato, codice, stili, vetrine.
Le chat leggono e scrivono qui; i file caricati come conoscenza in un Project Claude sono solo copie di riserva.

## Repository
- Privato sull'account del proprietario; diventa pubblico solo per la distribuzione via HACS, su decisione esplicita.
- `main` è sempre funzionante: `build-tokens` verde, test verdi, screenshot aggiornati.

## Chi fa cosa
| Azione | Chi |
|---|---|
| Branch, commit, push, apertura delle pull request | Claude |
| Merge delle pull request in `main` | **solo il proprietario** — è l'ultimo gate di ogni elemento |
| Release e tag | Claude propone, il proprietario approva |

Claude non fa mai push diretto su `main`, non forza (`--force`) e non riscrive la storia.

## Branch
Un branch per elemento della procedura:

| Lavoro | Branch |
|---|---|
| Percorso A | `setup` |
| Percorso B | `style/<stile>` |
| Percorso C | `card/<card>` |
| Correzione | `fix/<descrizione-breve>` |
| Regole e metodo | `method/<descrizione-breve>` |

Un solo branch di lavoro aperto alla volta, coerente con "un elemento alla volta" (CLAUDE.md §0).

## Commit
- Uno per passo chiuso, in inglese, con il passo nel messaggio: `card/fan: C.2 mockups approved (rams, neumorphic)`.
- `STATO.md` aggiornato nello stesso commit.
- Prima di ogni commit: `npm run tokens`; prima di ogni pull request: `npm run check` (token + screenshot) e i test.

## Pull request (passo C.7, B.6, A.4)
Claude apre la PR con:
1. **Cosa:** l'elemento e il percorso.
2. **Gate superati:** con data (G1…G5 o G-A, G-B1…G-B3).
3. **Vetrina:** gli screenshot nuovi o cambiati, visibili nella PR, uno per stile.
4. **Esempi:** il file `examples/<card>.yaml`.
5. **Checklist:** le righe di `CHECKLIST.md` spuntate.

Il merge lo fa il proprietario dopo aver guardato la vetrina. Se chiede modifiche, Claude torna al passo indicato e aggiorna la stessa PR.

## Vetrine ed esempi
| Cosa | Dove | Come si aggiorna |
|---|---|---|
| Galleria delle parti di uno stile | `styles/<stile>/screenshots/gallery-<modo>.png` | `npm run screenshots` da `gallery.html` |
| Card in uno stile | `styles/<stile>/screenshots/cards/<card>-<modo>.png` | `npm run screenshots` da `styles/<stile>/showcase/<card>.html` |
| Vetrina dello stile | `styles/<stile>/README.md` | Claude aggiunge la riga della card al passo C.7 |
| Confronto fra stili | `README.md` (radice), sezione "Confronto" | Claude aggiunge la riga della card al passo C.7 ("solo <stile>" per le esclusive) |
| Config di esempio | `examples/<card>.yaml` | una per card, identica per tutti gli stili |
| Dashboard di confronto | `examples/dashboard-confronto.yaml` | ogni card affiancata in tutti gli stili |

Gli screenshot si generano sempre con lo script, mai a mano. Nel repository vanno solo le combinazioni principali (taglia M; spenta, accesa, non disponibile; chiaro e scuro); la griglia completa resta nei test visivi.

## Accesso dalle chat
- Le chat di lavoro devono avere accesso **in scrittura** al repository (clone, script, test, push).
- Il collegamento GitHub della conoscenza di un Project dà solo lettura: va bene per consultare, non per lavorare.
- I mockup (passo C.2) si fanno in Claude Design; nel repository arrivano come `showcase/` e composizioni.
