# Translations

One file per language: `en.json` (reference), `it.json`, `es.json`, `de.json`, `fr.json`. [I18N-001]
Keys are dotted (`state.on`, `fan.speed`); placeholders use `{name}`. [I18N-006]

- The language follows the HA user's language (`hass.locale.language`, then `hass.language`); if it is not one of the five, **English** is used. [I18N-002]
- Every key in `en.json` must exist in all five files with a non-empty value; `npm run tokens` checks it. [I18N-004, I18N-005]
- The files here hold the **shared** texts (states, errors, confirmations). Cards and panel elements add their own keys under their name (`fan.*`, `panel.nav.*`) in the same files. [I18N-006]
- Texts are never written in templates: compositions and logic use `t(key, params)`. [I18N-003]

The starting texts are a first draft; a native-speaker review of it, es, de, fr is required before the first release (checklist B9b). [I18N-007]
