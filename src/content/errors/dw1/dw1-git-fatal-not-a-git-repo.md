---
type: error
slug: "dw1-git-fatal-not-a-git-repo"
foutcode: "fatal: not a git repository (or any of the parent directories): .git"
titel: "Geen Git-repository gevonden"
vak: "DW1"
semester: "SEM1"
gerelateerde_begrippen: ["git", "staging-area"]
tags: ["git", "vcs", "cli", "valkuil"]
---

# fatal: not a git repository (or any of the parent directories): .git

### Waarom gebeurt dit?
Je voert een Git-commando (zoals `git status`, `git add` of `git commit`) uit in een map die nog niet geïnitialiseerd is met `git init`, óf je bent na het clonen van een GitHub-repository vergeten om met `cd` in de aangemaakte repositorymap te navigeren.

### Hoe los je het meteen op?
Controleer met `dir /a` (CMD) of `ls -al` (Bash) of de verborgen submap `.git` aanwezig is. Navigeer met `cd` naar de juiste repository-map of initialiseer een nieuwe repo met `git init`.

```cmd
:: ❌ Fout: vergeten de gekloonde map binnen te gaan
git clone https://github.com/gebruiker/mijn-project.git
git status
:: Resultaat: fatal: not a git repository...

:: ✅ Goed: navigeer eerst in de repository-map
git clone https://github.com/gebruiker/mijn-project.git
cd mijn-project
git status
```
