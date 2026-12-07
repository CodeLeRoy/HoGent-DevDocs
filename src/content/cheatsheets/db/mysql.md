---
type: cheatsheet
slug: "mysql"
titel: "MySQL & SQL Cheat Sheet"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["DW1", "DW2", "PRG2"]
tags: ["sql", "mysql", "ddl", "dml", "joins", "transactions", "oefendatabanken"]
---

# MySQL & SQL Cheat Sheet

Printvriendelijk naslagwerk voor **Databanken (`DB`)** met MySQL Shell-commando's, `SELECT`/`JOIN`-opbouw, ingebouwde functies, DDL/constraints, transacties en de drie standaard oefendatabanken (`bib`, `db-foundations` en `store`).

---

## 1. MySQL Shell Commando's

| Commando | Beschrijving | Voorbeeld |
| :--- | :--- | :--- |
| `\connect` | Verbinding maken met een MySQL-server | `\connect root@localhost:3306` |
| `\sql` | Schakelen naar SQL-modus in MySQL Shell | `\sql` |
| `\source` | Een extern `.sql`-script uitvoeren | `\source C:/sql/01_schema.sql` |
| `\help` | Hulp en documentatie tonen | `\help \connect` |
| `\quit` | MySQL Shell afsluiten | `\quit` |

---

## 2. Database- & Tabelinspectie

```sql
SHOW DATABASES;                      -- Alle beschikbare databanken tonen
USE bib;                             -- Actieve databank selecteren
SHOW TABLES;                         -- Alle tabellen in de actieve databank tonen
DESCRIBE boeken;                     -- Kolommen, types, NULL en keys bekijken
SHOW COLUMNS FROM boeken;            -- Zelfde overzicht als DESCRIBE
SHOW CREATE TABLE boeken;            -- Volledige CREATE TABLE DDL + constraints tonen
SHOW INDEXES FROM boeken;            -- Alle indexen op een tabel tonen
```

---

## 3. Opbouw van een `SELECT`-query

### Schrijfvolgorde vs. logische uitvoeringsvolgorde

```sql
SELECT DISTINCT kolom1, COUNT(*) AS aantal
FROM tabel_a a
INNER JOIN tabel_b b ON a.id = b.a_id
WHERE a.status = 'ACTIEF'
GROUP BY kolom1
HAVING COUNT(*) >= 2
ORDER BY aantal DESC, kolom1 ASC
LIMIT 10 OFFSET 0;
```

| Volgorde | Clausule | Rol |
| :---: | :--- | :--- |
| 1 | `FROM` / `JOIN` | Selecteert en koppelt de brontabellen |
| 2 | `WHERE` | Filtert individuele rijen (vóór groepering) |
| 3 | `GROUP BY` | Groepeert rijen op gedeelde kolomwaarden |
| 4 | `HAVING` | Filtert groepen (na aggregaatfuncties) |
| 5 | `SELECT` / `DISTINCT` | Berekent kolommen en verwijdert duplicaten |
| 6 | `ORDER BY` | Sorteert het resultaat (`ASC` of `DESC`) |
| 7 | `LIMIT` / `OFFSET` | Beperkt het aantal teruggegeven rijen |

---

## 4. `WHERE`-condities & Operator-prioriteit

### Belangrijkste operatoren

| Operator | Beschrijving | Voorbeeld |
| :--- | :--- | :--- |
| `=`, `<>` / `!=`, `<`, `<=`, `>`, `>=` | Vergelijkingsoperatoren | `WHERE prijs >= 19.95` |
| `BETWEEN a AND b` | Inclusief bereik (`>= a AND <= b`) | `WHERE jaar BETWEEN 2020 AND 2026` |
| `IN (...)` / `NOT IN (...)` | Waarde zit in lijst | `WHERE land IN ('BE', 'NL')` |
| `LIKE` / `NOT LIKE` | Patroonherkenning (`%` = 0..n tekens, `_` = 1 teken) | `WHERE naam LIKE 'De%'` |
| `IS NULL` / `IS NOT NULL` | Controle op ontbrekende waarde (nooit `= NULL`) | `WHERE einddatum IS NULL` |
| `EXISTS (subquery)` | Controleert of subquery minstens één rij oplevert | `WHERE EXISTS (SELECT 1 FROM ...)` |

### Prioriteit van logische operatoren (van hoog naar laag)

1. Haakjes `(...)`
2. Vermenigvuldiging en deling (`*`, `/`, `%`)
3. Optelling en aftrekking (`+`, `-`)
4. Vergelijkingen (`=`, `<>`, `<`, `>`, `BETWEEN`, `IN`, `LIKE`, `IS NULL`)
5. `NOT`
6. `AND`
7. `OR`

**Opgelet:** Gebruik altijd expliciete haakjes wanneer je `AND` en `OR` combineert, bijv. `WHERE (rol = 'ADMIN' OR rol = 'LECTOR') AND actief = 1`.

---

## 5. Ingebouwde Functies

### String-functies

| Functie | Omschrijving | Voorbeeld |
| :--- | :--- | :--- |
| `CONCAT(a, b, ...)` | Voegt strings samen | `CONCAT(voornaam, ' ', naam)` |
| `LENGTH(s)` / `CHAR_LENGTH(s)` | Lengte in bytes / tekens | `CHAR_LENGTH(titel)` |
| `LOWER(s)` / `UPPER(s)` | Kleine letters / hoofdletters | `LOWER(email)` |
| `TRIM(s)` | Verwijdert spaties aan begin en einde | `TRIM(naam)` |
| `SUBSTRING(s, start, len)` | Deelstring (1-gebaseerd) | `SUBSTRING(code, 1, 3)` |
| `LEFT(s, n)` / `RIGHT(s, n)` | Eerste / laatste `n` tekens | `LEFT(postcode, 2)` |
| `REPLACE(s, oud, nieuw)` | Vervangt tekstdeel | `REPLACE(tel, ' ', '')` |

### Datum- & tijdfuncties

| Functie | Omschrijving | Voorbeeld |
| :--- | :--- | :--- |
| `NOW()` / `CURDATE()` | Huidige datum + tijd / huidige datum | `WHERE vervaldatum < CURDATE()` |
| `YEAR(d)`, `MONTH(d)`, `DAY(d)` | Haalt jaar, maand of dag uit datum | `YEAR(datum) = 2026` |
| `DATEDIFF(d1, d2)` | Verschil in dagen (`d1 - d2`) | `DATEDIFF(eind, start)` |
| `DATE_ADD(d, INTERVAL n UNIT)` | Telt periode bij datum op | `DATE_ADD(datum, INTERVAL 14 DAY)` |
| `DATE_FORMAT(d, fmt)` | Formatteert datum als tekst | `DATE_FORMAT(datum, '%d/%m/%Y')` |

### Numerieke functies, Aggregatie & `COALESCE`

| Functie | Omschrijving | Voorbeeld |
| :--- | :--- | :--- |
| `ROUND(x, n)`, `FLOOR(x)`, `CEIL(x)` | Afronden op `n` decimalen, naar beneden of boven | `ROUND(prijs * 1.21, 2)` |
| `ABS(x)`, `MOD(a, b)` | Absolute waarde en rest bij deling | `ABS(saldo)` |
| `COUNT(*)`, `COUNT(kolom)` | Aantal rijen / aantal niet-NULL waarden | `COUNT(DISTINCT klant_id)` |
| `SUM(x)`, `AVG(x)`, `MIN(x)`, `MAX(x)` | Som, gemiddelde, minimum en maximum | `AVG(salaris)` |
| `COALESCE(a, b, ...)` | Geeft eerste niet-NULL waarde terug | `COALESCE(korting, 0)` |

---

## 6. `JOIN`-types

| Type | Gedrag | Voorbeeld |
| :--- | :--- | :--- |
| `INNER JOIN` | Enkel rijen met een match in **beide** tabellen | `FROM bestellingen b INNER JOIN klanten k ON b.klant_id = k.id` |
| `LEFT JOIN` | Alle rijen uit de **linker**tabel + matchende rechterrijen (`NULL` zonder match) | `FROM klanten k LEFT JOIN bestellingen b ON k.id = b.klant_id` |
| `RIGHT JOIN` | Alle rijen uit de **rechter**tabel + matchende linkerrijen | `FROM bestellingen b RIGHT JOIN klanten k ON b.klant_id = k.id` |
| `CROSS JOIN` | Cartesisch product (elke rij links gecombineerd met elke rij rechts) | `FROM maten CROSS JOIN kleuren` |
| Self-join | Tabel aan zichzelf koppelen met twee aliassen (bv. werknemer → manager) | `FROM employees e LEFT JOIN employees m ON e.manager_id = m.employee_id` |

---

## 7. Data Manipulatie (DML): `INSERT`, `UPDATE`, `DELETE`, `TRUNCATE`

```sql
-- Eén of meerdere rijen toevoegen
INSERT INTO klanten (voornaam, familienaam, email)
VALUES
    ('Amina', 'Peeters', 'amina@example.be'),
    ('Bram', 'Janssens', 'bram@example.be');

-- Bestaande rijen wijzigen (altijd met WHERE!)
UPDATE producten
SET prijs = ROUND(prijs * 1.05, 2)
WHERE categorie_id = 3;

-- Rijen verwijderen (altijd met WHERE!)
DELETE FROM uitleningen
WHERE ingeleverd_op < '2024-01-01';

-- Alle rijen razendsnel wissen en AUTO_INCREMENT resetten (DDL, geen rollback)
TRUNCATE TABLE tijdelijke_logs;
```

---

## 8. Data Definitie (DDL), Constraints, Indexes, Views & Transactions

### DDL & Constraints

```sql
CREATE DATABASE IF NOT EXISTS winkel
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE winkel;

CREATE TABLE producten (
    id INT AUTO_INCREMENT,
    sku VARCHAR(30) NOT NULL,
    naam VARCHAR(120) NOT NULL,
    prijs DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    categorie_id INT NOT NULL,
    CONSTRAINT pk_producten PRIMARY KEY (id),
    CONSTRAINT uq_producten_sku UNIQUE (sku),
    CONSTRAINT chk_producten_prijs CHECK (prijs >= 0),
    CONSTRAINT fk_producten_categorieen FOREIGN KEY (categorie_id)
        REFERENCES categorieen (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

ALTER TABLE producten ADD COLUMN actief BOOLEAN NOT NULL DEFAULT TRUE;
ALTER TABLE producten MODIFY COLUMN naam VARCHAR(150) NOT NULL;
ALTER TABLE producten DROP COLUMN actief;
RENAME TABLE producten TO artikelen;
DROP TABLE IF EXISTS artikelen;
```

### Indexes, Views & Transactions

```sql
-- Index aanmaken en verwijderen
CREATE INDEX idx_producten_categorie ON producten (categorie_id);
DROP INDEX idx_producten_categorie ON producten;

-- View (opgeslagen SELECT-query)
CREATE OR REPLACE VIEW vw_actieve_producten AS
SELECT id, naam, prijs
FROM producten
WHERE prijs > 0;

-- Transactie (ACID: alles of niets)
START TRANSACTION;
UPDATE rekeningen SET saldo = saldo - 100.00 WHERE id = 1;
UPDATE rekeningen SET saldo = saldo + 100.00 WHERE id = 2;
COMMIT;     -- Definitief opslaan (of ROLLBACK; bij een fout)
```

---

## 9. Overzicht van de 3 Standaard Oefendatabanken (`DB`)

### A. `bib` (Bibliotheekdatabank)

| Tabel | Belangrijkste kolommen & datatypes | Keys & Relaties |
| :--- | :--- | :--- |
| `auteurs` | `auteur_id` (`INT`), `voornaam` (`VARCHAR`), `familienaam` (`VARCHAR`), `geboortejaar` (`INT`) | `PK (auteur_id)` |
| `boeken` | `boek_id` (`INT`), `isbn` (`VARCHAR`), `titel` (`VARCHAR`), `publicatiejaar` (`INT`), `auteur_id` (`INT`) | `PK (boek_id)`, `UQ (isbn)`, `FK (auteur_id) -> auteurs.auteur_id` |
| `leden` | `lid_id` (`INT`), `voornaam` (`VARCHAR`), `familienaam` (`VARCHAR`), `email` (`VARCHAR`), `lid_sinds` (`DATE`) | `PK (lid_id)`, `UQ (email)` |
| `uitleningen` | `uitlening_id` (`INT`), `boek_id` (`INT`), `lid_id` (`INT`), `uitleendatum` (`DATE`), `retourdatum` (`DATE NULL`) | `PK (uitlening_id)`, `FK (boek_id) -> boeken.boek_id`, `FK (lid_id) -> leden.lid_id` |

```text
auteurs (1) ──< boeken (1) ──< uitleningen >── (1) leden
```

### B. `db-foundations` (HR / Bedrijfsdatabank)

| Tabel | Belangrijkste kolommen & datatypes | Keys & Relaties |
| :--- | :--- | :--- |
| `regions` | `region_id` (`INT`), `region_name` (`VARCHAR`) | `PK (region_id)` |
| `countries` | `country_id` (`CHAR(2)`), `country_name` (`VARCHAR`), `region_id` (`INT`) | `PK (country_id)`, `FK (region_id) -> regions.region_id` |
| `locations` | `location_id` (`INT`), `street_address` (`VARCHAR`), `postal_code` (`VARCHAR`), `city` (`VARCHAR`), `country_id` (`CHAR(2)`) | `PK (location_id)`, `FK (country_id) -> countries.country_id` |
| `departments` | `department_id` (`INT`), `department_name` (`VARCHAR`), `manager_id` (`INT NULL`), `location_id` (`INT`) | `PK (department_id)`, `FK (location_id) -> locations.location_id` |
| `jobs` | `job_id` (`VARCHAR`), `job_title` (`VARCHAR`), `min_salary` (`DECIMAL(10,2)`), `max_salary` (`DECIMAL(10,2)`) | `PK (job_id)` |
| `employees` | `employee_id` (`INT`), `first_name` (`VARCHAR`), `last_name` (`VARCHAR`), `email` (`VARCHAR`), `hire_date` (`DATE`), `job_id` (`VARCHAR`), `salary` (`DECIMAL(10,2)`), `manager_id` (`INT NULL`), `department_id` (`INT NULL`) | `PK (employee_id)`, `FK (job_id) -> jobs.job_id`, `FK (manager_id) -> employees.employee_id`, `FK (department_id) -> departments.department_id` |

```text
regions (1) ──< countries (1) ──< locations (1) ──< departments (1) ──< employees >── (1) jobs
                                                                           │  ▲
                                                                           └──┘ (self-join: manager_id)
```

### C. `store` (Webshop / Bestellingendatabank)

| Tabel | Belangrijkste kolommen & datatypes | Keys & Relaties |
| :--- | :--- | :--- |
| `customers` | `customer_id` (`INT`), `first_name` (`VARCHAR`), `last_name` (`VARCHAR`), `birth_date` (`DATE`), `city` (`VARCHAR`), `points` (`INT`) | `PK (customer_id)` |
| `order_statuses` | `order_status_id` (`TINYINT`), `name` (`VARCHAR`) | `PK (order_status_id)` |
| `shippers` | `shipper_id` (`SMALLINT`), `name` (`VARCHAR`) | `PK (shipper_id)` |
| `orders` | `order_id` (`INT`), `customer_id` (`INT`), `order_date` (`DATE`), `status` (`TINYINT`), `shipper_id` (`SMALLINT NULL`) | `PK (order_id)`, `FK (customer_id) -> customers.customer_id`, `FK (status) -> order_statuses.order_status_id`, `FK (shipper_id) -> shippers.shipper_id` |
| `products` | `product_id` (`INT`), `name` (`VARCHAR`), `quantity_in_stock` (`INT`), `unit_price` (`DECIMAL(10,2)`) | `PK (product_id)` |
| `order_items` | `order_id` (`INT`), `product_id` (`INT`), `quantity` (`INT`), `unit_price` (`DECIMAL(10,2)`) | `PK (order_id, product_id)`, `FK (order_id) -> orders.order_id`, `FK (product_id) -> products.product_id` |

```text
customers (1) ──< orders (1) ──< order_items >── (1) products
                   │   │
                   │   └──> (1) order_statuses
                   └──────> (0..1) shippers
```
