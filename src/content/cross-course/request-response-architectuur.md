---
title: "Request-Response Architectuur"
description: "End-to-end overzicht van een volledig HTTP-verzoek: React/TypeScript frontend naar .NET Web API, EF Core, PostgreSQL en Docker/Cloud."
---

# End-to-End Flow: Frontend → API → Database

In een moderne webapplicatie werken `WEB2`/`WEB3` (React + TypeScript), `PRG2` (.NET Web API + EF Core), `DB`/`DW2` (PostgreSQL + Docker) en `CLOUD` (hosting, security & configuratie) naadloos samen. Hieronder volg je stap voor stap één volledig verzoek — **het registreren van een nieuwe student via een webformulier** — van de klik op *Opslaan* tot de vernieuwde UI.

```text
+-----------------------------------+
| 1. React + TypeScript (Browser)   |  React Hook Form + Zod validatie
|    POST /api/studenten (JSON)     |  fetch / Axios + Authorization: Bearer <JWT>
+-----------------+-----------------+
                  |  HTTPS / JSON (camelCase)
                  v
+-----------------------------------+
| 2. Docker / Cloud Ingress         |  Container (Kestrel) + Environment Variables
|    CORS -> AuthN -> AuthZ         |  Middleware-pijplijn
+-----------------+-----------------+
                  |
                  v
+-----------------------------------+
| 3. .NET Web API Controller (PRG2) |  [ApiController] + [FromBody] Model Binding
|    CreateStudentRequestDto        |  Validatie -> Service -> Domain Entity
+-----------------+-----------------+
                  |  Repository / DbContext (EF Core)
                  v
+-----------------------------------+
| 4. PostgreSQL Database (DB / DW2) |  TCP/SQL via Npgsql (geparametriseerde INSERT)
|    ACID-transactie + Constraints  |  PK / UNIQUE / FK controle
+-----------------+-----------------+
                  |  Terug via DTO -> JSON (201 Created + Location header)
                  v
+-----------------------------------+
| 5. Frontend State & UI Update     |  React state / TanStack Query invalidation
+-----------------------------------+
```

---

## Stap 1 — Formulierinvoer & Client-side Validatie (`WEB2` / `WEB3`)

Wanneer de gebruiker het formulier verzendt:
1. Het formulier blokkeert de standaard paginaherlading met [`event.preventDefault()`](/content/begrippen/web2/preventdefault) (of automatisch via [React Hook Form](/content/begrippen/web3/react-hook-form)).
2. Een [Zod](/content/begrippen/web3/zod)-schema controleert direct in de browser of verplichte velden en e-mailformaat kloppen. Zo bespaar je onnodige netwerkcalls.
3. De frontend zet de UI in een laadstatus (`isSubmitting = true`) en verstuurt een [HTTP](/content/begrippen/web2/http) `POST`-request met een [JSON](/content/begrippen/web2/json)-body via `fetch` of [Axios](/content/begrippen/web3/axios).

```ts
const createStudent = async (
  payload: CreateStudentRequestDto,
  accessToken: string
): Promise<StudentResponseDto> => {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/studenten`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const problem = await response.json().catch(() => {
      return null;
    });
    throw new Error(problem?.title ?? `Aanvraag mislukt (${response.status})`);
  }

  return (await response.json()) as StudentResponseDto;
};
```

> [!TIP]
> **CORS-valkuil:** Draait je React-app lokaal op `http://localhost:5173` en je .NET API op `https://localhost:7001`, dan blokkeert de browser het verzoek tenzij de API expliciet CORS toestaat (zie [CORS-blokkade oplossen](/content/errors/cloud/cloud-cors-policy-blocked)).

---

## Stap 2 — Container, Netwerk & Middleware-pijplijn (`DW2` / `CLOUD`)

Het verzoek komt binnen op de [Docker-container](/content/begrippen/dw2/container-docker) (gebouwd vanuit een [`Dockerfile`](/content/begrippen/dw2/dockerfile) en gedeployed op bijv. [Azure App Service](/content/begrippen/cloud/app-service)), waar de [Kestrel](/content/begrippen/prg2/kestrel)-webserver luistert.

Configuratie zoals de database-connectionstring staat **nooit** in Git, maar wordt geïnjecteerd via [Environment Variables](/content/begrippen/cloud/environment-variables) en [Secret Management](/content/begrippen/cloud/secret-management).

Vervolgens doorloopt het request de ASP.NET Core [middleware](/content/begrippen/web3/middleware)-pijplijn in strikte volgorde:
1. **Exception Handling Middleware:** vangt onverwachte uitzonderingen op en vertaalt ze naar gestandaardiseerde JSON-fouten (`ProblemDetails`) zonder ruwe stacktraces te lekken.
2. **HTTPS Redirection & CORS:** valideert het protocol en de herkomst (`Origin`).
3. **[Authenticatie](/content/begrippen/cloud/authenticatie) (`UseAuthentication`):** controleert het [JWT](/content/begrippen/web3/jwt)-token → ongeldig of ontbrekend geeft **`401 Unauthorized`** (zie [HTTP 401 oplossen](/content/errors/cloud/cloud-http-401-unauthorized)).
4. **[Autorisatie](/content/begrippen/cloud/autorisatie) (`UseAuthorization`):** controleert rollen/claims ([RBAC](/content/begrippen/cloud/rbac)) → ingelogd maar onvoldoende rechten geeft **`403 Forbidden`** (zie [HTTP 403 oplossen](/content/errors/cloud/cloud-http-403-forbidden)).

> [!WARNING]
> Een verkeerde volgorde in `Program.cs` (bijv. `UseAuthorization` vóór `UseAuthentication` of CORS ná routing) breekt het hele verzoek — zie [verkeerde middleware-volgorde](/content/errors/cloud/cloud-middleware-order-exception).

---

## Stap 3 — Web API Controller, Model Binding & Service (`PRG2`)

De [REST](/content/begrippen/prg2/rest)-[API](/content/begrippen/cloud/api) stuurt het request door naar het juiste [endpoint](/content/begrippen/prg2/endpoint) op basis van route en [HTTP-methode](/content/begrippen/prg2/http-methodes) (`POST /api/studenten`):
1. **[`[ApiController]`](/content/begrippen/prg2/api-controller-attribute)** en **[`[FromBody]`](/content/begrippen/prg2/from-body)** verzorgen [Model Binding](/content/begrippen/prg2/model-binding): `System.Text.Json` deserialiseert `camelCase` JSON automatisch naar `CreateStudentRequestDto` (`PascalCase`).
2. Is de JSON ongeldig of falen validatieregels? Dan retourneert `[ApiController]` automatisch **`400 Bad Request`**.
3. De controller blijft dun en delegeert naar de geïnjecteerde `IStudentService` (geregistreerd in DI — zie [DI-registratiefout](/content/errors/prg2/prg2-invalid-operation-di-unregistered)).
4. De service valideert domeinregels in de `Student`-entity en slaat de entity op via de repository.
5. Bij succes retourneert de controller [`ActionResult<StudentResponseDto>`](/content/begrippen/prg2/action-result) via [`CreatedAtAction`](/content/begrippen/prg2/created-at-action) (**`201 Created`** + `Location`-header).

```csharp
[ApiController]
[Route("api/studenten")]
public sealed class StudentenController : ControllerBase
{
    private readonly IStudentService _studentService;

    public StudentenController(IStudentService studentService)
    {
        _studentService = studentService;
    }

    [HttpPost]
    [Authorize(Roles = "Admin,Lector")]
    public async Task<ActionResult<StudentResponseDto>> CreateAsync(
        [FromBody] CreateStudentRequestDto request,
        CancellationToken ct)
    {
        StudentResponseDto created = await _studentService.CreateAsync(request, ct);

        return CreatedAtAction(
            nameof(GetByIdAsync),
            new { id = created.Id },
            created
        );
    }
}
```

> [!TIP]
> Vergeet bij `POST`-endpoints geen `CreatedAtAction` te gebruiken met de juiste action-naam — zie [ontbrekende `CreatedAtAction`-fout](/content/errors/prg2/prg2-rest-post-missing-created-at-action). Elke API blijft ook volledig [stateless](/content/begrippen/prg2/statelessness): de server bewaart geen sessiestatus in het geheugen tussen requests.

---

## Stap 4 — Persistentie in PostgreSQL (`DB` / `PRG2`)

1. EF Core vertaalt `_dbContext.Studenten.Add(student)` + `await _dbContext.SaveChangesAsync(ct)` naar een **geparametriseerde SQL `INSERT`-query** (waardoor SQL-injection uitgesloten is).
2. [PostgreSQL](/content/begrippen/prg2/postgresql) voert de schrijfoperatie uit binnen een [transactie](/content/begrippen/db/transaction) volgens de [ACID-principes](/content/begrippen/db/acid-principes):
   - Controleert `NOT NULL`, `FOREIGN KEY` (`traject_id` bestaat) en `UNIQUE` (`email` is nog niet in gebruik).
   - Kent via `GENERATED ALWAYS AS IDENTITY` de nieuwe Primary Key (`id`) toe en geeft die terug aan EF Core.
3. Schendt een operatie een `UNIQUE`-constraint (bijv. dubbel e-mailadres), dan vangt de applicatielaag dit gecontroleerd op en vertaalt het naar `409 Conflict` of `400 Bad Request` met een duidelijke gebruikersboodschap.

---

## Stap 5 — Response, HTTP-statuscodes & Frontend-update

De API serialiseert `StudentResponseDto` terug naar `camelCase` JSON en stuurt het antwoord met de juiste [HTTP-statuscode](/content/begrippen/prg2/http-statuscodes) naar de browser. Daar werkt React de [state](/content/begrippen/web3/state) bij of invalideert [TanStack Query (`useQuery`)](/content/begrippen/web3/use-query) de cache zodat de lijst meteen ververst.

### Overzicht van cruciale HTTP-statuscodes door de hele keten

| Statuscode | Betekenis | Wanneer retourneer je deze? | Reactie in de Frontend |
| :--- | :--- | :--- | :--- |
| **`200 OK`** | Geslaagd (met body) | `GET`-opvraging geslaagd (lijst of detailobject). | Render de ontvangen data en zet `isLoading = false`. |
| **`201 Created`** | Aangemaakt | `POST` heeft een nieuwe resource aangemaakt (`CreatedAtAction` + `Location`-header). | Bevestigingsmelding tonen, formulier resetten en lijst verversen. |
| **`204 No Content`** | Geslaagd (zonder body) | `PUT`, `PATCH` of `DELETE` geslaagd zonder response-payload. | Item lokaal uit lijst verwijderen/updaten of query invalideren. |
| **`400 Bad Request`** | Ongeldige invoer | Model-validatie of domeinregel geschonden (bijv. ongeldig e-mailadres, negatieve prijs). | Toon duidelijke validatieboodschap bij het formulier. |
| **`401 Unauthorized`** | Niet geauthenticeerd | Geen of verlopen JWT-token meegestuurd. | Leid gebruiker door naar login of vernieuw token. |
| **`403 Forbidden`** | Onvoldoende rechten | Gebruiker is ingelogd, maar mist vereiste rol of claim (RBAC). | Toon *"Geen toegang"* melding; verberg beheeracties. |
| **`404 Not Found`** | Niet gevonden | Opgevraagde `id` bestaat niet in de databank (of verkeerde route). | Toon een nette *"Niet gevonden"*-status in de UI. |
| **`500 Internal Server Error`** | Onverwachte serverfout | Onvoorziene bug, onbereikbare database of defecte configuratie. | Toon algemene foutmelding (nooit technische stacktrace) en log server-side. |

---

## Checklist bij het debuggen van een Full-Stack fout

Als een formulier niet werkt, volg dan altijd de keten van buiten naar binnen:
1. **Browser DevTools → Network tab:** Wordt het request verstuurd? Kloppen URL, HTTP-methode, headers (`Content-Type`, `Authorization`), JSON-payload (`camelCase`?) en de teruggekregen statuscode?
2. **Docker / Container logs:** Draait de container en is de poort niet al bezet (zie [Docker port already allocated](/content/errors/dw2/dw2-docker-port-already-allocated))?
3. **API-logs:** Welke exceptie of validatiefout meldt ASP.NET Core?
4. **Database (DBeaver / `psql`):** Zit het record effectief in de tabel en voldoen alle constraints?
