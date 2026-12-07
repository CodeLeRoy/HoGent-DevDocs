---
type: error
slug: "cloud-middleware-order-exception"
foutcode: "System.InvalidOperationException: Middleware order execution failure"
titel: "Verkeerde middleware-volgorde in Program.cs"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_begrippen: ["middleware", "authenticatie", "autorisatie"]
tags: ["aspnet-core", "pipeline", "routing"]
---

# System.InvalidOperationException: Middleware order execution failure

### Waarom gebeurt dit?
In ASP.NET Core bepaalt de volgorde waarin middleware in `Program.cs` wordt geregistreerd hoe een HTTP-request binnenkomt en terugkeert. Een klassieke examenvalkuil is het plaatsen van `app.UseAuthorization()` **vóór** `app.UseAuthentication()`. Hierdoor controleert de autorisatielaag de rechten voordat de identiteit van de tokenhouder is vastgesteld, waardoor geauthenticeerde gebruikers alsnog anoniem worden behandeld.

### Hoe los je het meteen op?
Hanteer altijd de standaardvolgorde van ASP.NET Core:
1. Error handling / Developer Exception Page
2. HTTPS Redirection
3. Routing (`UseRouting`)
4. CORS (`UseCors`)
5. Authenticatie (`UseAuthentication`)
6. Autorisatie (`UseAuthorization`)
7. Endpoints (`MapControllers`, `MapScalarApiReference`)

```csharp
// ❌ FOUT: Autorisatie aanroepen vóór Authenticatie
app.UseRouting();
app.UseAuthorization();
app.UseAuthentication(); // Gebruiker is nog niet geïdentificeerd tijdens autorisatie!

// ✅ GOED: Eerst wie ben je (Authentication), dan wat mag je (Authorization)
app.UseRouting();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
```
