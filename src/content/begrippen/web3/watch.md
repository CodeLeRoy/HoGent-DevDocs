---
type: begrip
slug: "watch"
titel: "Watch (React Hook Form)"
beginletter: "W"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Web 2", "C# (MVVM)"]
tags: ["react-hook-form", "formulieren", "reactiviteit"]
---

# Watch (React Hook Form)

`watch` is een functie uit `useForm` waarmee je specifieke formuliervelden subscribe-gebaseerd observeert om hun actuele invoerwaarde direct in de componentlogica te kunnen gebruiken. Dit is noodzakelijk wanneer de gebruikersinterface dynamisch moet reageren op een invoerveld, zoals het tonen van extra opties of het controleren of twee velden overeenkomen (bijvoorbeeld een wachtwoordbevestiging).

### Over de vakken heen
In **C# MVVM**-patronen is dit direct vergelijkbaar met een property-setter die een `RaisePropertyChanged()` afvuurt waarop andere berekende UI-elementen afhankelijk zijn.

### Codevoorbeeld
```typescript
const { register, watch } = useForm<RegisterFormValues>();
const passwordValue = watch('password');

// Gebruik van passwordValue om afhankelijke UI of validatie aan te sturen
return (
  <div>
    <input type="password" {...register('password')} />
    <input type="password" {...register('passwordConfirm')} />
    {passwordValue && <p>Wachtwoordlengte: {passwordValue.length}</p>}
  </div>
);
```
