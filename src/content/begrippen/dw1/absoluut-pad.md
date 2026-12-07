---
type: begrip
slug: "absoluut-pad"
titel: "Absoluut pad"
beginletter: "A"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis", "Web Development", "Databasebeheer"]
tags: ["bestandsbeheer", "windows", "linux", "paden"]
---

# Absoluut pad

*Een absoluut pad is de volledige adresbeschrijving van een bestand of map vanaf de wortel (root) van het bestandssysteem. Het verwijst altijd naar exact dezelfde locatie, ongeacht de map waarin de gebruiker of het proces zich op dat moment bevindt.*

### Over de vakken heen
In **C# (Programmeren Basis)** vermijd je hardcoded absolute paden (`C:\...`) omdat code dan niet werkt op computers van medestudenten; je gebruikt daar relatieve paden of configuratiebestanden. In **Web Development (HTML/CSS)** gebruik je zelden absolute schijfpaden, maar wel absolute URL's (bijvoorbeeld `https://...`) of virtuele serverroots (`/images/...`). In **SQL** kom je absolute paden soms tegen bij import- en exportcommando's van backupbestanden op de databaseserver.

### Codevoorbeeld
```cmd
:: Voorbeeld van een absoluut pad in Windows CMD
type C:\Users\an\Downloads\info.txt
```
