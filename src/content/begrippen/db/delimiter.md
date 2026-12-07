---
type: begrip
slug: "delimiter"
titel: "DELIMITER"
beginletter: "D"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Shell Scripting"]
tags: ["stored-procedures", "triggers", "mysql-shell"]
---

# DELIMITER

`DELIMITER` is een client-commando in MySQL waarmee je het standaardscheidingsteken voor instructies (normaal de puntkomma `;`) tijdelijk verandert naar een ander symbool (zoals `//` of `$$`). Dit is noodzakelijk bij het definiëren van stored procedures, functies en triggers omdat deze meerdere interne SQL-statements bevatten die elk met een puntkomma moeten eindigen. Zonder aangepaste delimiter zou de parser de definitie voortijdig afbreken.

### Over de vakken heen
In **Shell Scripting** of programmeertalen kom je delimiters tegen bij het parsen van CSV-bestanden (waarbij komma's of puntkomma's velden scheiden) of heredoc-syntax in Bash (`<<EOF`).

### Codevoorbeeld
```sql
DELIMITER //
CREATE PROCEDURE GetAllBooks()
BEGIN
    SELECT * FROM boeken;
END;
//
DELIMITER ;
```
