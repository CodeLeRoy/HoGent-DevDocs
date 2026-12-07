---
type: begrip
slug: "branch-git"
titel: "Branch (Git)"
beginletter: "B"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Project", "Versiebeheer Git"]
tags: ["git", "workflow", "collaboration"]
---

# Branch (Git)

*Een afzonderlijke ontwikkelingslijn binnen een Git-repository die aftakt van de hoofdcode (zoals `main`). Hiermee kunnen ontwikkelaars aan nieuwe features of bugfixes werken zonder de werkende basiscode van het team te verstoren. Na afronding en testen wordt een branch samengevoegd via een merge of pull request.*

### Over de vakken heen
In teamprojecten (zoals Software Engineering of Projectwerk) werkt elke student op zijn eigen feature-branch (`feature/login`) conform Git Flow of trunk-based development.

### Codevoorbeeld
```bash
# Nieuwe feature-branch aanmaken en activeren
git branch feature-login
git switch feature-login

# Wijzigingen committen en branch naar remote sturen
git add .
git commit -m "feat: login form toegevoegd"
git push -u origin feature-login
```
