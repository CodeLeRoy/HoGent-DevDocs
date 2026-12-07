---
type: error
slug: "dw2-git-push-rejected-non-fast-forward"
foutcode: "[rejected - non-fast-forward] error: failed to push some refs"
titel: "Git push geweigerd (remote bevat niet-gesynchroniseerde commits)"
vak: "DW2"
semester: "SEM2"
gerelateerde_begrippen: ["git", "commit-git", "staging-area-git"]
tags: ["git", "push", "pull", "cli"]
---

# [rejected - non-fast-forward] error: failed to push some refs

### Waarom gebeurt dit?
Dit treedt op wanneer je lokale commits naar GitHub wilt sturen via `git push`, terwijl een teamgenoot (of jijzelf vanaf een andere machine) al nieuwe commits heeft gepusht naar de remote repository. Git weigert je push omdat je lokale branch achterloopt op de remote branch en de wijzigingen niet "fast-forward" kunnen worden toegevoegd.

### Hoe los je het meteen op?
Haal altijd eerst de meest recente wijzigingen op via `git pull` (eventueel met `--no-rebase` als Git daarom vraagt), controleer of alles compileert of merge, en voer daarna pas `git push` uit.

```bash
# ❌ FOUT: Herhaaldelijk forceren of blijven pushen zonder de remote op te halen
git push

# ✅ GOED: Eerst synchroniseren met de remote en daarna pas pushen
git pull --no-rebase
# Controleer de status
git status
# Push nu de geïntegreerde commit(s)
git push
```
