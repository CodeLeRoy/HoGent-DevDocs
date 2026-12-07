---
type: begrip
slug: "app-service"
titel: "Azure App Service"
beginletter: "A"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["DevOps", "C#"]
tags: ["azure", "deployment", "hosting", "paas"]
---

# Azure App Service

*Een door Microsoft beheerd Platform-as-a-Service (PaaS) waarmee webtoepassingen en REST-API's eenvoudig kunnen worden gehost zonder onderliggende servers te hoeven beheren. Het platform verzorgt schaling, beveiligingsupdates en runtime-omgevingen voor onder andere .NET-applicaties.*

### Over de vakken heen
Waar je applicatie in **C#** lokaal draait via `localhost` en Kestrel in IIS Express, biedt App Service een publiek bereikbare URL (`*.azurewebsites.net`) in een cloudomgeving.

### Codevoorbeeld
```bash
# Publiceren van een release build naar Azure App Service via de Azure CLI
az webapp deploy --resource-group hogent-shipit-rg \
                 --name shipit-label-api \
                 --src-path ./publish.zip \
                 --type zip
```
