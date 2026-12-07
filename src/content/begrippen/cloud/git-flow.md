---
type: begrip
slug: "git-flow"
titel: "Git Flow & Feature Branching"
beginletter: "G"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["Git"]
tags: ["versiebeheer", "samenwerking", "agile", "branches"]
---

# Git Flow & Feature Branching

*Een vertakkingsstrategie voor Git waarbij ontwikkelaars nieuwe functionaliteiten isoleren in aparte feature branches alvorens ze via pull requests samen te voegen in de hoofdcodebasis (`main`). Dit voorkomt conflicten en beschermt de stabiliteit van release-omgevingen.*

### Over de vakken heen
In eerdere semesters gebruik je **Git** vaak voor individueel versiebeheer met rechtstreekse commits op `main`. In teamprojecten binnen **Cloud** en **DevOps** is feature branching met reviewregels en status checks verplicht.

### Codevoorbeeld
```bash
# Nieuwe feature-branch aanmaken en publiceren
git checkout -b feature/quote-api-endpoint
git add .
git commit -m "feat: add calculation endpoint for price quotes"
git push -u origin feature/quote-api-endpoint
```
