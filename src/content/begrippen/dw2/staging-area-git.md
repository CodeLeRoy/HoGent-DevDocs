---
type: begrip
slug: "staging-area-git"
titel: "Staging Area (Git Index)"
beginletter: "S"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Project", "Versiebeheer Git", "DW1"]
tags: ["git", "workflow", "vcs"]
---

# Staging Area (Git Index)

*Een virtueel voorbereidingsgebied in Git waarin gewijzigde bestanden klaargezet worden voordat ze definitief worden gecommit. Bestanden worden van de working directory naar de staging area overgebracht met `git add`. Hierdoor heeft de ontwikkelaar de controle om gerelateerde wijzigingen selectief en modulair te groeperen in afzonderlijke commits.*

### Over de vakken heen
In IDE's zoals Visual Studio en VS Code (**DW1 / DW2**) komt de staging area visueel overeen met de sectie "Staged Changes" in het source control-paneel.

### Codevoorbeeld
```bash
# Wijzigingen inspecteren en specifiek toevoegen aan staging
git status
git add index.html
git diff --staged
```
