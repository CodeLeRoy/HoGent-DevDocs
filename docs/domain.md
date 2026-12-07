# Domeinmodel (UML Klassendiagram)

Dit document toont de objectgeoriënteerde opbouw van de `<Project>.Domain`-laag. Alle klassen dwingen **encapsulatie** en **fail-fast validatie** af (ongeldige toestanden gooien onmiddellijk een `DomainException`).

---

## 1. UML Klassendiagram (Mermaid)

```mermaid
classDiagram
    class DomainException {
        <<Exception>>
    }

    class Categorie {
        -int _id
        -string _naam
        -List~Item~ _items
        +int Id
        +string Naam
        +IReadOnlyCollection~Item~ Items
        +WijzigNaam(string nieuweNaam) void
        +VoegItemToe(Item item) void
        +VerwijderItem(Item item) void
    }

    class Item {
        -int _id
        -string _naam
        -decimal _prijs
        -bool _isActief
        +int Id
        +string Naam
        +decimal Prijs
        +bool IsActief
        +WijzigPrijs(decimal nieuwePrijs) void
        +Deactiveer() void
    }

    class IItemRepository {
        <<interface>>
        +GetByIdAsync(int id, CancellationToken ct) Task~Item~
        +GetAllAsync(CancellationToken ct) Task~IReadOnlyList~Item~~
        +AddAsync(Item item, CancellationToken ct) Task
        +UpdateAsync(Item item, CancellationToken ct) Task
        +DeleteAsync(Item item, CancellationToken ct) Task
    }

    Categorie "1" *-- "0..*" Item : beheert >
    IItemRepository ..> Item : persisteert >
```

---

## 2. Domeinregels & Invarianten
1. **`Item`:**
   - `Naam` mag niet `null`, leeg of enkel witruimte zijn en telt maximaal 150 karakters.
   - `Prijs` is van het type `decimal` en moet altijd $\ge 0$ zijn; een negatieve waarde in de constructor of in `WijzigPrijs(...)` gooit een `DomainException`.
2. **`Categorie`:**
   - Stelt de interne lijst `_items` uitsluitend naar buiten bloot als een `IReadOnlyCollection<Item>`.
   - Laat duplicaten op basis van dezelfde itemnaam binnen dezelfde categorie niet toe in `VoegItemToe(...)`.