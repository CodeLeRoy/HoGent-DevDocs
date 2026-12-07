---
type: begrip
slug: "backreference"
titel: "Backreference"
beginletter: "B"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Programmeren C#", "Webdevelopment JS"]
tags: ["regex", "pcre", "string-manipulation"]
---

# Backreference

*Een reguliere expressie-mechanisme waarmee verwezen wordt naar tekst die eerder door een vanggroep tussen ronde haakjes `()` is gematcht. Binnen het zoekpatroon zelf gebeurt dit met `\1`, `\2`, etc., terwijl dit bij zoek-en-vervangacties meestal genoteerd wordt als `$1` of `$2`. Dit stelt ontwikkelaars in staat om herhalende patronen te valideren of delen van strings te herordenen.*

### Over de vakken heen
In C# (`Regex.Replace`) en JavaScript (`String.prototype.replace`) gebruik je backreferences intensief om invoervelden te formatteren of data zoals datums en telefoonnummers te transformeren.

### Codevoorbeeld
```text
# Zoeken van herhaalde woorden met backreference \1
(\b\w+)\s+\1

# Find & Replace in tekst: verwissel twee woorden
# Zoekveld:   (\w+)\s+(\w+)
# Vervangveld: $2 $1
```
