---
type: begrip
slug: "view"
titel: "View"
beginletter: "V"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Gevorderd (C#)"]
tags: ["views", "veiligheid", "virtuele-tabellen"]
---

# View

Een view is een opgeslagen SQL-query die functioneert als een virtuele tabel. Een view slaat zelf geen gegevens op en neemt geen extra schijfruimte in; telkens wanneer de view wordt geraadpleegd, wordt de onderliggende query opnieuw uitgevoerd. Views worden ingezet om complexe queries te abstraheren en om gevoelige gegevens (zoals lonen) af te schermen door enkel specifieke kolommen vrij te geven aan gebruikers.

### Over de vakken heen
In **Softwareontwerp** en **C#** is een view vergelijkbaar met een ViewModel of Data Transfer Object (DTO) dat enkel de benodigde velden exposeert aan de UI of externe clients, zonder de volledige domeinentiteit bloot te stellen.

### Codevoorbeeld
```sql
CREATE OR REPLACE VIEW vw_employees_basis AS
SELECT employee_id, first_name, last_name, email, job_id, department_id
FROM employees;

-- Raadplegen:
-- SELECT * FROM vw_employees_basis;
```
