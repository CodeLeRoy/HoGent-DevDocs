---
type: error
slug: "dw1-git-nested-repo"
foutcode: "fatal: don't clone into an existing repo"
titel: "Repository genest clonen in een bestaande Git repo"
vak: "DW1"
semester: "SEM1"
gerelateerde_begrippen: ["git", "gitignore"]
tags: ["git", "examenvalkuil", "vcs"]
---

# fatal: don't clone into an existing repo

### Waarom gebeurt dit?
In de cursus wordt expliciet gewaarschuwd: *"Doe nooit `git clone` in een bestaande repo"*. Als je al in een map zit die onder Git-versiebeheer valt en je voert daarbinnen een nieuw `git clone`-commando uit, ontstaat een corrupte geneste structuur (of submodule) die tracking-problemen en merge-conflicten oplevert op GitHub.

### Hoe los je het meteen op?
Controleer altijd met `git status` of je je al in een actieve repository bevindt voordat je een nieuw project clonet of initialiseert. Zorg er tevens voor dat je repos **niet** onder gesynchroniseerde cloudmappen zoals OneDrive of Dropbox bewaart.

```bash
# ❌ Fout: clone uitvoeren binnen een actieve repo
cd ~/mijn-oude-repo
git clone [suspicious link removed]

# ✅ Goed: navigeer naar een neutrale hoofdmap (buiten OneDrive/Dropbox)
cd ~/workspace/
git clone [suspicious link removed]
```
