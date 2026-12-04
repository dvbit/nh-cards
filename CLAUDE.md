# Regole del progetto NH Cards

## 0. Come lavora Claude in questo progetto
1. All'inizio di ogni sessione Claude legge questo file, `STATO.md` e `CHECKLIST.md`, poi **propone** il passo successivo secondo `docs/04-procedura.md`, nel formato "Dove siamo / Fatto / Propongo / Ti serve / Gate".
2. Claude non modifica file prima della risposta dell'utente alla proposta, non supera un gate senza un "ok" esplicito e non lavora su più di un elemento alla volta.
3. A fine passo Claude aggiorna `STATO.md` (e `CHECKLIST.md` quando un gate è superato), fa il commit sul branch dell'elemento e propone il passo seguente.
4. Il lavoro vive nel repository GitHub secondo `docs/05-github.md`: un branch per elemento, un commit per passo, pull request alla chiusura, **merge solo da parte del proprietario**.

Queste regole sono vincolanti per ogni modifica, fatta a mano o da Claude.
Se una richiesta le contraddice, va segnalato prima di procedere, proponendo come restare conformi.
I dettagli stanno in `docs/`; qui c'è ciò che non si discute.

## 1. Tre strati: logica, composizione, pelle
| Strato | Decide | Dove | Quante volte |
|---|---|---|---|
| **Logica** | entità, config, stati, azioni, view-model fatto di **controlli semantici** | `src/cards/<card>/logic.ts` | una per card |
| **Composizione** | quali parti, dove, come cambiano per taglia; quale parte disegna ogni controllo | `styles/<stile>/cards/<card>.ts` | una per card **per stile** |
| **Pelle** | colori, ombre, raggi, tipografia, misure | `styles/<stile>/tokens.json` + `parts.css` | una per stile |

1. La logica non conosce gli stili: vietato `if (stile === …)` in `src/`. Ogni differenza tra stili vive nella cartella dello stile.
2. La composizione usa **solo** il view-model della card e le parti del proprio stile. Non chiama servizi HA, non legge `hass` direttamente.
3. Colori, ombre, raggi, font e dimensioni letterali sono vietati in `src/` e nelle composizioni: solo `var(--nh-…)` e layout strutturale.
4. Lo stile si sceglie con `material: <stile>`; la config YAML di una card è **identica in ogni stile in cui la card esiste** (§12).

## 2. Contratto dei token (la pelle)
1. Ogni stile fornisce **tutte** le chiavi di `tokens/contract.json`, in chiaro e scuro dove richiesto. `scripts/build-tokens.mjs` deve passare.
2. I nomi sono **semantici** (`surface`, `elevation-pressed`), mai propri di uno stile. La corrispondenza con il Design System sta in `styles/<stile>/SOURCE.md`.
3. Un token nuovo entra nel contratto solo se ha un valore sensato in **ogni** stile esistente.

## 3. Controlli semantici e parti
1. Il view-model di ogni card è fatto di controlli presi da `controls/vocabulary.json` (`toggle`, `level`, `setpoint`, `mode-select`…). La logica dice **cosa** si controlla, mai **come** si disegna.
2. Ogni controllo espone tutti i campi del vocabolario (gamma, passi, etichette, opzioni), così ogni stile ha ciò che serve per qualunque rappresentazione.
3. Ogni stile dichiara le sue **parti** e la mappa **controllo → parte** in `styles/<stile>/controls.json` (es. `mode-select` → manopola in Rams, arco in Neumorphic; `level` a pochi passi → scala in Rams, fila di tasti in Neumorphic).
4. **Completezza:** ogni stile mappa ogni controllo e ogni suo caso (`continuous`, `discrete-few`…). Lo script lo verifica.
5. La mappa è il **default** dello stile. Una composizione può usare un'altra parte dello stesso stile per un controllo, se la scelta è scritta nella specifica della card.
6. Un controllo nuovo entra nel vocabolario solo insieme alla sua mappa in **ogni** stile. Una parte nuova di uno stile si aggiunge a `controls.json`, `parts.css` e al Design System nella stessa modifica.

## 4. Mockup in Claude Design
1. Ogni stile ha **il suo Design System** e la sua **tela di mockup**.
2. Il mockup di una card in uno stile **è** la sua composizione: usa solo le classi `nh-*` delle parti dello stile e i suoi `tokens.css` e `parts.css`. CSS ad hoc solo per disporre l'artboard.
3. Ogni card si disegna prima di scriverla, per **ogni stile attivo**, in tutti gli stati (**spenta, accesa, in attesa, non disponibile, errore**), nelle taglie **S, M, L**, in **chiaro e scuro**, e in tutti i casi dei controlli che usa (es. 3 velocità e 100 velocità).
4. Se un mockup richiede una parte che lo stile non ha, la si aggiunge allo stile (regola 3.6), non la si inventa nel mockup.

## 5. Fonti di verità
| Cosa | Fonte di verità | Copie |
|---|---|---|
| Valori dei token di uno stile | Design System dello stile | `styles/<stile>/tokens.json` |
| Contratto token, vocabolario controlli | `tokens/contract.json`, `controls/vocabulary.json` | sezione "Mapping to Lovelace" di ogni Design System |
| Parti e mappa di uno stile | `styles/<stile>/controls.json` + `parts.css` | componenti del Design System |
| Composizione di una card in uno stile | mockup approvato sulla tela dello stile | `styles/<stile>/cards/<card>.ts` |
| Logica, config, azioni | `src/` | — |

Un cambio a una fonte di verità si propaga alle copie **nella stessa modifica**.

## 6. Contratto delle card
1. La card (`custom:nh-<nome>`) estende `BaseCard`: config comune (`entity`/`entities`, `name`, `icon`, `size`, `material`, `tap_action`, `hold_action`, `double_tap_action`, `confirm`), validazione con schema, `watched()`, stati comuni (**unavailable, pending, error** con isolamento degli errori), `getGridOptions()` S/M/L, `getStubConfig()`, editor generato dallo schema.
2. `logic.ts` produce il view-model; `BaseCard` sceglie la composizione dello stile attivo e gliela passa. Se la card non è prevista per lo stile attivo (`catalog.json`), mostra lo stato **error** con il messaggio "card non disponibile per <stile>"; se è prevista ma la composizione manca, "composizione mancante per <stile>". Mai un ripiego silenzioso su un altro stile.
3. Registrazione con `define()` (controllo `customElements.get`), tag `nh-<nome>`, parti `nh-<stile>-<parte>` se sono custom element.

## 7. Azioni e sicurezza
1. Le azioni passano dall'evento nativo `hass-action`; i controlli chiamano solo le funzioni del view-model.
2. **ConfirmGate obbligatoria** (hold-to-confirm o PIN, campo `confirm` del controllo) per serrature, allarme, cancelli, garage, `cover` esterne. Ogni stile deve rappresentarla.
3. Nessun PIN in chiaro nella config. Il codice si chiede a runtime e va direttamente al servizio.
4. Azioni sensibili per non admin tramite script che verificano `context.user_id`; nascondere una card non è una protezione.

## 8. Layout: lo fa Home Assistant
1. Sezioni, griglia, viste e visibilità condizionale sono **native di HA**; vietate card contenitore che le replicano.
2. Il contesto (fascia oraria, presenza, allarme) si esprime con condizioni di visibilità su entità.

## 9. Qualità
1. **Accessibilità** in ogni composizione: contrasti da Design System, tocco ≥ 44px, focus visibile, ARIA coerente con il controllo (`aria-pressed`, `role="slider"`, `role="radiogroup"`…), `prefers-reduced-motion`.
2. **Lingua**: UI in italiano prima, testi in file i18n; codice e commit in inglese.
3. **Prestazioni**: niente polling; subscription WebSocket con disiscrizione.
4. **Test**: la logica ha test sul view-model (tutti gli stati e i casi dei controlli); ogni composizione ha un test visivo per stile.

## 10. Definition of Done di una card
- [ ] specifica in `docs/specs/<card>.md`, con view-model e controlli usati;
- [ ] stili della card dichiarati in `catalog.json` e nella specifica;
- [ ] mockup approvato per **ogni stile della card** (stati × taglie × modi × casi);
- [ ] parti necessarie presenti in ogni stile (`controls.json`, `parts.css`, Design System);
- [ ] `logic.ts` con test verdi;
- [ ] una composizione per **ogni stile della card**, con test visivo;
- [ ] `build-tokens` passa;
- [ ] prova in HA superata in ogni stile della card, in chiaro e scuro;
- [ ] **vetrina**: `showcase/<card>.html` per ogni stile, screenshot generati con `npm run screenshots`, riga della card nel README di ogni stile e nel confronto del README principale;
- [ ] **esempio**: `examples/<card>.yaml` e sezione in `examples/dashboard-confronto.yaml`;
- [ ] `CHECKLIST.md` e `STATO.md` aggiornati; pull request aperta e **fusa dal proprietario**.

## 11. Manutenzione
1. Ogni modifica aggiorna `CHECKLIST.md` e `STATO.md`.
2. Gli screenshot nel repository si generano solo con `scripts/screenshots.mjs`, mai a mano; solo combinazioni principali (taglia M; spenta, accesa, non disponibile; chiaro e scuro).
3. Versioni semver; changelog; distribuzione via HACS.
4. Nuovo stile: `docs/02-stili.md` § "Nuovo stile"; README di vetrina dello stile; colonne in checklist e nel confronto; poi una composizione per ogni card già chiusa.

## 12. Card esclusive
1. `catalog.json` dice in quali stili esiste ogni card: `"*"` = tutti, una lista = card **esclusiva** di quegli stili. Lo script verifica che ogni stile elencato esista.
2. Anche una card esclusiva ha la logica comune in `src/cards/<card>/`: estenderla a un altro stile significa solo aggiungere mockup e composizione (Percorso C da C.2), e aggiornare `catalog.json`.
3. Una card esclusiva parla **solo** il linguaggio del suo stile: token, parti e mappa dei controlli dello stile. Una parte nuova che le serve entra nello stile per intero (regola 3.6) ed è riusabile da ogni card di quello stile.
4. La scelta di rendere una card esclusiva si fa al passo C.1 e si scrive nella specifica con il motivo; va approvata a G1.
5. Checklist e vetrine mostrano `—` per gli stili esclusi; il confronto del README principale indica "solo <stile>".

