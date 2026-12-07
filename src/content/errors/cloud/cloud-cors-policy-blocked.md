---
type: error
slug: "cloud-cors-policy-blocked"
foutcode: "Access to fetch at '...' from origin '...' has been blocked by CORS policy"
titel: "Cross-Origin Resource Sharing blokkade"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_begrippen: ["app-service", "middleware", "blob-storage"]
tags: ["cors", "browser", "security", "api"]
---

# Access to fetch at '...' from origin '...' has been blocked by CORS policy

### Waarom gebeurt dit?
Een front-end (bijvoorbeeld een static site gehost op Azure Blob Storage `$web` of lokaal via Vite/React) probeert via JavaScript een API aan te roepen op een ander domein. De browser blokkeert dit verzoek omdat de back-end API geen `Access-Control-Allow-Origin`-header terugstuurt die de oorsprong van de front-end toestaat.

### Hoe los je het meteen op?
1. Voeg CORS-services toe aan de Dependency Injection container in `Program.cs`.
2. Activeer `app.UseCors()` in de middleware-pipeline **vóór** `app.UseAuthorization()`.
3. Voeg bij deployment naar Azure App Service de front-end URL toe onder de blade **CORS** in het Azure Portal.

```csharp
// ❌ FOUT: Geen CORS geconfigureerd of UseCors na UseAuthorization geplaatst
app.UseRouting();
app.UseAuthorization();
app.UseCors(); // Te laat in de pipeline!

// ✅ GOED: Beleid registreren en op de juiste positie activeren
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
        policy.WithOrigins("https://shipitstorage.z6.web.core.windows.net", "http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();
app.UseRouting();
app.UseCors("AllowFrontend"); // Vóór Authentication & Authorization
app.UseAuthentication();
app.UseAuthorization();
```
