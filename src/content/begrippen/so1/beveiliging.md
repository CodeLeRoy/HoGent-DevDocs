---
type: begrip
slug: "beveiliging"
titel: "Beveiliging (Security)"
beginletter: "B"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Web 1", "Databanken", "Digitale Werkomgeving"]
tags: ["kwaliteitsfactoren", "security"]
---

# Beveiliging

Beveiliging is een externe softwarekwaliteitsfactor die de weerbaarheid van een systeem tegen ongeautoriseerde toegang, datalekken en kwaadwillige aanvallen meet. Het omvat mechanismen zoals authenticatie, autorisatie en veilige opslag van persoonsgegevens.

### Over de vakken heen
In **Web** en **Databanken** vertaalt dit zich concreet naar het hashen van wachtwoorden, afschermen van gevoelige tabellen met specifieke database-rechten en het vermijden van SQL-injecties via parameterized queries.

### Codevoorbeeld
```csharp
// Controleren van gebruikersrol voor beveiligde acties
if (!gebruiker.IsIngelogd || !gebruiker.HeeftRol("Receptionist")) 
{
    throw new UnauthorizedAccessException("Toegang geweigerd.");
}
```
