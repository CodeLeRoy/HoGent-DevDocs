---
type: begrip
slug: "staging-area"
titel: "Staging Area"
beginletter: "S"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis", "Project Werk"]
tags: ["git", "versiebeheer", "index"]
---

# Staging Area

*De Staging Area (ook wel de 'Index' genoemd) is een tussenstation in Git waarin gewijzigde bestanden worden klaargezet voordat ze definitief worden vastgelegd in een commit. Dit stelt de ontwikkelaar in staat om selectief alleen samenhangende wijzigingen te groeperen in één logische versie.*

### Over de vakken heen
In ontwikkeltools zoals **Visual Studio** en **VS Code** zie je de Staging Area grafisch terug als "Staged Changes" versus "Changes", wat helpt om overzicht te houden over welke bestanden deel zullen uitmaken van de volgende git-commit.

### Codevoorbeeld
```bash
# Voeg een bestand toe aan de Staging Area (status wordt 'staged')
git add Program.cs
git status
```
