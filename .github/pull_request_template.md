## Beschrijving van de wijziging

- **Gerelateerd Issue:** Closes #
- **Opleidingsonderdeel & Semester:** *(bv. `PRG1` — `SEM2`, of `n.v.t.` bij platformonderhoud)*
- **Samenvatting:** *Beschrijf kort welk begrip, welke error, cheat sheet, werkwijzer of verbetering deze PR toevoegt of aanpast.*

## PR-Checklist (Definition of Done)

- [ ] PR-titel volgt `[FEAT|FIX|DOC|REF|CHORE] #<nr> - Korte omschrijving`
- [ ] Branchnaam volgt `feat|fix|docs|refactor|chore/<nr>-korte-slug` (zonder `#`)
- [ ] PR-beschrijving bevat `Closes #<nr>` of `Fixes #<nr>`
- [ ] Als student-contributor heb ik uitsluitend `.md`-bestanden binnen `src/content/` aangepast (maximaal 5 bestanden per PR) en lokaal `npm test` gedraaid
- [ ] **Inhoudelijke verificatie:** Ik heb de uitleg en alle codevoorbeelden zelf nagelezen, begrepen en getest op vakinhoudelijke juistheid (geen ongecontroleerde AI-output)
- [ ] De inhoud sluit aan bij de leerstof van het opgegeven opleidingsonderdeel binnen Graduaat Programmeren (HOGENT).
- [ ] YAML-frontmatter klopt (`type`, `slug`, `titel`, `vak`, `semester`, geldige vakcodes in `gerelateerde_vakken`)
- [ ] C#- en TypeScript-generics (zoals `` `List<T>` ``, `` `Task<T>` ``, `` `DbSet<T>` ``) staan tussen backticks `` `...` `` en er zijn geen dode links of emoji's
- [ ] Zowel `npm test` als `npm run docs:build` slagen lokaal en er zijn geen secrets of persoonlijke gegevens gecommit
