---
type: begrip
slug: "react-hook-form"
titel: "React Hook Form"
beginletter: "R"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Web 2", "UI/UX"]
tags: ["react", "formulieren", "performance", "state"]
---

# React Hook Form

React Hook Form is een performante formulierbibliotheek voor React die formulierstatussen beheert via unmanaged componenten en React refs in plaats van re-renders bij elke toetsaanslag. Met de hook `useForm` ontvang je functies zoals `register` om HTML-invoervelden te koppelen en `handleSubmit` om validatie uit te voeren vóór het submitten. Dit minimaliseert onnodige component-renders en vereenvoudigt complexe validatiescenario's.

### Over de vakken heen
In klassieke webframeworks (**Web 2** of vanilla JS) luisterde je handmatig naar `input`-events of las je `FormData` uit. In desktop UI-frameworks (**C# WPF**) is dit vergelijkbaar met data-binding en validatieregels (`INotifyDataErrorInfo`).

### Codevoorbeeld
```typescript
import { useForm } from 'react-hook-form';

interface LoginInput {
  email: string;
}

export const LoginForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginInput>();

  const onSubmit = (data: LoginInput) => {
    console.log('Inloggen met:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email', { required: 'E-mail is verplicht' })} />
      {errors.email && <p>{errors.email.message}</p>}
      <button type="submit">Verstuur</button>
    </form>
  );
};
```
