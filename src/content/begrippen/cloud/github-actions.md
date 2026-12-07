---
type: begrip
slug: "github-actions"
titel: "GitHub Actions"
beginletter: "G"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["Git", "DevOps"]
tags: ["ci-cd", "automatisering", "workflows", "yaml"]
---

# GitHub Actions

*Het ingebouwde automatiseringsplatform van GitHub waarmee CI/CD-workflows direct vanuit het Git-repository worden uitgevoerd. Workflows worden gedefinieerd in YAML-bestanden en reageren op gebeurtenissen zoals pushes of pull requests.*

### Over de vakken heen
Vormt de operationele schakel tussen **Git** en **Cloud Hosting**: in plaats van handmatig je C#-project te deployen via Visual Studio, triggert een Git-push automatisch een runner die de build, test en Azure-uitrol uitvoert.

### Codevoorbeeld
```yaml
# .github/workflows/deploy.yml
name: Deploy to Azure
on:
  push:
    branches: [ main ]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Deploy Web App
        uses: azure/webapps-deploy@v3
        with:
          app-name: 'hogent-shipit-label'
          publish-profile: ${{ secrets.AZURE_WEBAPP_PUBLISH_PROFILE }}
```
