---
type: begrip
slug: "dockerfile"
titel: "Dockerfile"
beginletter: "D"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["DevOps", "Fullstack Development", "CLOUD"]
tags: ["docker", "containers", "iac", "build"]
---

# Dockerfile

*Een tekstbestand zonder extensie dat een opeenvolgende reeks instructies bevat om geautomatiseerd een custom Docker image te bouwen. Het specificeert een basisimage (`FROM`), voert installatiecommando's uit (`RUN`), kopieert bronbestanden (`COPY`) en legt het opstartproces van de container vast (`CMD` of `ENTRYPOINT`). Door een Dockerfile in Git op te nemen, deelt het complete team exact dezelfde runtime-omgeving.*

### Over de vakken heen
In projecten met ASP.NET Core of React voeg je een `Dockerfile` toe aan de root van je project zodat de build pipeline (CI/CD) automatisch containers kan produceren. Binnen **Cloud Ontwikkeling (`CLOUD`)** bouw je multi-stage Dockerfiles die eerst de C#-broncode compileren en publiceren met een .NET SDK-image en daarna alleen de gecompileerde output kopiëren naar een lichtgewicht ASP.NET runtime-image, vergelijkbaar met hoe een `.csproj`-bestand lokaal de compilatie definieert.

### Codevoorbeeld
```bash
# Voorbeeld 1 (DW2): Nginx webserver image
FROM nginx:alpine
COPY ./html /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

# Voorbeeld 2 (CLOUD): Multi-stage .NET 8/10 Web API Dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 8080

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["ShipIt.Api.csproj", "./"]
RUN dotnet restore "./ShipIt.Api.csproj"
COPY . .
RUN dotnet publish -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "ShipIt.Api.dll"]
```
