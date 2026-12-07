---
type: begrip
slug: "auto-increment"
titel: "Auto-increment"
beginletter: "A"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Basis (C#)"]
tags: ["sleutels", "constraints", "ddl"]
---

# Auto-increment

`AUTO_INCREMENT` is een trefwoord in MySQL waarmee een numerieke kolom automatisch bij elke nieuwe `INSERT` een opeenvolgende, unieke numerieke waarde krijgt. Het wordt vrijwel altijd toegepast op de primaire sleutel van een tabel om handmatige sleuteltoewijzing overbodig te maken. Deze eigenschap kan uitsluitend worden gebruikt in combinatie met een geheel getaltype zoals `INT` of `BIGINT`.

### Over de vakken heen
In **Softwareontwerp** en ERD-modellering noem je dit een "surrogaatsleutel" (surrogate key). In Microsoft SQL Server heet dit `IDENTITY(1,1)` en in C# Entity Framework staat dit standaard ingesteld als `DatabaseGeneratedOption.Identity`.

### Codevoorbeeld
```sql
CREATE TABLE producten (
    id INT PRIMARY KEY AUTO_INCREMENT,
    naam VARCHAR(50) NOT NULL
);
```
