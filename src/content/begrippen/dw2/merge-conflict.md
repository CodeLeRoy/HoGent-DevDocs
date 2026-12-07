---
type: begrip
slug: "merge-conflict"
titel: "Merge Conflict (Git)"
beginletter: "M"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Project", "Versiebeheer Git"]
tags: ["git", "collaboration", "merging", "troubleshooting"]
---

# Merge Conflict (Git)

*Een situatie in Git waarbij twee verschillende commits wijzigingen bevatten op exact dezelfde regels in een bestand, waardoor Git deze niet automatisch kan samenvoegen. Git pauzeert de merge en plaatst conflictmarkers (`<<<<<<< HEAD`, `=======`, `>>>>>>>`) in het betreffende bestand. De ontwikkelaar moet het bestand manueel corrigeren, stagen en afronden met een merge-commit.*

### Over de vakken heen
Onvermijdelijk in groepsprojecten waarin meerdere programmeurs tegelijk aan dezelfde C# classes, HTML-pagina's of configuratiebestanden werken.

### Codevoorbeeld
```html
<!-- Weergave van een conflict in index.html -->
<<<<<<< HEAD
<h1>HTML and CSS: The Missing Manual</h1>
=======
<h1>CSS3: The Missing Manual</h1>
>>>>>>> 18eef371b812c9f8a1ba451d135c2520583765bb
```
```bash
# Oplossen na het handmatig editen van het bestand:
git add index.html
git commit -m "fix: merge conflict opgelost in h1-titel"
git push
```
