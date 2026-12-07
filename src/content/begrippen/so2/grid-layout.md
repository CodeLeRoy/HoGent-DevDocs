---
type: begrip
slug: "grid-layout"
titel: "Grid (MAUI Layout)"
beginletter: "G"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["HTML/JS/TS", "C#", "PRG1"]
tags: ["MAUI", "UI", "XAML"]
---

# Grid (MAUI Layout)

Een layout-container in .NET MAUI waarmee UI-elementen geordend kunnen worden in rijen en kolommen. De afmetingen van rijen en kolommen kunnen worden ingesteld op een vaste waarde, automatisch op inhoud (`Auto`), of proportioneel aan de beschikbare ruimte met ster-notatie (`*`).

### Over de vakken heen
Dit concept is identiek aan **CSS Grid** in webdesign (`grid-template-columns`, `grid-column`) en het **WPF Grid** in **PRG1**. Elementen worden via `Grid.Row` en `Grid.Column` op de gewenste positie geplaatst.

### Codevoorbeeld
```html
<Grid RowDefinitions="Auto, *" ColumnDefinitions="*, 2*">
    <Label Text="Titel" Grid.Row="0" Grid.ColumnSpan="2" />
    <Button Text="Annuleer" Grid.Row="1" Grid.Column="0" />
    <Button Text="Bevestig" Grid.Row="1" Grid.Column="1" />
</Grid>
```
