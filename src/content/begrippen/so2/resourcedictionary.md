---
type: begrip
slug: "resourcedictionary"
titel: "ResourceDictionary"
beginletter: "R"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["HTML/JS/TS"]
tags: ["MAUI", "XAML", "Styling"]
---

# ResourceDictionary

Een opslagplaats in XAML waarin herbruikbare visuele stijlen, kleuren, converters en templates worden gedefinieerd onder een unieke `x:Key`. Hierdoor kan een consistente lay-out over de hele applicatie heen worden gewaarborgd.

### Over de vakken heen
Komt direct overeen met een extern **CSS-stylesheet** waarin herbruikbare klassen en design-tokens (kleuren, lettergroottes) worden vastgelegd.

### Codevoorbeeld
```html
<ContentPage.Resources>
    <ResourceDictionary>
        <Color x:Key="PrimairKleur">#2B3A42</Color>
        <Style TargetType="Button">
            <Setter Property="BackgroundColor" Value="{StaticResource PrimairKleur}" />
            <Setter Property="TextColor" Value="White" />
        </Style>
    </ResourceDictionary>
</ContentPage.Resources>
```
