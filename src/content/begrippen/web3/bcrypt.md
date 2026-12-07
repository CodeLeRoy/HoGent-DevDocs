---
type: begrip
slug: "bcrypt"
titel: "bcrypt"
beginletter: "B"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Databanken", "Security Basics", "C#"]
tags: ["beveiliging", "authenticatie", "node", "hashing"]
---

# bcrypt

bcrypt is een hashing-bibliotheek waarmee wachtwoorden veilig worden omgezet in een onomkeerbare, trage hash met een unieke salt. Het algoritme gebruikt een instelbare costfactor (bijvoorbeeld 12 rondes) om brute-force en rainbow-table-aanvallen tegen te gaan. Wachtwoorden worden nooit in plain text opgeslagen of ontsleuteld, maar uitsluitend vergeleken met `bcrypt.compare`.

### Over de vakken heen
In **Databanken / SQL** leer je dat wachtwoorden nooit als platte tekst in een kolom mogen staan. In **C# / ASP.NET Identity** gebruikt het framework standaard `PasswordHasher` (gebaseerd op PBKDF2 of bcrypt/Argon2) voor exact hetzelfde principe.

### Codevoorbeeld
```typescript
import bcrypt from 'bcrypt';

// Wachtwoord hashen bij registratie (costfactor 12)
const passwordHash = await bcrypt.hash(input.password, 12);

// Wachtwoord controleren bij login
const passwordMatches = await bcrypt.compare(input.password, user.password);
if (!passwordMatches) {
  throw new AppError(401, 'Ongeldige inloggegevens');
}
```
