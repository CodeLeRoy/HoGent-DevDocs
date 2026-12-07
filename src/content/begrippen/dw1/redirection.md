---
type: begrip
slug: "redirection"
titel: "Redirection"
beginletter: "R"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["DevOps", "Web Development"]
tags: ["cli", "bash", "cmd", "streams"]
---

# Redirection

*Redirection is het omleiden van de standaard invoer-, uitvoer- of foutstromen (STDIN, STDOUT, STDERR) van een commando van of naar bestanden. Met `>` wordt een bestand overschreven, met `>>` wordt data achteraan toegevoegd, en met `2>` worden foutmeldingen specifiek opgevangen of genegeerd (zoals naar `/dev/null`).*

### Over de vakken heen
In backend applicaties en geautomatiseerde webservers (Node.js, ASP.NET) wordt redirection continu toegepast om serverlogs weg te schrijven (`>> access.log`) en foutenstromen apart te isoleren (`2>> error.log`) voor latere monitoring.

### Codevoorbeeld
```bash
# Sla uitvoer op in bestand en onderdruk eventuele foutmeldingen
ls -la /root > overzicht.txt 2>/dev/null
```
