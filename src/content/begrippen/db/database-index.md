---
type: begrip
slug: "database-index"
titel: "Index"
beginletter: "I"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Datastructuren"]
tags: ["performantie", "zoekbomen", "optimalisatie"]
---

# Index

Een index is een achterliggende zoekboom (zoals een B-Tree) die de database-engine helpt om records razendsnel terug te vinden zonder de hele tabel te moeten doorzoeken. Naast opzoekingen versnelt een index ook zoekopdrachten via `WHERE`-voorwaarden en joins. Het nadeel is dat indexen extra schijfruimte kosten en datawijzigingen (`INSERT`, `UPDATE`, `DELETE`) vertragen omdat de zoekboom telkens bijgewerkt moet worden.

### Over de vakken heen
In **Datastructuren** is dit vergelijkbaar met een `Dictionary<TKey, TValue>` of binaire zoekboom in het geheugen, waarmee je in \(O(\log n)\) zoekt in plaats van \(O(n)\) in een ongeordende lijst.

### Codevoorbeeld
```sql
CREATE INDEX idx_emp_last_name 
ON employees (last_name);

SHOW INDEXES FROM employees;
```
