---
type: error
slug: "so1-erd-dubbele-foreign-key"
foutcode: "ERD_CIRCULAR_BIDIRECTIONAL_FK"
titel: "Dubbele Foreign Keys in beide richtingen van een 1:M-relatie"
vak: "SO1"
semester: "SEM1"
gerelateerde_begrippen: ["foreign-key", "one-to-many-relatie", "erd"]
tags: ["erd", "fout", "relaties"]
---

# ERD_CIRCULAR_BIDIRECTIONAL_FK

### Waarom gebeurt dit?
Bij het modelleren van een 1-op-veel relatie (bijvoorbeeld tussen `Gebruiker` en `Tag` of `Gebruiker` en `Post`) plaatsen studenten vaak in **beide** entiteiten een Foreign Key naar elkaar. Een `Gebruiker` kan echter meerdere posts of tags hebben en kan dus nooit een enkele foreign key naar 'één' tag of post bijhouden.

### Hoe los je het meteen op?
Plaats de Foreign Key **uitsluitend** aan de kant waar de "veel" (`*`) toekomt. Verwijder de FK-kolom aan de "één" (1)-kant volledig.

❌ **Fout:**
```text
Entiteit Gebruiker:
- PK* ID
- FK  post_id   <-- FOUT: een gebruiker heeft meerdere posts!

Entiteit Post:
- PK* ID
- FK* gebruiker_id
```

✅ **Goed:**
```text
Entiteit Gebruiker:
- PK* ID
- *   naam

Entiteit Post:
- PK* ID
- FK* gebruiker_id  <-- JUIST: alleen aan de veel-kant
```
