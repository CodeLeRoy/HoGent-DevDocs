---
type: begrip
slug: "grid-wpf"
titel: "Grid (WPF)"
beginletter: "G"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["WPF", "Web Development (CSS Grid)"]
tags: ["wpf", "xaml", "layout", "grid"]
---

# Grid (WPF)

*Het `Grid` is het meest veelzijdige layoutpaneel in WPF en organiseert child-elementen in flexibele rijen en kolommen. Ontwikkelaars bepalen de structuur met `RowDefinitions` en `ColumnDefinitions`, waarbij breedtes en hoogtes vast, automatisch (`Auto`) of relatief (`*`) ingesteld kunnen worden. Omdat een WPF-venster slechts één hoofdelement mag bevatten, wordt het `Grid` vrijwel altijd als hoofdcontainer gebruikt.*

### Over de vakken heen
In **HTML/CSS** werkt het WPF Grid analoog aan **CSS Grid Layout** (`display: grid`), waarbij items gepositioneerd worden via rasterlijnen en fractie-eenheden (`fr` vs. `*`).

### Codevoorbeeld
```html
<Grid>
    <Grid.ColumnDefinitions>
        <ColumnDefinition Width="Auto" />
        <ColumnDefinition Width="*" />
    </Grid.ColumnDefinitions>
    <Label Grid.Column="0" Content="Naam:" />
    <TextBox Grid.Column="1" Margin="5" />
</Grid>
```
