---
type: begrip
slug: "ssh"
titel: "SSH (Secure Shell)"
beginletter: "S"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Besturingssystemen", "Cloud"]
tags: ["linux", "security", "cryptografie", "cli"]
---

# SSH (Secure Shell)

*Een netwerkprotocol dat een sterk beveiligde, versleutelde verbinding levert om op afstand in te loggen op een server en commando's uit te voeren. Het vervangt onveilige legacy protocollen zoals Telnet en RSH, waarin wachtwoorden in leesbare tekst over het netwerk gingen. Authenticatie gebeurt op basis van gebruikerswachtwoorden of asymmetrische cryptografische sleutelparen (zoals RSA of Ed25519).*

### Over de vakken heen
SSH vormt de standaardtoegangspoort voor cloudservers (Azure VM's, AWS EC2) en wordt door Git onder de motorkap gebruikt om veilig te communiceren met GitHub via SSH-keys.

### Codevoorbeeld
```bash
# Sleutelpaar genereren op de client
ssh-keygen -t ed25519

# Inloggen op een remote server via SSH op standaardpoort 22
ssh -i ~/.ssh/id_ed25519 student@10.0.2.15
```
