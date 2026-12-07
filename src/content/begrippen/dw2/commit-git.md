---
type: begrip
slug: "commit-git"
titel: "Commit (Git)"
beginletter: "C"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Project", "Versiebeheer Git", "DB"]
tags: ["git", "vcs", "tracking"]
---

# Commit (Git)

*Een permanente momentopname (snapshot) van alle bestanden die in de staging area stonden op een bepaald tijdstip. Elke commit krijgt een unieke cryptografische hash (SHA) en een beschrijvende commit message. Hierdoor kan de volledige geschiedenis van een project nauwkeurig gevolgd en hersteld worden.*

### Over de vakken heen
Komt voor in alle programmeervakken; een commit is vergelijkbaar met een transactie (`COMMIT`) in SQL (**DB**): het definitief wegschrijven van je afgebakende wijzigingen.

### Codevoorbeeld
```bash
# Bestanden stagen en committen met duidelijke omschrijving
git add index.html styles.css
git commit -m "fix: sluitende html-tag hersteld"
git log --oneline
```
