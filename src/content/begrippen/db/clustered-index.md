---
type: begrip
slug: "clustered-index"
titel: "Clustered Index"
beginletter: "C"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Besturingssystemen"]
tags: ["indexen", "performantie", "opslag"]
---

# Clustered Index

Een clustered index is een indexstructuur die de daadwerkelijke fysieke volgorde van de gegevensrijen op de harde schijf bepaalt. Omdat de rijen zelf maar in één fysieke volgorde kunnen worden opgeslagen, kan een tabel maximaal één clustered index bevatten. In MySQL (InnoDB) wordt de clustered index standaard automatisch gekoppeld aan de primaire sleutel van de tabel.

### Over de vakken heen
In **Softwareontwerp** en datastructuren is dit vergelijkbaar met een gesorteerd array of een B-Tree waarbij het databestand zelf gesorteerd is op zijn unieke identifier.

### Codevoorbeeld
```sql
-- Door het definiëren van een PRIMARY KEY maakt MySQL automatisch een clustered index aan:
ALTER TABLE employees ADD CONSTRAINT emp_id_pk PRIMARY KEY (employee_id);
```
