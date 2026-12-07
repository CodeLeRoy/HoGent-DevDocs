---
type: begrip
slug: "yarn"
titel: "Yarn"
beginletter: "Y"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Computer Systems", "Web 2", "Git"]
tags: ["tooling", "package-manager", "node", "dependencies"]
---

# Yarn

Yarn is de officiële pakketbeheerder (package manager) die in Web 3 wordt gebruikt voor het installeren en beheren van JavaScript- en TypeScript-dependencies in zowel front- als backend-projecten. Yarn garandeert deterministische builds via het bestand `yarn.lock`, waarin de exacte geïnstalleerde package-versies en checksums worden vastgelegd. Het `yarn.lock`-bestand wordt altijd gecommit in Git, terwijl de resulterende map `node_modules` in `.gitignore` wordt uitgesloten.

### Over de vakken heen
In **C# / .NET** vervult **NuGet** dezelfde functie voor `.dll`-pakketten. In **Python** gebruik je `pip` met een `requirements.txt` of Poetry. Binnen het JavaScript-ecosysteem is Yarn een performant en betrouwbaar alternatief voor het standaard meegeleverde `npm`.

### Codevoorbeeld
```bash
# Een dependency toevoegen aan de backend
yarn add express dotenv @prisma/client

# Een development dependency toevoegen
yarn add --dev typescript tsx @types/node @types/express

# Typecontrole uitvoeren volgens de cursusafspraak
yarn typecheck
```
