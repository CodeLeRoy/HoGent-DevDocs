---
type: begrip
slug: "dns"
titel: "DNS (Domain Name System)"
beginletter: "D"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Webtechnologie", "Cloud"]
tags: ["netwerken", "domeinen", "fqdn", "resolutie"]
---

# DNS (Domain Name System)

*Het wereldwijde gedistribueerde database-systeem dat leesbare domeinnamen vertaalt naar numerieke IP-adressen (forward lookup) en omgekeerd (reverse lookup). DNS maakt het mogelijk dat gebruikers websites bezoeken via namen zoals `hogent.be` in plaats van moeilijk te onthouden IP-adressen. Het protocol opereert standaard op transportlaag-poort 53 via UDP en TCP.*

### Over de vakken heen
Bij webdevelopment en REST-API's roep je endpoints aan via hostnamen (bijv. `api.stripe.com`); DNS zorgt ervoor dat de HTTP-client van je frontend of backend de fysieke server vindt.

### Codevoorbeeld
```text
:: Forward DNS lookup via Command Prompt
nslookup chamilo.hogent.be

:: Reverse DNS lookup op basis van IP
nslookup 193.190.173.131
```
