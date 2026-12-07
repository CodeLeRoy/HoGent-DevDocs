---
type: begrip
slug: "url-structuur"
titel: "URL (Uniform Resource Locator)"
beginletter: "U"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Netwerken", "Web 3", "Backend Development"]
tags: ["netwerk", "http", "architectuur"]
---

# URL (Uniform Resource Locator)

*Het unieke adres waarmee een resource op het internet wordt aangeduid. Een volledige URL bestaat uit logische componenten: het protocol, het (sub)domein/host, het optionele poortnummer, het pad naar de bron, zoekparameters en een optioneel fragment.*

### Over de vakken heen
In Backend Development (zoals ASP.NET Core controllers of Express routing) worden endpoints gekoppeld aan URL-paden (`path`), en worden gegevens uitgewisseld via querystrings (`parameters`) en route parameters.

### Codevoorbeeld
```text
http://documents.example.com:8080/en/read?id=123&highlight=internet#section1
|___|  |_______| |_________| |__| |_____| |________________________| |______|
proto   subdom       host    poort  pad            parameters         fragment
```
