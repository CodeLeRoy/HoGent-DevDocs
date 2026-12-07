---
type: begrip
slug: "eerste-normaalvorm"
titel: "Eerste Normaalvorm (1NF)"
beginletter: "E"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken"]
tags: ["erd", "normalisatie", "databanken"]
---

# Eerste Normaalvorm (1NF)

Een relationele tabel bevindt zich in de Eerste Normaalvorm (1NF) als elk attribuut uitsluitend één enkele, ondeelbare (atomaire) waarde bevat. Dit betekent dat samengestelde velden (zoals een volledig adres) moeten worden opgesplitst en herhalende groepen of lijstjes (zoals meerdere telefoonnummers in één veld) verboden zijn.

### Over de vakken heen
In **SQL** vormt 1NF de absolute basis voor relationele integriteit; zonder atomaire waarden kun je geen indexen aanmaken of efficiënt sorteren en filteren met `WHERE`.

### Codevoorbeeld
```text
NIET 1NF:  [ID: 1 | Naam: "Jan Peeters" | Telefoons: "0470/11; 0480/22"]
WEL 1NF:   Tabel Klant (ID, Voornaam, Familienaam)
           Tabel KlantTelefoon (KlantID, Telefoonnummer)
```
