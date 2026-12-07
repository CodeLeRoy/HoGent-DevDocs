---
type: begrip
slug: "ci-cd-pipeline"
titel: "CI/CD Pipeline"
beginletter: "C"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["Git", "Testing"]
tags: ["devops", "automatisering", "github-actions", "deployment"]
---

# CI/CD Pipeline

*Een geautomatiseerde pijplijn die codewijzigingen continu bouwt, test (Continuous Integration) en vervolgens automatisch uitrolt naar cloudomgevingen (Continuous Deployment). Hierdoor worden integratiefouten snel ontdekt en kan software veilig worden vrijgegeven.*

### Over de vakken heen
In **Git** push je commits naar een remote branch. De CI/CD-pijplijn reageert automatisch op die Git-events om dezelfde compilatie- en testcommando's uit te voeren die je normaal lokaal in **C#** draait.

### Codevoorbeeld
```yaml
name: Build and Test
on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Setup .NET
        uses: actions/setup-dotnet@v4
        with:
          dotnet-version: '8.0.x'
      - run: dotnet restore
      - run: dotnet build --no-restore
      - run: dotnet test --no-build --verbosity normal
```
