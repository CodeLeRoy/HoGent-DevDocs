---
type: begrip
slug: "ntfs"
titel: "NTFS"
beginletter: "N"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Besturingssystemen", "Beveiliging"]
tags: ["bestandssystemen", "windows", "beveiliging"]
---

# NTFS

*NTFS (New Technology File System) is het standaard bestandssysteem voor moderne Windows-besturingssystemen. Het biedt geavanceerde functies zoals bestandstoegangsrechten (Access Control Lists), bestandstransactie-logging (journaling), compressie en transparante encryptie via BitLocker.*

### Over de vakken heen
Bij het bouwen van Windows-applicaties of webservers (IIS) bepalen de onderliggende NTFS-rechten of de software bestanden in een map mag lezen of schrijven. Fouten van het type `UnauthorizedAccessException` in **C#** worden dikwijls veroorzaakt door ontbrekende NTFS-schrijfrechten.

### Codevoorbeeld
```cmd
:: Controleer het bestandssysteem van de C-schijf in CMD
fsutil fsinfo volumeinfo C:
```
