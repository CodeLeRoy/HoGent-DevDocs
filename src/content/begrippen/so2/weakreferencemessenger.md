---
type: begrip
slug: "weakreferencemessenger"
titel: "WeakReferenceMessenger"
beginletter: "W"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["PRG1"]
tags: ["MAUI", "Messaging", "Ontkoppeling"]
---

# WeakReferenceMessenger

Een ontkoppeld publish/subscribe-berichtenmechanisme uit de `CommunityToolkit.Mvvm` waarmee verschillende ViewModels of componenten met elkaar kunnen communiceren zonder directe referenties naar elkaar te hebben. Omdat er zwakke referenties (weak references) worden gebruikt, voorkomt dit memory leaks.

### Over de vakken heen
Verving het verouderde `MessagingCenter` in Xamarin/MAUI. Het concept is analoog aan een Event Bus of message broker in microservices en frontend event emitters.

### Codevoorbeeld
```csharp
// 1. Bericht definitie
public record KasteelGewijzigdMessage(Kasteel Kasteel);

// 2. Ontvanger registreert zich
WeakReferenceMessenger.Default.Register<KasteelGewijzigdMessage>(this, (r, m) =>
{
    Console.WriteLine($"Kasteel {m.Kasteel.Naam} is aangepast!");
});

// 3. Zender stuurt bericht uit
WeakReferenceMessenger.Default.Send(new KasteelGewijzigdMessage(aangepastKasteel));
```
