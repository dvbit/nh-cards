# <Nome card>

- **Riga checklist:** <es. D3>
- **Tipo:** `custom:nh-<nome>`
- **Stili della card:** tutti (`"*"`) | esclusiva di: … — **motivo** (se esclusiva): …

## Scopo
Una frase: cosa permette di fare e a chi.

## Domini e entità
| Dominio | Lettura | Controllo | Note |
|---|---|---|---|

## Configurazione (identica in ogni stile)
```yaml
type: custom:nh-<nome>
entity:
```
| Campo | Tipo | Default | Obbligatorio | Note |
|---|---|---|---|---|

## Stati
| Stato | Condizione | Note |
|---|---|---|
| off | | |
| on | | |
| pending | | |
| unavailable | | |
| error | | |

## View-model (controlli semantici)
| Nome | Controllo | Casi possibili | Da dove arriva (attributo / servizio) | Conferma |
|---|---|---|---|---|
| power | toggle | — | `state` / `fan.toggle` | none |
| speed | level | discrete-few, continuous | `percentage`, `percentage_step` / `fan.set_percentage` | none |

## Composizioni per stile
Una sottosezione per ogni stile della card: disposizione per taglia (S / M / L) e parte usata per ogni controllo.
Segnare in **grassetto** ogni scelta diversa dalla mappa di default dello stile, con il motivo.

### rams
| Controllo | Parte | Taglie in cui compare |
|---|---|---|

### neumorphic
| Controllo | Parte | Taglie in cui compare |
|---|---|---|

## Azioni
| Gesto | Default | Conferma |
|---|---|---|
| tap | | |
| hold | | |
| double tap | | |

## Casi limite
Attributi mancanti, valori fuori gamma, entità inesistente, testi lunghi, casi estremi dei controlli (1 passo, 100 passi, 12 modalità…).

## Accessibilità e testi
Ruoli ARIA per controllo, etichette, testi i18n.

## Gate
- [ ] G1 specifica approvata
- [ ] G2 mockup approvati — rams [ ] · neumorphic [ ]
- [ ] G3 test logica verdi
- [ ] G4 test visivi verdi — rams [ ] · neumorphic [ ]
- [ ] G5 prova in HA superata — rams [ ] · neumorphic [ ]
