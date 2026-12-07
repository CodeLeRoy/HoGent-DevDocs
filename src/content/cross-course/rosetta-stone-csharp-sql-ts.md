---
title: "Rosetta Stone: C# vs. SQL vs. TypeScript"
description: "Vergelijkingstabellen en zij-aan-zij codevoorbeelden voor collecties, datatypes, nullability, filteren/sorteren/projecteren en asynchroon werken."
---

# Rosetta Stone: C# vs. SQL vs. TypeScript

Wanneer je schakelt tussen `PRGB`/`PRG1`/`PRG2` (C#), `DB` (SQL) en `WEB2`/`WEB3` (TypeScript), kom je telkens dezelfde kernconcepten tegen onder een andere naam of syntax. Deze Rosetta Stone vertaalt de vier belangrijkste bouwblokken rechtstreeks tussen de drie talen.

---

## 1. Collecties & Datastructuren

Een verzameling objecten in het geheugen (C# of TypeScript) en een resultaatset van rijen uit een databank (SQL) vertegenwoordigen conceptueel hetzelfde: een reeks gestructureerde records.

| Concept | C# (`.NET`) | SQL (`PostgreSQL` / `MySQL`) | TypeScript (`WEB2` / `WEB3`) |
| :--- | :--- | :--- | :--- |
| **Dynamische lijst** | [`List<T>`](/content/begrippen/prgb/list) | Resultaatset van [`SELECT`](/content/begrippen/db/select) of databanktabel | `T[]` of `Array<T>` (met [Generics](/content/begrippen/web3/generics)) |
| **Read-only / doorloopbare reeks** | `IEnumerable<T>` / `IReadOnlyList<T>` | `VIEW` of read-only query-resultaat | `readonly T[]` / `ReadonlyArray<T>` |
| **Vaste grootte / geïndexeerd** | [`T[]` (Array)](/content/begrippen/prgb/array) | *n.v.t.* (tabellen zijn sets van rijen zonder gegarandeerde volgorde) | Tuple (`[string, number]`) of `T[]` |
| **Unieke waarden (geen duplicaten)** | [`HashSet<T>`](/content/begrippen/prgb/hashset) | [`DISTINCT`](/content/begrippen/db/distinct) / [`UNIQUE`](/content/begrippen/db/unique-constraint) | `Set<T>` |
| **Sleutel-waarde opzoeking** | [`Dictionary<TKey, TValue>`](/content/begrippen/prgb/dictionary) | Tabel met [`PRIMARY KEY`](/content/begrippen/db/primary-key) + index | `Map<K, V>` of `Record<K, V>` |
| **Item toevoegen (veilig/immutabel)** | `list.Add(item)` (of nieuwe collectie via LINQ) | [`INSERT INTO`](/content/begrippen/db/insert-into) | `[...items, newItem]` — zie [Immutability](/content/begrippen/web3/immutability) |

### Zij-aan-zij voorbeeld: Collectie van studenten

**C# (`List<T>` en `IEnumerable<T>`):**
```csharp
public record StudentDto(int Id, string Naam, int StudiePunten);

List<StudentDto> studenten = new()
{
    new StudentDto(1, "Amina", 60),
    new StudentDto(2, "Bram", 45)
};

// Exposeer intern als IReadOnlyList<T> of verwerk als IEnumerable<T>
IEnumerable<StudentDto> reeks = studenten;
```

**SQL (Tabel & `SELECT`-resultaat):**
```sql
CREATE TABLE studenten (
    id INT GENERATED ALWAYS AS IDENTITY,
    naam VARCHAR(100) NOT NULL,
    studie_punten INT NOT NULL,
    CONSTRAINT pk_studenten PRIMARY KEY (id)
);

SELECT id, naam, studie_punten
FROM studenten;
```

**TypeScript (`Array<T>` / `T[]`):**
```ts
interface StudentDto {
  id: number;
  naam: string;
  studiePunten: number;
}

const studenten: StudentDto[] = [
  { id: 1, naam: 'Amina', studiePunten: 60 },
  { id: 2, naam: 'Bram', studiePunten: 45 }
];

// Immutabel een item toevoegen (verplicht bij React state)
const bijgewerkteStudenten: readonly StudentDto[] = [
  ...studenten,
  { id: 3, naam: 'Chloé', studiePunten: 60 }
];
```

> [!TIP]
> Een SQL-tabel heeft **geen gegarandeerde volgorde** zolang je geen [`ORDER BY`](/content/begrippen/db/order-by) toevoegt, terwijl `List<T>` en `T[]` wel geïndexeerde volgorde bewaren.

---

## 2. Datatypes & Nullability

Fouten rond ontbrekende waarden (`null` / `NULL` / `undefined`) en nauwkeurigheid van kommagetallen behoren tot de grootste examenvalkuilen. Zie ook [Datatypes (DB)](/content/begrippen/db/datatypes) en [`null` (C#)](/content/begrippen/prgb/null).

| Concept | C# (`.NET`) | SQL (`PostgreSQL` / `MySQL`) | TypeScript |
| :--- | :--- | :--- | :--- |
| **Geheel getal** | `int` / `long` | `INT` / `BIGINT` | `number` |
| **Geldbedrag (exact)** | `decimal` (`19.95m`) | `NUMERIC(10,2)` / `DECIMAL(10,2)` | `number` (of string/centen bij strikte precisie) |
| **Wetenschappelijk kommagetal** | `double` | `DOUBLE PRECISION` | `number` |
| **Tekst** | `string` | `VARCHAR(n)` / `TEXT` | `string` |
| **Waarheidsgetal** | `bool` | `BOOLEAN` | `boolean` |
| **Unieke identifier** | `Guid` | `UUID` (`CHAR(36)` in MySQL) | `string` (UUID-formaat) |
| **Datum & tijd** | `DateTime` / `DateTimeOffset` | `TIMESTAMP` / `TIMESTAMPTZ` | [`Date`](/content/begrippen/web2/date-object) of ISO-8601 `string` in JSON |
| **Verplichte waarde** | `string` (non-nullable reference type) | [`NOT NULL`](/content/begrippen/db/not-null-constraint) | `string` |
| **Optionele / lege waarde** | `string?`, `int?` | `NULL` toegestaan (geen `NOT NULL`) | `string \| null` of optionele property `email?: string` |
| **Null-check** | `if (student is null)` / `??` / `?.` | `IS NULL` / `IS NOT NULL` / `COALESCE(...)` | `if (student === null)` / `??` / `?.` ([Type Narrowing](/content/begrippen/web3/type-narrowing)) |

### Veelgemaakte valkuilen rond Nullability & Datums
- **C#:** Een [reference type](/content/begrippen/prgb/reference-type) aanspreken dat `null` is veroorzaakt een [`NullReferenceException`](/content/errors/prgb/prgb-null-reference). Gebruik null-forgiving `!` enkel als je 100% zeker bent; geef voorkeur aan expliciete null-checks.
- **SQL:** Vergelijk **nooit** met `= NULL`, maar altijd met `IS NULL` (zie [NULL-vergelijkingsvalkuil](/content/errors/db/db-valkuil-null-equality)).
- **TypeScript / JSON:** Na `JSON.parse()` is een datum uit een API een **ISO-string**, geen `Date`-object! Aanroepen van `.toLocaleDateString()` zonder eerst `new Date(isoString)` te doen geeft een [`TypeError`](/content/errors/web2/web2-json-date-serialization-typeerror).

---

## 3. Filteren, Sorteren & Projecteren

Of je nu data bevraagt met [LINQ](/content/begrippen/prg1/linq) in C#, SQL in een RDBMS of Array-methods in TypeScript: de functionele pijplijn (**filteren → sorteren → omvormen → eerste/beperkt resultaat**) is nagenoeg identiek.

| Bewerking | C# (LINQ) | SQL | TypeScript (Array-methods) |
| :--- | :--- | :--- | :--- |
| **Filteren** | [`.Where(s => ...)`](/content/begrippen/prg1/where-linq) | [`WHERE ...`](/content/begrippen/db/where) | `.filter((s) => { return ...; })` |
| **Sorteren (oplopend)** | `.OrderBy(s => s.Naam)` | [`ORDER BY naam ASC`](/content/begrippen/db/order-by) | `[...arr].sort((a, b) => { return a.naam.localeCompare(b.naam, 'nl'); })` |
| **Sorteren (aflopend)** | `.OrderByDescending(s => s.StudiePunten)` | `ORDER BY studie_punten DESC` | `[...arr].sort((a, b) => { return b.studiePunten - a.studiePunten; })` |
| **Projecteren (omvormen)** | `.Select(s => s.Naam)` | [`SELECT naam`](/content/begrippen/db/select) | `.map((s) => { return s.naam; })` |
| **Eerste match (of null/undefined)** | `.FirstOrDefault(s => s.Id == id)` | `WHERE id = 1` [`LIMIT 1`](/content/begrippen/db/limit) | `.find((s) => { return s.id === id; })` |
| **Minstens één voldoet** | `.Any(s => ...)` | `EXISTS (SELECT 1 ...)` | `.some((s) => { return ...; })` |
| **Allemaal voldoen** | `.All(s => ...)` | `NOT EXISTS (SELECT 1 ... WHERE NOT ...)` | `.every((s) => { return ...; })` |
| **Groeperen & tellen** | `.GroupBy(s => s.Klas)` / `.Count()` | [`GROUP BY klas`](/content/begrippen/db/group-by) / `COUNT(*)` | `reduce(...)` of `Map` |

### Zij-aan-zij voorbeeld: Actieve studenten met min. 45 studiepunten, gesorteerd op naam, enkel de naam teruggeven

**C# (LINQ):**
```csharp
List<string> namen = studenten
    .Where(s => s.StudiePunten >= 45)
    .OrderBy(s => s.Naam)
    .Select(s => s.Naam)
    .ToList();

StudentDto? topStudent = studenten
    .OrderByDescending(s => s.StudiePunten)
    .FirstOrDefault();
```

**SQL:**
```sql
SELECT naam
FROM studenten
WHERE studie_punten >= 45
ORDER BY naam ASC;

SELECT id, naam, studie_punten
FROM studenten
ORDER BY studie_punten DESC
LIMIT 1;
```

**TypeScript:**
```ts
const namen: string[] = studenten
  .filter((student) => {
    return student.studiePunten >= 45;
  })
  .sort((a, b) => {
    return a.naam.localeCompare(b.naam, 'nl');
  })
  .map((student) => {
    return student.naam;
  });

const topStudent: StudentDto | undefined = [...studenten]
  .sort((a, b) => {
    return b.studiePunten - a.studiePunten;
  })
  .find(() => {
    return true;
  });
```

> [!WARNING]
> **Opgelet met `.sort()` in JavaScript/TypeScript!**
> 1. [`Array.prototype.sort()`](/content/begrippen/web2/sort-methode) muteert de oorspronkelijke array *in-place* — maak daarom altijd eerst een kopie met `[...array]` (zeker bij React state).
> 2. Zonder comparator sorteert `.sort()` **alfabetisch als strings** (`[10, 2]` wordt `[10, 2]` in plaats van `[2, 10]`). Zie [numerieke arrays sorteren zonder comparator](/content/errors/web2/web2-array-sort-alphabetical-bias) en gebruik [`localeCompare`](/content/begrippen/web2/localecompare) voor tekst.

---

## 4. Asynchroon werken: C# `Task<T>` vs. TypeScript `Promise<T>`

Zowel .NET als JavaScript/TypeScript gebruiken `async`/`await` om I/O-operaties (databasequeries, HTTP-calls) uit te voeren zonder de thread of de UI te blokkeren. Zie ook [async/await (C#)](/content/begrippen/prg2/async-await), [`Task`](/content/begrippen/prg2/task) en de [Event Loop (JS/TS)](/content/begrippen/web3/event-loop).

| Concept | C# (`.NET`) | TypeScript |
| :--- | :--- | :--- |
| **Belangrijkste return-type (met resultaat)** | `Task<T>` (bijv. `Task<StudentDto?>`) | `Promise<T>` (bijv. `Promise<StudentDto \| null>`) |
| **Return-type zonder resultaat** | `Task` (vermijd `async void`!) | `Promise<void>` |
| **Naamgevingsconventie** | Eindigt op `Async` (`GetStudentAsync`) | Geen verplicht suffix (`getStudent` of `fetchStudent`) |
| **Parallel uitvoeren en wachten op alles** | [`Task.WhenAll(t1, t2)`](/content/begrippen/prg2/task-when-all) | `Promise.all([p1, p2])` |
| **Annulering (cancellation)** | `CancellationToken ct` | `AbortController` / `AbortSignal` |
| **Foutafhandeling** | `try { await ...; } catch (HttpRequestException ex)` | `try { await ...; } catch (error: unknown)` |

### Zij-aan-zij voorbeeld: Een student ophalen met foutafhandeling

**C# (`async Task<T>` + `CancellationToken`):**
```csharp
public async Task<StudentDto?> GetStudentByIdAsync(int id, CancellationToken ct)
{
    try
    {
        return await _httpClient.GetFromJsonAsync<StudentDto>(
            $"api/studenten/{id}",
            ct
        );
    }
    catch (HttpRequestException ex)
    {
        throw new InvalidOperationException($"Ophalen van student {id} mislukt.", ex);
    }
}
```

**TypeScript (`async` + `Promise<T>` + `AbortSignal`):**
```ts
const fetchStudentById = async (
  id: number,
  signal?: AbortSignal
): Promise<StudentDto | null> => {
  const response = await fetch(`/api/studenten/${id}`, { signal });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`HTTP-fout bij ophalen van student ${id}: ${response.status}`);
  }

  return (await response.json()) as StudentDto;
};
```

> [!CAUTION]
> **Blokkeer nooit een asynchrone call in C#!** Gebruik nooit `.Result` of `.Wait()` op een `Task<T>` — dit veroorzaakt thread starvation en mogelijke deadlocks (zie [blokkeren van threads door `.Result` of `.Wait()`](/content/errors/prg2/prg2-async-sync-blocking-deadlock)). Werk altijd *async all the way*.
