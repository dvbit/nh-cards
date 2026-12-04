Una pagina `<card>.html` per card chiusa: mostra la composizione dello stile in taglia M, negli stati spenta, accesa, non disponibile, con un view-model finto.
Carica `../tokens.css`, `../parts.css` e il bundle; legge `?mode=dark`; il contenitore da fotografare ha classe `nh-root`.
`npm run screenshots` la trasforma in `screenshots/cards/<card>-light.png` e `-dark.png`.
