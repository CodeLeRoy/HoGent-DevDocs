---
title: "Starter-Kit Semester 3 (SEM3)"
description: "Opstartgids voor Semester 3 (PRG2, WEB3, CLOUD): .NET Web API, React + TypeScript (Vite), Docker Compose, full-stack monorepo-structuur en opstartfouten."
---

# Starter-Kit Semester 3 (`SEM3`)

**Opleidingsonderdelen:** `PRG2` (Programmeren Gevorderd 2), `WEB3` (Webontwikkeling 3) en `CLOUD` (Cloud & Deployment).

---

## 1. Tooling & Environment Checklist

In Semester 3 bouw je volledige **full-stack cloud-ready applicaties** met een .NET REST API, een React + TypeScript SPA en Docker-containers:

- [ ] **.NET Web API & OpenAPI (`PRG2` / `CLOUD`):**
  - .NET SDK (met `dotnet watch run` en `dotnet user-secrets`).
  - API-documentatie en testtool: [OpenAPI / Swagger](/content/begrippen/prg2/openapi-swagger), [Scalar OpenAPI](/content/begrippen/cloud/scalar-openapi) en **Bruno** of VS Code *REST Client* voor het testen van endpoints.
- [ ] **React + TypeScript (`WEB3`):**
  - **Node.js LTS** + **[Yarn](/content/begrippen/web3/yarn)** (of npm) en **Vite** (`yarn create vite client --template react-ts`).
  - VS Code-extensies: *ESLint*, *Prettier* en *Tailwind CSS IntelliSense*.
- [ ] **Containers (`CLOUD` / `DW2`):**
  - **Docker Desktop** (met WSL 2 backend op Windows) en `docker compose` (v2).
  - Controleer in de terminal:
    ```bash
    docker --version
    docker compose version
    ```
- [ ] **CI/CD & Cloud (`CLOUD`):**
  - GitHub-repository met [GitHub Actions](/content/begrippen/cloud/github-actions) ([CI/CD-pipeline](/content/begrippen/cloud/ci-cd-pipeline)) en Azure Student-abonnement.

---

## 2. Full-Stack Monorepo / Solution Structuur

Houd documentatie, infrastructuur, backend en frontend samen in één overzichtelijke repository:

```text
hogent-fullstack-app/
├── .github/
│   └── workflows/
│       └── ci.yml                       # Automatische build & test bij elke PR
├── docs/
│   ├── architecture.md                  # C4-model (Context, Container, Component)
│   ├── datamodel.md                     # ERD (3NF)
│   └── domain.md                        # UML-klassendiagram
├── database/
│   └── init.sql                         # Idempotent DDL + seed-data voor PostgreSQL
├── src/
│   ├── shared/
│   │   └── App.Shared/                  # Zuivere DTO records (RequestDto / ResponseDto)
│   ├── backend/
│   │   ├── App.Domain/                  # Entiteiten, Enums, DomainExceptions, I...Repository
│   │   ├── App.Application/             # Services, use cases, DTO-mapping
│   │   ├── App.Persistence/             # DbContext, Fluent API, Repositories, Migrations
│   │   └── App.Api/                     # Controllers, Middleware, Program.cs, Dockerfile
│   └── frontend/
│       └── client/                      # Vite + React + TypeScript (http://localhost:5173)
│           ├── package.json
│           └── src/
│               ├── components/          # Herbruikbare UI-componenten (PascalCase.tsx)
│               ├── pages/               # Route-pagina's
│               ├── context/             # React Context providers (Auth, Theme)
│               ├── hooks/               # Custom hooks (useAuth, useStudenten)
│               ├── services/            # Getypeerde API-clients (fetch / Axios)
│               ├── types/               # TypeScript DTO-interfaces
│               └── assets/              # Afbeeldingen, iconen, stijlen
├── tests/
│   └── App.Tests/                       # xUnit (Domain, Service & WebApplicationFactory)
├── .env.example                         # Sjabloon zonder echte wachtwoorden (wel in Git)
├── .gitignore
└── docker-compose.yml                   # Lokale orkestratie (PostgreSQL + API)
```

---

## 3. Kopieerbare `docker-compose.yml` & `.env.example` Basis

Met deze basis start het hele team met één commando (`docker compose up --build`) exact dezelfde [PostgreSQL](/content/begrippen/prg2/postgresql)-databank en .NET Web API in [Docker-containers](/content/begrippen/dw2/container-docker).

> [!IMPORTANT]
> Pin image-versies altijd op een vaste Linux-tag (bijv. `postgres:16-alpine`), gebruik **nooit** `:latest`, en commit enkel `.env.example` — nooit je echte `.env` (zie [Environment Variables](/content/begrippen/cloud/environment-variables) en [Secret Management](/content/begrippen/cloud/secret-management)).

### `.env.example` (kopieer lokaal naar `.env`)
```text
POSTGRES_DB=devdocs_db
POSTGRES_USER=devdocs_user
POSTGRES_PASSWORD=vervang_dit_lokaal
POSTGRES_PORT=5432
API_PORT=8080
CORS_ALLOWED_ORIGIN=http://localhost:5173
```

### `docker-compose.yml`
```yaml
services:
  db:
    image: postgres:16-alpine
    container_name: app-postgres
    restart: unless-stopped
    environment:
      POSTGRES_DB: ${POSTGRES_DB}
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    ports:
      - "${POSTGRES_PORT:-5432}:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./database/init.sql:/docker-entrypoint-initdb.d/init.sql:ro
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER} -d ${POSTGRES_DB}"]
      interval: 5s
      timeout: 5s
      retries: 10

  api:
    build:
      context: .
      dockerfile: src/backend/App.Api/Dockerfile
    container_name: app-api
    restart: unless-stopped
    depends_on:
      db:
        condition: service_healthy
    environment:
      ASPNETCORE_ENVIRONMENT: Development
      ASPNETCORE_URLS: http://+:8080
      ConnectionStrings__DefaultConnection: Host=db;Port=5432;Database=${POSTGRES_DB};Username=${POSTGRES_USER};Password=${POSTGRES_PASSWORD}
      Cors__AllowedOrigin: ${CORS_ALLOWED_ORIGIN:-http://localhost:5173}
    ports:
      - "${API_PORT:-8080}:8080"

volumes:
  postgres_data:
```

> [!TIP]
> Let op de hostnaam in de connection string tussen containers: de API verbindt niet met `localhost`, maar met de Docker-servicenaam **`Host=db`** op interne poort `5432`! Zie ook [`Dockerfile`](/content/begrippen/dw2/dockerfile) en [Container](/content/begrippen/cloud/container).

---

## 4. Standaard `.gitignore` voor Semester 3

```text
# .NET / C#
bin/
obj/
.vs/
.vscode/
*.user
*.suo
TestResults/

# Frontend (Vite / React / TypeScript)
node_modules/
dist/
dist-ssr/
coverage/
*.local
.eslintcache

# Secrets & lokale omgeving (NOOIT committen!)
.env
.env.*
!.env.example
appsettings.Development.json
appsettings.Local.json

# Docker / Logs / OS
*.log
.DS_Store
Thumbs.db
```

---

## 5. Veelvoorkomende Opstartfouten (`SEM3`)

- **Docker & Containers (`DW2` / `CLOUD`):**
  - Poort `5432` of `8080` is al in gebruik door een lokale installatie → [Docker port already allocated](/content/errors/dw2/dw2-docker-port-already-allocated)
  - Container stopt direct na opstarten (kijk altijd eerst in `docker logs <container>`) → [Docker container stopt onmiddellijk](/content/errors/dw2/dw2-docker-container-exits-immediately)
  - Ontbrekende environment variable of Key Vault-secret → [Secret niet gevonden in Key Vault / configuratie](/content/errors/cloud/cloud-keyvault-secretnotfound)
- **.NET Web API, CORS & EF Core (`PRG2` / `CLOUD`):**
  - Vite (`localhost:5173`) mag API (`localhost:8080`) niet aanroepen → [CORS-policy blokkade](/content/errors/cloud/cloud-cors-policy-blocked)
  - Verkeerde middleware-volgorde in `Program.cs` → [Middleware order exception](/content/errors/cloud/cloud-middleware-order-exception)
  - JWT-token ontbreekt of is ongeldig → [HTTP 401 Unauthorized](/content/errors/cloud/cloud-http-401-unauthorized)
  - Service of repository niet geregistreerd in DI → [DI service not registered](/content/errors/prg2/prg2-invalid-operation-di-unregistered)
  - Parallelle queries op dezelfde [`DbContext`](/content/begrippen/prg2/dbcontext) (bijv. via `Task.WhenAll` op één scoped `DbContext`) → [Gelijktijdig gebruik van `DbContext`](/content/errors/prg2/prg2-efcore-concurrent-dbcontext-usage)
  - Hoofdletters in PostgreSQL-tabellen of kolommen → [PostgreSQL case-sensitivity fout](/content/errors/prg2/prg2-postgres-syntax-case-sensitivity)
- **React & TypeScript (`WEB3`):**
  - Rechtstreeks muteren van een array of object in [React `state`](/content/begrippen/web3/state) (UI update niet) → [Directe state-mutatie](/content/errors/web3/web3-direct-state-mutation)
  - Ontbrekende of onstabiele `key`-prop bij `.map()` → [Missing `key` prop](/content/errors/web3/web3-missing-key-prop)
  - Hook (zoals [`useEffect`](/content/begrippen/web3/use-effect)) conditioneel aanroepen binnen een `if` → [Rules of Hooks overtreden](/content/errors/web3/web3-rules-of-hooks-conditional)
  - **TypeScript type-fouten bij API-data:** gebruik altijd expliciete DTO-interfaces in `src/types/` (en valideer formulieren met [Zod](/content/begrippen/web3/zod)) in plaats van `any`, zodat contractfouten al tijdens `tsc` / `vite build` zichtbaar worden.
