---
type: begrip
slug: "clear"
titel: "Clear (en Clearfix)"
beginletter: "C"
vak: "WEB1"
semester: "SEM1"
gerelateerde_vakken: ["Web 2"]
tags: ["css", "floats", "layout"]
---

# Clear (en Clearfix)

*De CSS-eigenschap `clear` voorkomt dat een volgend element naast een zwevend element (float) schuift en dwingt het om onder de float te beginnen. Een ouder-element met uitsluitend zwevende kinderen klapt standaard qua hoogte in elkaar, wat opgelost wordt met overflow-containment of een clearfix. Dit mechanisme herstelt de normale verticale documentstroom.*

### Over de vakken heen
Hoewel moderne layouts tegenwoordig vaker Flexbox of Grid gebruiken, is het begrijpen van floats en overflow-containment essentieel voor legacy-codebases en maintenance-taken in latere softwareprojecten.

### Codevoorbeeld
```css
.container {
  overflow: hidden; /* Bevat zwevende kind-elementen */
}

.footer {
  clear: both; /* Schuift volledig onder eventuele linker- of rechterfloats */
}
```
