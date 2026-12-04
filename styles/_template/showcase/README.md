One `<card>.html` page per closed card: it shows the style's composition in size M, in the off, on and unavailable states, with a fake view-model.
It loads `../tokens.css`, `../parts.css` and the bundle; reads `?mode=dark`; the container to capture has class `nh-root`.
`npm run screenshots` turns it into `screenshots/cards/<card>-light.png` and `-dark.png`.
