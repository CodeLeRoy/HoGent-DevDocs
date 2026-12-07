---
type: error
slug: "cloud-keyvault-secretnotfound"
foutcode: "Azure.RequestFailedException: SecretNotFound (Status 404)"
titel: "Geheim ontbreekt in Key Vault of User Secrets"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_begrippen: ["key-vault", "secret-management", "environment-variables"]
tags: ["azure", "secrets", "exceptions", "configuration"]
---

# Azure.RequestFailedException: SecretNotFound (Status 404)

### Waarom gebeurt dit?
De applicatie start op en probeert via `builder.Configuration["MijnGeheim"]` of direct via de `SecretClient` een geheim op te halen dat niet bestaat in Azure Key Vault of lokaal in `secrets.json`. Dit resulteert in een 404-fout van Azure of een `NullReferenceException` bij het opstarten van databasecontexten.

### Hoe los je het meteen op?
1. Lokaal: controleer of het geheim aanwezig is via `dotnet user-secrets list`.
2. Cloud: controleer in het Azure Portal of de naam in de Key Vault exact overeenkomt (let op: dubbele dubbele punten `::` in .NET configuratienamen worden in Key Vault genoteerd met twee koppeltekens `--`).
3. Controleer of de Managed Identity of ontwikkelaar de IAM-rol **Key Vault Secrets User** heeft gekregen.

```bash
# ❌ FOUT: Sleutel ontbreekt lokaal, waardoor builder.Configuration["CosmosDb:Key"] null teruggeeft

# ✅ GOED: Lokaal instellen via de CLI
dotnet user-secrets set "CosmosDb:Key" "<Primaire-Cosmos-Sleutel>"
```
