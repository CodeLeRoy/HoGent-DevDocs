# Architectuurdocumentatie (C4-Model)

Dit document beschrijft de softwarearchitectuur volgens het **C4-model** (Context, Containers, Components). Houd deze diagrammen bij elke wijziging in de codebase synchroon.

---

## Level 1: System Context Diagram
*Toont het systeem als een black-box in zijn omgeving met de verschillende gebruikersrollen (actoren) en externe systemen.*

```mermaid
C4Context
    title System Context Diagram
    Person(user, "Gebruiker", "Eindgebruiker die het systeem raadpleegt en beheert")
    System(app, "Webapplicatie", "Biedt toegang tot de kernfunctionaliteiten van het domein")
    System_Ext(idp, "Identity Provider (IdP)", "Verzorgt OAuth2 / OIDC authenticatie en geeft JWT tokens uit")
    System_Ext(extApi, "Externe Open Data / Service", "Levert externe referentiedata via REST/JSON")

    Rel(user, app, "Gebruikt via browser", "HTTPS")
    Rel(app, idp, "Valideert identiteit en tokens", "HTTPS / OIDC")
    Rel(app, extApi, "Haalt externe gegevens op", "HTTPS / JSON")
```

---

## Level 2: Container Diagram
*Zoomt in op de afzonderlijke uitvoerbare en deploybare eenheden (Frontend, Backend API, Database, Opslag).*

```mermaid
C4Container
    title Container Diagram
    Person(user, "Gebruiker", "Webbrowser")

    System_Boundary(c1, "Applicatie Grensoverzicht") {
        Container(client, "Frontend Web Client", "React + TypeScript (Vite) / Blazor", "Presenteert de gebruikersinterface en beheert client-state")
        Container(api, "Backend Web API", ".NET 10 / ASP.NET Core", "Stelt RESTful endpoints (DTOs) beschikbaar en voert domeinlogica uit")
        ContainerDb(db, "Relationele Database", "PostgreSQL 17", "Slaat gestructureerde domeindata genormaliseerd (3NF) op")
        ContainerDb(blob, "Object / Blob Storage", "Azure Blob Storage", "Slaat ongestructureerde mediabestanden en afbeeldingen op")
    }

    Rel(user, client, "Bezoekt en navigeert", "HTTPS")
    Rel(client, api, "Roept REST endpoints aan", "HTTPS / JSON (DTOs)")
    Rel(api, db, "Leest en schrijft entiteiten", "TCP / SQL (EF Core)")
    Rel(api, blob, "Uploadt bestanden en bewaart URI", "HTTPS / Azure SDK")
```

---

## Level 3: Component Diagram (Backend Web API)
*Toont de interne meerlagenstructuur binnen de Backend API en de richting van de afhankelijkheden.*

```mermaid
C4Component
    title Component Diagram - Backend Meerlagenarchitectuur
    Container_Boundary(apiBoundary, "Backend Solution") {
        Component(controllers, "Presentation Layer (Controllers)", "ASP.NET Core Controllers", "Valideert HTTP-requests, handelt autorisatie af en retourneert DTOs met correcte statuscodes")
        Component(services, "Application Layer (Services & Mappers)", "C# Services", "Orchestreert use-cases, vertaalt tussen Domain en Shared DTOs")
        Component(domain, "Domain Layer (Entities & Rules)", "Zuivere C# Klassen", "Bewaakt alle domein-invarianten, logica, DomainExceptions en IRepository interfaces")
        Component(persistence, "Persistence Layer (Repositories & DbContext)", "EF Core / Npgsql", "Implementeert de IRepository interfaces en Fluent API databaseconfiguraties")
    }

    Rel(controllers, services, "Roept asynchroon aan via IService", "DTOs")
    Rel(services, domain, "Manipuleert en valideert", "Domain Entities")
    Rel(services, persistence, "Spreekt aan via IRepository", "Interfaces")
    Rel(persistence, domain, "Implementeert IRepository uit", "Dependency Inversion")
```