# Pull Request Template

![GitHub](https://img.shields.io/badge/GitHub-Pull%20Request-181717?style=flat-square&logo=github&logoColor=white) ![Docs-as-Code](https://img.shields.io/badge/Docs--as--Code-HoGent%20DevDocs-2ea44f?style=flat-square) ![Quality Gate](https://img.shields.io/badge/Quality-DoD%20Checklist-0082C8?style=flat-square)

*Standaard sjabloon voor Pull Requests — Kerndoel: Traceerbaarheid, Kwaliteit & Clean Main Branch*

---

## 1. Beschrijving van de wijziging

*Beschrijf kort wat deze Pull Request toevoegt of aanpast en waarom. Verwijs altijd naar het gekoppelde issue (bv. `Closes #14`).*

* **Gerelateerd Issue:** Closes #
* **Type wijziging:**
  * [ ] `[FEAT]` Nieuwe functionaliteit of VitePress component
  * [ ] `[FIX]` Bugfix of correctie van foutieve informatie
  * [ ] `[DOC]` Nieuw begrip, error-kaart, werkwijzer of architectuurdocument
  * [ ] `[REF]` Refactoring van structuur, schema's of stijl
  * [ ] `[CHORE]` CI/CD-workflows, dependencies of repo-configuratie

---

## 2. Definition of Done (DoD) Checklist

*Controleer en vink alle relevante onderdelen af vóórdat een reviewer wordt aangevraagd of de PR wordt gemerged naar `main`.*

### Naamgeving & Traceerbaarheid

* [ ] **PR-titel:** Volgt `[FEAT|FIX|DOC|REF|CHORE] Korte omschrijving (#<nr>)`.
* [ ] **Branch-naam:** Volgt `feat|fix|docs|refactor|chore/<nr>-korte-slug` in `kebab-case`.
* [ ] **Kleine scope:** De PR is gefocust op één logische wijziging ($\le 400$ regels, geen *Phantom Changes*) met atomaire commits.

### Content, Schema's & Architectuur

* [ ] **Frontmatter & Schema:** Nieuwe of aangepaste `.md`-bestanden in `src/content/` voldoen aan de JSON-schema's in `src/schemas/`.
* [ ] **Stijl & Conventies:** Opmaak en codevoorbeelden volgen `RULES.md`, `.editorconfig` en de huisstijl in `docs/werkwijzers/`.
* [ ] **Diagrammen & Links:** Alle **Mermaid-diagrammen** renderen zonder syntaxfouten en er zijn geen dode interne links.

### CI/CD, Security & Review

* [ ] **GitHub Actions Green:** De geautomatiseerde validatie-checks (`npm test` en `npm run docs:build`) zijn geslaagd.
* [ ] **Zero Secrets Check:** Er zijn geen gevoelige gegevens, tokens of lokale `.env`-bestanden gecommit.
* [ ] **Self-Review:** De volledige diff is nagelezen op typfouten en opmaak vóór het openen van de review.