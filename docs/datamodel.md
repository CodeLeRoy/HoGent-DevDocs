# Relationeel Datamodel (ERD in 3NF)

Dit document bevat het logische en fysieke **Entity-Relationship Diagram (ERD)** van de database. Alle tabellen zijn genormaliseerd tot de **Derde Normaalvorm (3NF)** en komen exact overeen met het DDL-script in `database/init.sql`.

---

## 1. ERD Schema (Mermaid)

```mermaid
erDiagram
    CATEGORIE ||--o{ ITEM : "bevat (1:N)"

    CATEGORIE {
        int id PK "GENERATED ALWAYS AS IDENTITY"
        varchar naam UK "NOT NULL (max 100)"
        varchar beschrijving "NULL (max 500)"
    }

    ITEM {
        int id PK "GENERATED ALWAYS AS IDENTITY"
        int categorie_id FK "NOT NULL -> categorie(id)"
        varchar naam UK "NOT NULL (max 150)"
        numeric prijs "NOT NULL CHECK (prijs >= 0)"
        boolean is_actief "NOT NULL DEFAULT true"
        timestamptz aangemaakt_op "NOT NULL DEFAULT CURRENT_TIMESTAMP"
    }
```

---

## 2. Verantwoording Normalisatie (3NF) & Constraints
- **1NF (Eerste Normaalvorm):** Alle kolommen bevatten uitsluitend atomaire waarden; er zijn geen herhalende groepen of kommagescheiden lijsten.
- **2NF (Tweede Normaalvorm):** Elke niet-sleutelkolom is volledig functioneel afhankelijk van de volledige primaire sleutel.
- **3NF (Derde Normaalvorm):** Er zijn geen transitieve afhankelijkheden tussen niet-sleutelkolommen (afgeleide totalen worden berekend in het domein en niet dubbel opgeslagen).
- **Integriteitsregels:** Bedragen worden opgeslagen als `NUMERIC(10, 2)` met een `CHECK (prijs >= 0)` constraint; alle Foreign Keys zijn voorzien van een expliciete index (`idx_...`).