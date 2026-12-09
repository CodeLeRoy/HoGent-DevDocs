# Security & Privacy Beleid (`SECURITY.md`)

**HoGent Development Documents** (`HoGent-DevDocs`) is een publieke, statische Docs-as-Code kennisbank (Zero-DB, gehost op GitHub Pages). Omdat de volledige repository openbaar toegankelijk is, nemen we beveiliging, supply-chain integriteit en de privacy van studenten en lectoren ernstig.

---

## Wat valt onder dit beleid?

| Categorie | Voorbeelden |
| :--- | :--- |
| **Privacy & Persoonsgegevens (PII)** | Per ongeluk gepubliceerde echte e-mailadressen (`@student.hogent.be` / `@hogent.be`), volledige namen, studentnummers, telefoonnummers, lokale paden met echte gebruikersnamen (`C:\Users\<naam>\...`) of privé server-IP's. |
| **Gelekte geheimen of credentials** | API-keys, tokens, wachtwoorden, `.env`-bestanden of niet-anonieme connection strings in inhoud of commit-historiek. |
| **Website- & CI/CD-kwetsbaarheden** | XSS-risico's in custom Vue-componenten, onveilige GitHub Actions workflow-configuraties, afhankelijkheden met bekende kwetsbaarheden (`npm`) of misconfiguraties in GitHub Pages. |

---

## Een probleem verantwoord melden

### 1. Niet-gevoelige fouten (kapotte links, typo's, UI-bugs)
Voor gewone technische of inhoudelijke fouten zonder privacy- of beveiligingsrisico kun je rechtstreeks een publiek **Bug Report** openen via [GitHub Issues](https://github.com/CodeLeRoy/HoGent-DevDocs/issues/new/choose).

### 2. Gevoelige meldingen (privacy-lekken, credentials of kwetsbaarheden)
Open bij een privacyprobleem, gelekte sleutel of beveiligingskwetsbaarheid **geen publiek GitHub Issue** waarin gevoelige gegevens herhaald worden. Meld het vertrouwelijk via een van deze kanalen:

1. **GitHub Private Vulnerability Reporting (Aanbevolen):**
   Ga naar het tabblad **Security → Advisories → Report a vulnerability** op [github.com/CodeLeRoy/HoGent-DevDocs/security](https://github.com/CodeLeRoy/HoGent-DevDocs/security) om een besloten melding te starten.
2. **Rechtstreeks contact met de maintainer:**
   Neem rechtstreeks contact op met de repository-maintainer (**`@CodeLeRoy`**) via GitHub of via de interne HOGENT-kanalen met een korte beschrijving van het getroffen bestand of de getroffen URL.

### Wat neem je op in je melding?
- Het exacte bestandspad of de URL waarop het probleem zich voordoet.
- Een korte omschrijving van de impact (bijv. zichtbaar persoonsgegeven, onveilige workflow-stap of kwetsbare dependency).
- Indien relevant: stappen om het probleem te reproduceren (zonder gevoelige data openbaar te delen).

---

## Afhandeling & Preventieve Maatregelen

- **Bevestiging & Opvolging:** Meldingen worden zo snel mogelijk (doorgaans binnen enkele werkdagen) beoordeeld door de maintainer (`@CodeLeRoy`) en indien nodig verwijderd of hersteld.
- **Supply-Chain & CI-beveiliging:**
  - Alle GitHub Actions gebruiken uitsluitend officiële `actions/*`-releases en worden wekelijks door Dependabot gecontroleerd op updates.
  - Workflows draaien met minimale `permissions` (*least privilege*) en zonder `pull_request_target`.
  - Externe Pull Requests worden automatisch beperkt tot `src/content/**/*.md` via `pr-scope-check.yml`.
  - Dependabot controleert wekelijks op updates voor `npm`-packages en `github-actions`.
