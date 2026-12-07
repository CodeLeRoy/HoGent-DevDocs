---
type: begrip
slug: "domeinregel"
titel: "Domeinregel (Business Rule)"
beginletter: "D"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken", "Programmeren Basis 2"]
tags: ["analyse", "requirements"]
---

# Domeinregel

Een domeinregel is een formele beperking of voorwaarde die inherent geldt binnen het werkterrein van de organisatie en waar de software zich verplicht aan moet conformeren. Domeinregels ontstaan uit wetgeving, beleid of fysieke restricties van het domein.

### Over de vakken heen
Domeinregels worden in **SQL** afgedwongen met `CHECK`-constraints en triggers, en in **C#** gevalideerd in de setters van properties of business services vóórdat data wordt opgeslagen.

### Codevoorbeeld
```sql
-- Domeinregel: Een reservatie kan maximaal 2 uur aaneensluitend duren
ALTER TABLE Reservatie 
ADD CONSTRAINT CK_MaxDuur CHECK (DuurMinuten <= 120);
```
