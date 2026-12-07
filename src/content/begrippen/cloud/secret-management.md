---
type: begrip
slug: "secret-management"
titel: "Secret Management & User Secrets"
beginletter: "S"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["DW1", "PRG1"]
tags: ["security", "secrets", "user-secrets", "configuratie"]
---

# Secret Management & User Secrets

*Het geheel aan technieken om gevoelige configuratiegegevens (wachtwoorden, API-keys, tokens) te scheiden van de broncode. Tijdens lokale ontwikkeling gebruikt .NET hiervoor het User Secrets-mechanisme, dat geheimen buiten de Git-werkmap opslaat.*

### Over de vakken heen
Voorkomt dat geheimen per ongeluk naar publieke repositories op **Git** worden gepusht. In **Cloud** Development gebruik je `secrets.json` op je machine, terwijl productie-omgevingen putten uit **Azure Key Vault** of GitHub Actions Secrets.

### Codevoorbeeld
```bash
# Initialiseren en instellen van een lokaal geheim via het .NET CLI-gereedschap
dotnet user-secrets init
dotnet user-secrets set "CosmosDb:Key" "C2y6yDjf5/R+ob0N8A7Cgv30VRDJIWEHLM+4QDU5DE2nQ9nDuVTqobD4b8mGGyPMbIZnqyMsEcaGQy67XIw/Jw=="
```
