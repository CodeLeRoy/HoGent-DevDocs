---
type: cheatsheet
slug: "regex"
titel: "Regular Expressions (RegEx) Cheat Sheet"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["PRGB", "PRG1", "WEB1", "WEB2"]
tags: ["regex", "reguliere-expressies", "grep", "validatie", "patronen"]
---

# Regular Expressions (RegEx) Cheat Sheet

Beknopt overzicht voor **Reguliere Expressies (`DW2`)** — toepasbaar in Linux CLI (`grep -E`, `sed`), C# (`System.Text.RegularExpressions.Regex`), JavaScript/TypeScript (`RegExp`) en HTML5 (`pattern`).

---

## 1. Basis-matching & Karakterklassen

| Patroon | Betekenis | Matcht bijv. | Matcht niet |
| :--- | :--- | :--- | :--- |
| `abc` | Exacte letterlijke reeks `abc` | `abc`, `123abc456` | `ab`, `ABC` (tenzij case-insensitive) |
| `.` | Elk willekeurig teken behalve newline (`\n`) | `a`, `5`, `@`, spatie | lege string, `\n` |
| `[agd]` | Eén teken uit de opgegeven set (`a`, `g` of `d`) | `a`, `g`, `d` | `b`, `ag` |
| `[^agd]` | Eén teken dat **niet** in de set zit (negatie) | `b`, `1`, `?` | `a`, `g`, `d` |
| `[c-f]` | Eén teken binnen het bereik `c` t.e.m. `f` | `c`, `d`, `e`, `f` | `a`, `g`, `C` |
| `[a-zA-Z0-9]` | Eén alfanumeriek teken (kleine letter, hoofdletter of cijfer) | `a`, `Z`, `7` | `_`, `-`, spatie |

---

## 2. Multipliers / Quantifiers

Quantifiers slaan standaard op het **direct voorafgaande** teken of de direct voorafgaande groep `(...)`.

| Quantifier | Betekenis | Voorbeeld | Matcht |
| :--- | :--- | :--- | :--- |
| `*` | 0 of meer keer | `ab*c` | `ac`, `abc`, `abbbc` |
| `+` | 1 of meer keer | `ab+c` | `abc`, `abbbc` (niet `ac`) |
| `?` | 0 of 1 keer (optioneel) | `colou?r` | `color`, `colour` |
| `{n}` | Exact `n` keer | `\d{4}` | `9000`, `2026` |
| `{n,m}` | Minstens `n` en maximaal `m` keer | `[a-z]{2,4}` | `be`, `com`, `info` |
| `{n,}` | Minstens `n` keer (geen bovengrens) | `\d{2,}` | `12`, `45678` |

**Opgelet (Greedy vs. Lazy):** Quantifiers zoals `*` en `+` zijn standaard **greedy** (ze matchen zo veel mogelijk tekens). Door er een `?` achter te zetten (`*?`, `+?`) worden ze **lazy** (zo weinig mogelijk tekens). Bijvoorbeeld: `<.+?>` matcht `<b>` in `<b>tekst</b>`, terwijl `<.+>` de hele string `<b>tekst</b>` pakt.

---

## 3. Boundaries (Ankers & Woordgrenzen)

| Patroon | Betekenis | Voorbeeld |
| :--- | :--- | :--- |
| `^` | Begin van de regel of string | `^https://` (begint met `https://`) |
| `$` | Einde van de regel of string | `\.pdf$` (eindigt op `.pdf`) |
| `\b` | Woordgrens tussen `\w` en `\W` (of begin/einde string) | `\bcat\b` matcht `cat`, maar niet `catalog` |
| `\B` | Géén woordgrens | `\Bcat\B` matcht `cat` in `education` |
| `\<` en `\>` | Begin en einde van een woord in **GNU / POSIX ERE** (`grep -E`) | `grep -E '\<root\>' /etc/passwd` |

**Verschil `\b` vs. `\<` / `\>`:** PCRE, JavaScript, TypeScript en C# gebruiken `\b` voor zowel begin als einde van een woord. In POSIX Extended Regular Expressions (ERE, zoals `grep -E` en `sed -E` op Linux) kom je naast `\b` ook expliciet `\<` (begin van woord) en `\>` (einde van woord) tegen.

---

## 4. Groepering, Backreferences & Logica

| Patroon | Betekenis | Voorbeeld |
| :--- | :--- | :--- |
| `(...)` | Capturing group: groepeert subpatroon en onthoudt de match | `(ha)+` matcht `ha`, `haha`, `hahaha` |
| `(?:...)` | Non-capturing group: groepeert zonder een backreference aan te maken | `(?:http\|https)://` |
| `\1`, `\2` | Backreference naar de exacte tekst van groep 1, groep 2, ... | `(\w+)\s+\1` vindt dubbele woorden zoals `de de` |
| `\|` | Logische OF (*alternation*) | `cat\|dog` matcht `cat` of `dog` |
| `\` | Escape-teken om metatekens (`.`, `*`, `+`, `?`, `(`, `)`, `[`, `\`) letterlijk te matchen | `192\.168\.1\.1` |

---

## 5. Speciale Karakters (Shorthand Character Classes)

| Shorthand | Equivalent | Betekenis |
| :--- | :--- | :--- |
| `\t` | Tab | Tab-karakter |
| `\r` | Carriage return | Windows regeleinde-deel (`\r\n`) |
| `\n` | Newline | Nieuwe regel (Unix/Linux) |
| `\s` | `[ \t\r\n\f\v]` | Elk witruimte-teken |
| `\S` | `[^ \t\r\n\f\v]` | Elk niet-witruimte-teken |
| `\d` | `[0-9]` | Elk cijfer |
| `\D` | `[^0-9]` | Elk niet-cijfer |
| `\w` | `[a-zA-Z0-9_]` | Elk woordkarakter (letters, cijfers en underscore) |
| `\W` | `[^a-zA-Z0-9_]` | Elk niet-woordkarakter |

---

## 6. Handige Praktijkvoorbeelden

| Doel | RegEx-patroon | Voorbeeldmatch |
| :--- | :--- | :--- |
| **Belgische postcode** | `^[1-9]\d{3}$` | `9000`, `1000` |
| **ISO-datum (`YYYY-MM-DD`)** | `^\d{4}-(0[1-9]\|1[0-2])-(0[1-9]\|[12]\d\|3[01])$` | `2026-12-07` |
| **Belgisch rijksregisternummer** | `^\d{2}\.\d{2}\.\d{2}-\d{3}\.\d{2}$` | `01.05.14-123.45` |
| **Eenvoudig e-mailadres** | `^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$` | `voornaam.naam@student.hogent.be` |
| **HoGent-vakcode** | `^[A-Z]{2,5}[0-9B]?$` | `PRGB`, `DW2`, `CLOUD` |
| **Dubbel opeenvolgend woord** | `\b(\w+)\s+\1\b` | `het het` |

### Gebruik in Linux (`grep -E`), C# en TypeScript

```bash
# Linux (POSIX Extended RegEx): vind alle regels die starten met een geldig IPv4-patroon
grep -E '^([0-9]{1,3}\.){3}[0-9]{1,3}\b' /var/log/apache2/access.log
```

```csharp
// C# (PRGB / PRG1)
using System.Text.RegularExpressions;

bool isGeldigePostcode = Regex.IsMatch("9000", @"^[1-9]\d{3}$");
```

```ts
// TypeScript (WEB2 / WEB3)
const postcodeRegex = /^[1-9]\d{3}$/;
const isGeldig: boolean = postcodeRegex.test('9000');
```
