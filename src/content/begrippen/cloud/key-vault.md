---
type: begrip
slug: "key-vault"
titel: "Azure Key Vault"
beginletter: "K"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["DevOps", "C#"]
tags: ["security", "secrets", "azure", "encryptie"]
---

# Azure Key Vault

*Een clouddienst van Azure voor het veilig opslaan en beheren van gevoelige geheimen, encryptiesleutels en certificaten. Het voorkomt dat gevoelige connection strings of API-sleutels hardcoded in Git-repositories belanden.*

### Over de vakken heen
Vervangt onveilige hardcoded wachtwoorden in **SQL** connection strings of configuratiebestanden. In **C#** integreert Key Vault transparant met `builder.Configuration`, waardoor geheimen direct worden geïnjecteerd via `Azure.Identity`.

### Codevoorbeeld
```csharp
builder.Configuration.AddAzureKeyVault(
    new Uri("https://shipit-keyvault.vault.azure.net/"),
    new DefaultAzureCredential()
);
```
