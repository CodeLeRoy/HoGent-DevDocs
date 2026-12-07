---
type: begrip
slug: "a2enmod-a2ensite"
titel: "a2enmod / a2ensite"
beginletter: "A"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Webtechnologie", "Fullstack Development"]
tags: ["linux", "apache", "webserver", "azure"]
---

# a2enmod / a2ensite

*Linux-beheercommando's specifiek voor Apache op Debian/Ubuntu om modules (zoals SSL) of website-configuraties in te schakelen. Ze werken onder de motorkap door symbolische koppelingen (symlinks) te maken van de beschikbare configuraties naar de actieve mappen. Na het uitvoeren moet de Apache-service altijd herstart of herladen worden om de nieuwe configuratie toe te passen.*

### Over de vakken heen
In latere projecten en hostingvakken (zoals Fullstack Development of DevOps) beheer je hiermee reverse proxies, HTTPS-certificaten en VirtualHosts voor .NET- of Node.js-applicaties achter Apache.

### Codevoorbeeld
```bash
# Activeer de SSL-module en een nieuwe HTTPS-site op Apache
sudo a2enmod ssl
sudo a2ensite mysite-https.conf
sudo systemctl restart apache2
```
