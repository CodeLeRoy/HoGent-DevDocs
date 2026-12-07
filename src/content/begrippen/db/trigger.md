---
type: begrip
slug: "trigger"
titel: "Trigger"
beginletter: "T"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Gevorderd (C#)", "Softwareontwerp"]
tags: ["triggers", "automatisering", "auditing"]
---

# Trigger

Een trigger is een speciaal type opgeslagen databankprocedure die automatisch wordt geactiveerd als reactie op een `INSERT`-, `UPDATE`- of `DELETE`-gebeurtenis op een specifieke tabel. Triggers worden geconfigureerd met een timing (`BEFORE` of `AFTER`) en kunnen oude en nieuwe rijwaarden inspecteren via de sleutelwoorden `OLD` en `NEW`. Ze worden veelal ingezet voor geautomatiseerde audit-logging en complexe integriteitscontroles.

### Over de vakken heen
In **C#** en JavaScript zijn triggers conceptueel identiek aan event handlers of interceptors (zoals `OnPropertyChanged` of Entity Framework SaveChanges-interceptors) die automatisch afgaan bij datawijzigingen.

### Codevoorbeeld
```sql
DELIMITER //
CREATE TRIGGER trg_klanten_audit_delete
AFTER DELETE ON klanten
FOR EACH ROW
BEGIN
    INSERT INTO klanten_audit (klant_id, naam, actie, tijdstip)
    VALUES (OLD.id, OLD.naam, 'DELETE', NOW());
END //
DELIMITER ;
```
