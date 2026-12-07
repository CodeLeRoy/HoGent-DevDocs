---
type: begrip
slug: "explain-analyze"
titel: "EXPLAIN ANALYZE"
beginletter: "E"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Besturingssystemen"]
tags: ["indexen", "performantie", "optimalisatie"]
---

# EXPLAIN ANALYZE

`EXPLAIN ANALYZE` is een diagnostisch commando in MySQL waarmee je een query effectief uitvoert en een gedetailleerd uitvoeringsplan met tijdmetingen ontvangt. Het rapport toont onder andere of MySQL een snelle index lookup gebruikt dan wel een trage volledige tabelscan (`Table scan`) moet uitvoeren. Hierdoor kunnen ontwikkelaars query-knelpunten opsporen en indexen doelgericht valideren.

### Over de vakken heen
In **Softwareontwerp** en softwaretesting komt dit overeen met profilering (profiling) en benchmarking om prestatieproblemen in algoritmes wetenschappelijk te analyseren.

### Codevoorbeeld
```sql
EXPLAIN ANALYZE 
SELECT code, name 
FROM products 
WHERE code = 'ZEEVT1200PDQ';
```
