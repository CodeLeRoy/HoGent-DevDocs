---
type: error
slug: "so1-erd-berekende-waarden-opslaan"
foutcode: "ERD_STORED_CALCULATED_ATTRIBUTE"
titel: "Berekende of vluchtige waarden modelleren als tabelattribuut"
vak: "SO1"
semester: "SEM1"
gerelateerde_begrippen: ["attribuut", "redundantie", "normalisatie"]
tags: ["erd", "databanken", "analyse"]
---

# ERD_STORED_CALCULATED_ATTRIBUTE

### Waarom gebeurt dit?
In opgaves wordt vaak gevraagd: *"Toon ook de winnaar van de wedstrijd of het totaal aantal deelnemers"*. Studenten voegen dan attributen zoals `aantalDeelnemers` of `winnaar` toe aan de tabel `Wedstrijd`. Dit introduceert redundantie en volatiliteit: bij elke nieuwe inschrijving raakt het veld verouderd als het niet handmatig wordt bijgewerkt.

### Hoe los je het meteen op?
Sla berekende of afleidbare data **nooit** statisch op in een tabelkolom. Bereken ze dynamisch via een SQL-query (`COUNT()`, `MAX()`) of een C#-methode. Bewaar in de plaats altijd niet-vluchtige brongegevens (zoals `geboortedatum` in plaats van `leeftijd`).

❌ **Fout:**
```sql
CREATE TABLE Wedstrijd (
    id INT PRIMARY KEY,
    locatie VARCHAR(50),
    aantal_deelnemers INT, -- FOUT: afleidbaar via COUNT(deelnames)
    winnaar_id INT         -- FOUT: afleidbaar via MAX(score)
);
```

✅ **Goed:**
```sql
-- Enkel basisgegevens opslaan:
CREATE TABLE Wedstrijd (
    id INT PRIMARY KEY,
    locatie VARCHAR(50),
    datum DATE
);

-- Berekende data opvragen via een runtime query:
SELECT COUNT(*) FROM Deelname WHERE wedstrijd_id = 12;
```
