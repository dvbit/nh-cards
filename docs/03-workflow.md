# Workflow

La sequenza dei passi con i gate è in `docs/04-procedura.md`. Qui: come si passa dal disegno al codice e come si tengono allineati repository e Design System.

## Dal mockup alla composizione

```
 Specifica (view-model)  →  Mockup per stile            →  Logica          →  Composizioni per stile
 docs/specs/<card>.md       tela Claude Design dello stile   src/cards/…        styles/<stile>/cards/…
```

- La **tela di ogni stile** è collegata al suo Design System e include `tokens.css` + `parts.css` dello stile.
- Nel mockup i dati sono finti ma **hanno la forma del view-model** (stessi nomi dei controlli). È lo stesso schema del mockup del forno Rams: un oggetto calcolato con valori e funzioni, e un markup che li usa.
- Il porting da artboard a composizione è quindi 1:1: il markup resta, i dati finti diventano `vm.*`, le parti con comportamento diventano custom element in `styles/<stile>/parts/`.
- Se il porting obbliga a cambiare la disposizione, si torna al mockup: la tela resta sempre allineata al codice.

## Sviluppo e prova
- `vite` serve il bundle in sviluppo; la resource punta al dev server su una **dashboard di test** separata.
- Nella dashboard di test ogni card compare **una volta per stile** (stessa config, `material:` diverso), per confrontarle affiancate.

## Sincronizzazione con i Design System

| Evento | Azione nella stessa modifica |
|---|---|
| Cambi un token nel Design System | aggiorna `tokens.json` → `build-tokens` → ricopia `tokens.css` nel Design System |
| Cambi `parts.css` o una parte in `parts/` | ricopia nel Design System, aggiorna `gallery.html` |
| Aggiungi una parte a uno stile | `controls.json`, `parts.css`, galleria, componente nel Design System |
| Aggiungi un controllo al vocabolario | mappalo in **ogni** `controls.json`; aggiorna "Mapping to Lovelace" di ogni Design System |
| Cambi la disposizione di una card in uno stile | prima il mockup sulla tela, poi la composizione, poi `showcase/` e screenshot |
| Cambi `parts.css` | rigenera gli screenshot dello stile (`npm run screenshots <stile>`) |
