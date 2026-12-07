---
type: begrip
slug: "instructieset"
titel: "Instructieset (ISA)"
beginletter: "I"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Computerarchitectuur", "Programmeren Gevorderd"]
tags: ["cpu", "hardware", "x86", "arm"]
---

# Instructieset (ISA)

*Een instructieset (Instruction Set Architecture) is de complete verzameling machinecodes en opdrachten die een specifieke processor kan begrijpen en rechtstreeks op hardwareniveau kan uitvoeren. De twee dominante, onderling niet-compatibele architecturen vandaag zijn x86 (Intel/AMD) en ARM (Apple Silicon, Qualcomm).*

### Over de vakken heen
Wanneer je **C#** code compileert, vertaalt de compiler de broncode eerst naar Common Intermediate Language (CIL/bytecode). Pas bij uitvoering vertaalt de .NET Common Language Runtime (via de JIT-compiler) deze CIL naar de specifieke machinecode van de CPU-instructieset (x64 of ARM64).

### Codevoorbeeld
```plaintext
Intel/AMD (x86 / x86-64)  <── Niet compatibel met ──>  Apple Silicon / Qualcomm (ARM64)
```
