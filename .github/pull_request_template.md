## Beschrijving van de wijziging

- **Gerelateerd Issue:** Closes #
- **Samenvatting:** *Beschrijf kort welk begrip, welke error, gids of verbetering deze PR toevoegt of aanpast.*

## PR-Checklist (Definition of Done)

- [ ] **YAML-frontmatter klopt:** Verplichte velden (`type`, `slug`, `titel`, `vak`, `semester`) zijn ingevuld, `vak` komt overeen met de submap en `gerelateerde_vakken` bevat enkel geldige vakcodes (`PRGB`, `DW1`, `DB`, `SO1`, `WEB1`, `PRG1`, `DW2`, `SO2`, `WEB2`, `PRG2`, `WEB3`, `CLOUD`).
- [ ] **Vue-escaping in Markdown:** Alle C#- en TypeScript-generics (zoals `` `List<T>` ``, `` `Task<T>` ``, `` `DbSet<T>` ``, `` `Array<T>` ``) staan in lopende tekst en tabellen tussen backticks `` `...` ``.
- [ ] **Geen dode links:** Alle interne links naar `/content/begrippen/...`, `/content/errors/...`, `/content/cross-course/...` en `/content/starter-kits/...` verwijzen naar bestaande pagina's.
- [ ] **Lokaal gevalideerd:** Zowel `npm test` als `npm run docs:build` slagen lokaal zonder fouten.
- [ ] **Zero Secrets:** Er zijn geen wachtwoorden, tokens of lokale `.env`-bestanden gecommit.
