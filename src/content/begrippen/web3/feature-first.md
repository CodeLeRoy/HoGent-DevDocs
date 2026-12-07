---
type: begrip
slug: "feature-first"
titel: "Feature-first Architectuur"
beginletter: "F"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Software Architecture", "UML/Analyse"]
tags: ["architectuur", "react", "express", "projectstructuur"]
---

# Feature-first Architectuur

Feature-first architectuur is een projectorganisatiemethode waarbij code wordt gegroepeerd rondom functionele domeinen (zoals `auth/` of `movies/`) in plaats van technische bestandstypen (zoals `components/` of `controllers/`). Binnen elke feature-map bevinden zich de bijbehorende componenten, API-functies, routes, schemas en types. Dit verhoogt de modulariteit en zorgt ervoor dat wijzigingen aan één bedrijfscase binnen één duidelijke map blijven.

### Over de vakken heen
In traditionele C#-projecten start men vaak met een layer-based structuur (controllers, models, views). Feature-first sluit nauw aan bij principes uit **Domain-Driven Design (DDD)** en de zogeheten *Vertical Slice Architecture*, waarbij alle onderdelen van één use case bij elkaar worden bewaard.

### Codevoorbeeld
```text
src/
├── app/                  # Globale configuratie (router, providers)
├── components/ui/        # Generieke UI-componenten (Button, Badge)
├── features/             # Domeinspecifieke modules
│   ├── auth/             # Login, schemas, api, guards
│   └── events/           # EventsList, eventQueries, eventService
└── lib/                  # Gedeelde clients (apiClient, prisma)
```
