---
type: begrip
slug: "acceptance-criteria"
titel: "Acceptance Criteria"
beginletter: "A"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Projectwerk 1", "Softwareontwerp 2"]
tags: ["analyse", "scrum", "testen", "requirements"]
---

# Acceptance Criteria

Acceptatiecriteria zijn concrete, toetsbare voorwaarden waaraan een user story moet voldoen voordat een feature als goedgekeurd wordt beschouwd. Ze worden binnen agile analyse vaak opgesteld volgens het **Given-When-Then**-formaat om context, gebruikersactie en verwacht resultaat scherp te stellen. Hiermee weten zowel ontwikkelaars als testers exact wat het gewenste eindgedrag is.

### Over de vakken heen
In **Projectwerk** en softwaretesten vormen acceptatiecriteria de rechtstreekse basis voor testgevallen (BDD / Behavior Driven Development met frameworks zoals SpecFlow of Cucumber) en garanderen ze dat code objectief getoetst kan worden.

### Codevoorbeeld
```gherkin
Given dat ik een vrij tijdslot selecteer op het terrein
When ik de reservatie bevestig
Then wordt de reservatie geregistreerd op mijn account
```
