---
type: begrip
slug: "klassendiagram"
titel: "Klassendiagram (Class Diagram)"
beginletter: "K"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Softwareontwerp 2"]
tags: ["uml", "modelleren"]
---

# Klassendiagram

Een klassendiagram is een structureel UML-diagram dat de statische opbouw van objectgeoriënteerde programmacode visualiseert. Het toont de klassen (met hun attributen en methoden) en de onderlinge relaties (associatie, aggregatie, compositie, overerving en realisatie).

### Over de vakken heen
Het klassendiagram dient als directe technische specificatie voor het schrijven van objectgeoriënteerde C#-toepassingen; het vertelt de programmeur exact welke klassen, properties en methodesignaturen moeten worden aangemaakt.

### Codevoorbeeld
```text
+-----------------------------------+
|               Dier                |
+-----------------------------------+
| - _chipNr : string                |
| - _geboortedatum : DateTime       |
+-----------------------------------+
| + GetAge() : int                  |
+-----------------------------------+
```
