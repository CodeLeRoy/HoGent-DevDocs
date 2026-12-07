---
type: begrip
slug: "gitignore"
titel: ".gitignore"
beginletter: "G"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis", "Web Development"]
tags: ["git", "versiebeheer", "configuratie"]
---

# .gitignore

*Een `.gitignore`-bestand is een configuratietekstbestand in de hoofdmap van een Git-repository waarin patronen staan van bestanden en mappen die Git doelbewust moet negeren. Hiermee voorkom je dat gecompileerde binaries, configuraties met wachtwoorden of tijdelijke OS-bestanden op GitHub belanden.*

### Over de vakken heen
In **C#** sluit je via `.gitignore` typisch de mappen `bin/` en `obj/` uit, omdat deze automatisch door de compiler worden gegenereerd. In **Web Development (Node.js/TypeScript)** negeer je altijd de reusachtige map `node_modules/`.

### Codevoorbeeld
```gitignore
# Negeer gecompileerde uitvoerbestanden en PDF-documentatie
*.exe
*.pdf
bin/
obj/
```
