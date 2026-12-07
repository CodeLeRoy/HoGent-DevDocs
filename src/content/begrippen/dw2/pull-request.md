---
type: begrip
slug: "pull-request"
titel: "Pull Request (PR)"
beginletter: "P"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Project", "Versiebeheer Git", "CLOUD"]
tags: ["github", "git", "code-review", "collaboration"]
---

# Pull Request (PR)

*Een samenwerkingsmechanisme op platforms zoals GitHub waarbij een ontwikkelaar vraagt om wijzigingen van een feature-branch samen te voegen in de hoofdbranch (`main`). Een PR maakt peer-reviews, discussies over code en geautomatiseerde tests mogelijk vóór de integratie. Na goedkeuring kan de PR via een merge commit of squash and merge definitief worden ingeladen.*

### Over de vakken heen
De standaardmanier van samenwerken in het werkveld en teamprojecten; code wordt pas samengevoegd als minstens één medestudent of lead developer de review heeft goedgekeurd. Binnen **Cloud Ontwikkeling (`CLOUD`)** en agile softwareontwikkeling wordt een Pull Request bovendien gekoppeld aan verplichte GitHub Actions CI-statuschecks, zodat een feature-branch pas met `main` gemerged kan worden wanneer zowel de code-review als alle geautomatiseerde unit- en integratietests slagen.

### Codevoorbeeld
```bash
# Stap 1: Push lokale branch naar GitHub
git push -u origin feature/cosmos-repo

# Stap 2 (DW2): Open GitHub.com en klik op "Compare & pull request"
# Of maak de PR direct aan via de GitHub CLI (CLOUD):
gh pr create --title "feat: add Cosmos DB order repository" \
             --body "Implementeert NoSQL persistence voor orders conform Issue #42." \
             --base main --head feature/cosmos-repo
```
