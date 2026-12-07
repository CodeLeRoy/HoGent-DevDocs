---
type: error
slug: "dw2-git-merge-conflict"
foutcode: "CONFLICT (content): Merge conflict in [bestand]"
titel: "Git Merge Conflict bij gelijktijdige aanpassingen"
vak: "DW2"
semester: "SEM2"
gerelateerde_begrippen: ["merge-conflict", "branch-git", "commit-git"]
tags: ["git", "merge", "conflict", "cli"]
---

# CONFLICT (content): Merge conflict in [bestand]

### Waarom gebeurt dit?
Deze melding ontstaat wanneer twee ontwikkelaars (of twee lokale branches) wijzigingen hebben aangebracht op exact dezelfde regel(s) in een bestand en deze proberen samen te voegen via `git pull` of `git merge`. Git kan niet automatisch beslissen welke versie behouden moet blijven en markeert de botsende regels met conflictmarkers (`<<<<<<< HEAD`, `=======`, `>>>>>>>`).

### Hoe los je het meteen op?
Open het conflicterende bestand in een editor, verwijder de conflictmarkers en kies de juiste coderegels. Voeg het bestand vervolgens toe aan de staging area en rond de merge af met een commit.

```bash
# 1. Bekijk welke bestanden in conflict zijn
git status

# 2. Open index.html en los het conflict op:
# ❌ FOUT (onopgeloste markers laten staan):
<<<<<<< HEAD
<h1>HTML and CSS: The Misssing Manual</h1>
=======
<h1>CSS3: The Missing Manual</h1>
>>>>>>> 18eef371b812c9f8a1ba451d135c2520583765bb

# ✅ GOED (markers gewist en tekst samengevoegd/hersteld):
<h1>HTML and CSS: The Missing Manual</h1>

# 3. Stage het herstelde bestand en commit de merge
git add index.html
git commit -m "fix: merge conflict in index.html opgelost"
git push
```
