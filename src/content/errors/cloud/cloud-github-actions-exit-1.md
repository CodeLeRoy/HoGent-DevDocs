---
type: error
slug: "cloud-github-actions-exit-1"
foutcode: "Error: Process completed with exit code 1"
titel: "CI/CD build of test failure in GitHub Actions"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_begrippen: ["github-actions", "ci-cd-pipeline", "unit-test"]
tags: ["devops", "ci-cd", "testing", "runner"]
---

# Error: Process completed with exit code 1

### Waarom gebeurt dit?
Een stap in de GitHub Actions workflow heeft gefaald en stopt met een foutcode. In de cursus gebeurt dit meestal bij de stap `dotnet test` (een unit- of integratietest faalt op de GitHub runner) of bij een ontbrekend repository secret (zoals `AZURE_WEBAPP_PUBLISH_PROFILE`).

### Hoe los je het meteen op?
1. Klik in GitHub Actions op de gefaalde job en vouw de stap `Test app` of `Deploy` open om de stacktrace te bekijken.
2. Voer lokaal in je terminal `dotnet test` uit en los falende assertions op vóór je pusht.
3. Als de fout optreedt tijdens deployment: controleer onder **Settings > Secrets and variables > Actions** of de benodigde secrets zijn aangemaakt.

```yaml
# ❌ FOUT: Geheimen niet meegegeven of falende tests negeren
- name: Deploy to Azure
  uses: azure/webapps-deploy@v3
  with:
    app-name: 'hogent-shipit-label'
    publish-profile: "" # Leeg profiel leidt tot Exit Code 1

# ✅ GOED: Verwijzen naar geconfigureerd Repository Secret
- name: Deploy to Azure
  uses: azure/webapps-deploy@v3
  with:
    app-name: 'hogent-shipit-label'
    publish-profile: ${{ secrets.AZURE_WEBAPP_PUBLISH_PROFILE }}
```
