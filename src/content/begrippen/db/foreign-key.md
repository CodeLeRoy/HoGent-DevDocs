---
type: begrip
slug: "foreign-key"
titel: "Foreign Key (FK)"
beginletter: "F"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Gevorderd (C#)", "SO1", "Databanken"]
tags: ["relaties", "integriteit", "constraints", "erd", "databanken"]
---

# Foreign Key (FK)

Een vreemde sleutel (Foreign Key) is een kolom (of combinatie van kolommen) in een tabel die verwijst naar de primaire sleutel van een andere tabel. Hiermee leg je expliciete relaties tussen gegevens vast en garandeer je referentiële integriteit. Het RDBMS weigert ongeldige waarden die niet voorkomen in de gerelateerde tabel. Binnen **SO1** en ERD-modellering bevindt een Foreign Key zich verplicht altijd aan de "veel"-kant (`*`) van een 1-op-veel relatie.

### Over de vakken heen
* **Softwareontwerp (SO1 / ERD):** In een ERD tekent men dit als de relatielijn met pijl of 'kraaienpoot' tussen twee entiteiten, gekoppeld aan een expliciet `FK*` of `FK o` attribuut aan de "veel"-kant.
* **SQL (DB):** In SQL bewaakt een Foreign Key de **referentiële integriteit**: de database-engine weigert rijen toe te voegen met een FK die niet bestaat in de doeltabel, en kan updates of deletes blokkeren of cascaderen.
* **C# (Entity Framework):** Vormt een foreign key de basis voor navigatie-eigenschappen (navigation properties) tussen klassen.

### Codevoorbeeld
```sql
CREATE TABLE boeken (
    id INT PRIMARY KEY,
    titel VARCHAR(50),
    auteur_id INT,
    CONSTRAINT boeken_aut_fk FOREIGN KEY (auteur_id) REFERENCES auteurs(id)
);
```
