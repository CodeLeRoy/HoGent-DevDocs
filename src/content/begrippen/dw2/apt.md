---
type: begrip
slug: "apt"
titel: "APT (Advanced Packaging Tool)"
beginletter: "A"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Programmeren", "DevOps"]
tags: ["linux", "ubuntu", "package-management", "cli"]
---

# APT (Advanced Packaging Tool)

*De officiële pakketbeheerder voor Debian- en Ubuntu-Linuxdistributies. APT downloadt en installeert software en afhankelijkheden automatisch uit centrale online opslagplaatsen (repositories). Voor het installeren van nieuwe pakketten moet altijd eerst de lokale pakketindex bijgewerkt worden.*

### Over de vakken heen
Vergelijkbaar met NuGet in C#/.NET of npm in JavaScript/TypeScript; het automatiseert het ophalen, updaten en verwijderen van afhankelijkheden en tools.

### Codevoorbeeld
```bash
# Lokale index updaten en pakketten installeren
sudo apt update
sudo apt install apache2 php mysql-server
```
