---
title: "Datamodellering: ERD vs. UML vs. EF Core"
description: "Hoe hetzelfde domeinmodel vertaald wordt tussen een ERD (DB), een UML-klassendiagram (SO1/SO2) en EF Core Entities & DTO's (PRG2/WEB3)."
---

# Datamodellering: ERD vs. UML Class Diagram vs. EF Core

Studenten vragen zich vaak af: *"Waarom tekenen we in `DB` een ERD met tussentabellen en foreign keys, maar in `SO1`/`SO2` een UML-klassendiagram zonder foreign keys — en hoe zet ik dat daarna om in C# met Entity Framework Core?"*

Het antwoord is eenvoudig: **elk model bekijkt hetzelfde domein vanuit een andere laag**. Op deze pagina volgen we één concreet domeinmodel — een **`Student`** die zich inschrijft voor meerdere **`Opleidingsonderdelen`** (`M:N`-relatie) en tot één **`Traject`** behoort (`1:N`-relatie) — door alle drie de lagen heen.

---

## Overzicht: Eenzelfde concept in 3 werelden

| Concept | ERD (`DB` / `DW1`) | UML Class Diagram (`SO1` / `SO2`) | EF Core & DTO's (`PRG2` / `WEB3`) |
| :--- | :--- | :--- | :--- |
| **Hoofdbouwblok** | [Entiteit](/content/begrippen/so1/entiteit) / Tabel | [Klasse](/content/begrippen/prgb/klasse) | Domain Entity (`class`) |
| **Gegevensveld** | [Attribuut](/content/begrippen/so1/attribuut) / Kolom | Property / Attribuut met [Visibiliteit](/content/begrippen/so1/visibiliteit) (`+`, `-`, `#`) | C# [Property](/content/begrippen/prgb/property) (gemapt via Fluent API) |
| **Unieke identificatie** | Expliciete [`PK`](/content/begrippen/db/primary-key) (bijv. `id`) | [Identiteit](/content/begrippen/so1/identiteit) (`Id` vaak impliciet of als property) | `public int Id { get; private set; }` |
| **Koppeling tussen objecten** | Expliciete [`FK`](/content/begrippen/db/foreign-key) (bijv. `traject_id`) | [Associatie](/content/begrippen/so1/associatie) + [Navigeerbaarheid](/content/begrippen/so1/navigeerbaarheid) (**geen** losse FK-attributen!) | Navigation Property (`Traject`, `IReadOnlyCollection<Inschrijving>`) + eventueel FK-property |
| **Aantal gekoppelde items** | Kardinaliteit ([Crow's Foot](/content/begrippen/so1/crows-foot-notatie): `1:N`, `M:N`) | [Multipliciteit](/content/begrippen/so1/multipliciteit) (`1`, `0..*`, `1..*`) | Enkelvoudige property vs. `IReadOnlyCollection<T>` |
| **Veel-op-veel (`M:N`)** | **Verplicht** opgelost met [Tussentabel](/content/begrippen/so1/tussentabel) ([3NF](/content/begrippen/so1/derde-normaalvorm)) | Rechtstreekse `0..*` — `0..*` associatie (of associatieklasse als de koppeling eigen data heeft, zoals `Score`) | Join Entity (`Inschrijving`) wanneer de relatie eigen attributen heeft, anders EF Core skip-navigation |
| **Gedrag / Businessregels** | Constraints (`NOT NULL`, [`UNIQUE`](/content/begrippen/db/unique-constraint), [`CHECK`](/content/begrippen/db/check-constraint)) | Methodes & [Domeinregels](/content/begrippen/so1/domeinregel) in het onderste vak | Constructoren, domeinmethodes (`SchrijfIn(...)`) & `DomainException` |

---

## 1. Relationele laag: ERD (`DB` / `DW1`)

In een [ERD](/content/begrippen/so1/erd) staat **data-integriteit zonder redundantie** ([Derde Normaalvorm / 3NF](/content/begrippen/so1/derde-normaalvorm)) centraal:
- Elke entiteit heeft een duidelijke **Primary Key (`PK`)**.
- Een [één-op-veel-relatie (`1:N`)](/content/begrippen/so1/one-to-many-relatie) krijgt een **Foreign Key (`FK`)** aan de *veel*-kant (`studenten.traject_id` verwijst naar `trajecten.id`).
- Een [veel-op-veel-relatie (`M:N`)](/content/begrippen/so1/many-to-many-relatie) mag in een fysiek ERD **nooit rechtstreeks** bestaan (zie [rechtstreekse M:N-relatie fout](/content/errors/so1/so1-erd-rechtstreekse-mm-relatie)): je lost ze altijd op met een **tussentabel** (`inschrijvingen`).

```text
+------------------+           +--------------------+           +---------------------+           +-------------------------+
|    trajecten     |           |     studenten      |           |   inschrijvingen    |           |  opleidingsonderdelen   |
+------------------+           +--------------------+           +---------------------+           +-------------------------+
| PK id            | 1      0..* | PK id            | 1      0..* | PK,FK student_id  | *       1 | PK id                   |
| UQ naam          |-----------< |    voornaam      |-----------< | PK,FK vak_id      >-----------| UQ code                 |
|    studie_punten |           |    familienaam     |           |    academiejaar     |           |    naam                 |
+------------------+           | UQ email           |           |    score            |           |    studie_punten        |
                               | FK traject_id      |           +---------------------+           +-------------------------+
                               +--------------------+
```

### Vertaling naar PostgreSQL DDL (`init.sql`)
```sql
CREATE TABLE trajecten (
    id INT GENERATED ALWAYS AS IDENTITY,
    naam VARCHAR(100) NOT NULL,
    studie_punten INT NOT NULL,
    CONSTRAINT pk_trajecten PRIMARY KEY (id),
    CONSTRAINT uq_trajecten_naam UNIQUE (naam),
    CONSTRAINT chk_trajecten_studie_punten CHECK (studie_punten > 0)
);

CREATE TABLE studenten (
    id INT GENERATED ALWAYS AS IDENTITY,
    voornaam VARCHAR(80) NOT NULL,
    familienaam VARCHAR(80) NOT NULL,
    email VARCHAR(150) NOT NULL,
    traject_id INT NOT NULL,
    CONSTRAINT pk_studenten PRIMARY KEY (id),
    CONSTRAINT uq_studenten_email UNIQUE (email),
    CONSTRAINT fk_studenten_trajecten FOREIGN KEY (traject_id) REFERENCES trajecten (id)
);

CREATE TABLE opleidingsonderdelen (
    id INT GENERATED ALWAYS AS IDENTITY,
    code VARCHAR(10) NOT NULL,
    naam VARCHAR(120) NOT NULL,
    studie_punten INT NOT NULL,
    CONSTRAINT pk_opleidingsonderdelen PRIMARY KEY (id),
    CONSTRAINT uq_opleidingsonderdelen_code UNIQUE (code),
    CONSTRAINT chk_opleidingsonderdelen_sp CHECK (studie_punten BETWEEN 1 AND 30)
);

CREATE TABLE inschrijvingen (
    student_id INT NOT NULL,
    vak_id INT NOT NULL,
    academiejaar VARCHAR(9) NOT NULL,
    score INT NULL,
    CONSTRAINT pk_inschrijvingen PRIMARY KEY (student_id, vak_id, academiejaar),
    CONSTRAINT fk_inschrijvingen_studenten FOREIGN KEY (student_id) REFERENCES studenten (id),
    CONSTRAINT fk_inschrijvingen_vakken FOREIGN KEY (vak_id) REFERENCES opleidingsonderdelen (id),
    CONSTRAINT chk_inschrijvingen_score CHECK (score IS NULL OR score BETWEEN 0 AND 20)
);

CREATE INDEX idx_studenten_traject_id ON studenten (traject_id);
CREATE INDEX idx_inschrijvingen_vak_id ON inschrijvingen (vak_id);
```

> [!WARNING]
> Zie ook veelgemaakte ERD-fouten: [dubbele foreign key](/content/errors/so1/so1-erd-dubbele-foreign-key) en [verwijderen van een parent-rij met gekoppelde child-rijen (`ERROR 1451`)](/content/errors/db/db-error-1451-cannot-delete-parent-row).

---

## 2. Objectgeoriënteerde laag: UML Class Diagram (`SO1` / `SO2`)

In een [UML-klassendiagram](/content/begrippen/so1/klassendiagram) denk je in **objecten, verantwoordelijkheden en gedrag**, niet in databankkolommen:
- **Geen Foreign Keys als attributen:** Je schrijft geen `- trajectId: int` in `Student` als er al een associatie naar `Traject` getekend is — de lijn zelf stelt de referentie voor.
- **Expliciete multipliciteit aan beide uiteinden:** Vermeld altijd onder- én bovengrens (`1`, `0..*`, `1..*`) — zie [ontbrekende minimum-multipliciteit](/content/errors/so1/so1-uml-ontbrekende-minimum-multipliciteit).
- **Associatie vs. Aggregatie vs. Compositie:**
  - **[Associatie](/content/begrippen/so1/associatie)** (`──`): gewone verwijzing (`Student` volgt een `Traject`; beide kunnen los bestaan).
  - **[Aggregatie](/content/begrippen/so1/aggregatie)** (`◇──`): losse geheel-deelrelatie (het deel overleeft het geheel).
  - **[Compositie](/content/begrippen/so1/compositie)** (`◆──`): strikte levenscyclus-afhankelijkheid (`Student ◆── Inschrijving`: zonder student heeft een inschrijving geen bestaansrecht).

```text
+---------------------------+        1   +-----------------------------------+
|         Traject           | <--------- |             Student               |
+---------------------------+            +-----------------------------------+
| - _id: int                |            | - _id: int                        |
| - _naam: string           |            | - _voornaam: string               |
| - _studiePunten: int      |            | - _familienaam: string            |
+---------------------------+            | - _email: string                  |
| + Naam: string            |            | - _inschrijvingen: List<...>      |
+---------------------------+            +-----------------------------------+
                                         | + SchrijfIn(vak, jaar): void      |
                                         | + BerekenTotaalStudiePunten(): int|
                                         +-----------------------------------+
                                                       ◆ 1
                                                       |
                                                       | 0..*
                                         +-----------------------------------+     1   +-----------------------+
                                         |           Inschrijving            | ------> |  Opleidingsonderdeel  |
                                         +-----------------------------------+         +-----------------------+
                                         | - _academiejaar: string           |         | - _id: int            |
                                         | - _score: int?                    |         | - _code: string       |
                                         +-----------------------------------+         | - _naam: string       |
                                         | + KenScoreToe(score: int): void   |         | - _studiePunten: int  |
                                         +-----------------------------------+         +-----------------------+
```

---

## 3. Code- & Persistentielaag: EF Core & DTO's (`PRG2` / `WEB3`)

In een schone meerlagenarchitectuur houden we het **Domain** vrij van database-attributen en configureren we de SQL-mapping in de **Persistence**-laag via **Fluent API (`IEntityTypeConfiguration<T>`)**.

### A. Rijk C# Domain Model (`Project.Domain`)
```csharp
public sealed class Student
{
    private readonly List<Inschrijving> _inschrijvingen = new();

    public int Id { get; private set; }
    public string Voornaam { get; private set; }
    public string Familienaam { get; private set; }
    public string Email { get; private set; }

    public int TrajectId { get; private set; }
    public Traject Traject { get; private set; } = null!;

    public IReadOnlyCollection<Inschrijving> Inschrijvingen => _inschrijvingen.AsReadOnly();

    private Student()
    {
        // Parameterloze constructor voor EF Core materialisatie
        Voornaam = string.Empty;
        Familienaam = string.Empty;
        Email = string.Empty;
    }

    public Student(string voornaam, string familienaam, string email, Traject traject)
    {
        if (string.IsNullOrWhiteSpace(voornaam))
        {
            throw new DomainException("Voornaam is verplicht.");
        }

        if (string.IsNullOrWhiteSpace(email) || !email.Contains('@'))
        {
            throw new DomainException("Geldig e-mailadres is verplicht.");
        }

        Voornaam = voornaam.Trim();
        Familienaam = familienaam.Trim();
        Email = email.Trim().ToLowerInvariant();
        Traject = traject ?? throw new DomainException("Traject is verplicht.");
        TrajectId = traject.Id;
    }

    public void SchrijfIn(Opleidingsonderdeel vak, string academiejaar)
    {
        bool bestaatAl = _inschrijvingen.Any(i =>
            i.VakId == vak.Id && i.Academiejaar == academiejaar);

        if (bestaatAl)
        {
            throw new DomainException($"Student is al ingeschreven voor {vak.Code} in {academiejaar}.");
        }

        _inschrijvingen.Add(new Inschrijving(this, vak, academiejaar));
    }
}
```

### B. EF Core Fluent API (`Project.Persistence`)
In de persistentielaag vertaalt [`DbContext`](/content/begrippen/prg2/dbcontext) (via [Npgsql](/content/begrippen/prg2/npgsql) naar [PostgreSQL](/content/begrippen/prg2/postgresql)) je C#-klassen naar de exacte `snake_case`-tabellen en genereert [EF Core Migrations](/content/begrippen/prg2/ef-core-migrations) het schema.

```csharp
public sealed class StudentConfiguration : IEntityTypeConfiguration<Student>
{
    public void Configure(EntityTypeBuilder<Student> builder)
    {
        builder.ToTable("studenten");
        builder.HasKey(s => s.Id).HasName("pk_studenten");

        builder.Property(s => s.Id).HasColumnName("id");
        builder.Property(s => s.Voornaam).HasColumnName("voornaam").HasMaxLength(80).IsRequired();
        builder.Property(s => s.Familienaam).HasColumnName("familienaam").HasMaxLength(80).IsRequired();
        builder.Property(s => s.Email).HasColumnName("email").HasMaxLength(150).IsRequired();
        builder.Property(s => s.TrajectId).HasColumnName("traject_id").IsRequired();

        builder.HasIndex(s => s.Email).IsUnique().HasDatabaseName("uq_studenten_email");

        builder.HasOne(s => s.Traject)
            .WithMany()
            .HasForeignKey(s => s.TrajectId)
            .HasConstraintName("fk_studenten_trajecten");

        builder.Navigation(s => s.Inschrijvingen)
            .UsePropertyAccessMode(PropertyAccessMode.Field);
    }
}
```

> [!TIP]
> **Fluent API vs. Data Annotations:** Data Annotations (`[Required]`, `[Column("voornaam")]`) mengen database-details in je domeinklassen. Met Fluent API (`IEntityTypeConfiguration<T>`) blijft `Domain` 100% schoon en herbruikbaar, en kan je ook geavanceerde zaken zoals samengestelde keys en backing fields (`_inschrijvingen`) configureren. Let bij het gebruik van `DbContext` altijd op [`AddScoped`](/content/begrippen/prg2/add-scoped) in [Dependency Injection](/content/begrippen/prg1/dependency-injection) en vermijd [gelijktijdige queries op dezelfde `DbContext`](/content/errors/prg2/prg2-efcore-concurrent-dbcontext-usage).

---

## 4. Waarom aparte DTO's richting de TypeScript-frontend?

Een veelgemaakte fout is het rechtstreeks teruggeven van EF Core Entities vanuit een API Controller. Gebruik altijd aparte **[DTO's (Data Transfer Objects)](/content/begrippen/prg2/dto-data-transfer-object)** (zie ook [DTO in Cloud/API](/content/begrippen/cloud/dto)):

1. **Voorkomen van circulaire referenties:** `Student` verwijst naar `Inschrijving`, die weer terugverwijst naar `Student` — de JSON-serializer crasht dan met een oneindige lus.
2. **Beveiliging (Over-posting & datalek):** Interne velden zoals wachtwoordhashes, audit-velden of interne domeinregels lekken nooit per ongeluk naar de browser en kunnen niet via een `POST`-body overschreven worden.
3. **Ontkoppeling van API-contract en database:** Je kan tabellen of domeinklassen herstructureren zonder de TypeScript-frontend te breken.
4. **Performantie:** Met `.AsNoTracking().Select(s => new StudentResponseDto(...))` haalt SQL enkel de kolommen op die het scherm werkelijk nodig heeft.

### C# DTO's (`record`) en het bijbehorende TypeScript-contract

**C# (`Project.Shared`):**
```csharp
public record CreateStudentRequestDto(
    string Voornaam,
    string Familienaam,
    string Email,
    int TrajectId
);

public record StudentResponseDto(
    int Id,
    string VolledigeNaam,
    string Email,
    string TrajectNaam
);
```

**TypeScript (`src/types/student.ts`):**
```ts
export interface CreateStudentRequestDto {
  voornaam: string;
  familienaam: string;
  email: string;
  trajectId: number;
}

export interface StudentResponseDto {
  id: number;
  volledigeNaam: string;
  email: string;
  trajectNaam: string;
}
```
