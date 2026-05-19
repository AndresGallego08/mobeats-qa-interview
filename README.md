# Mobeats — Ejercicio Técnico QA Automation

¡Bienvenido/a! Este repositorio es el escenario sobre el que vamos a trabajar durante la entrevista técnica. Está diseñado para que puedas mostrar cómo razonás, cómo automatizás y cómo resolvés problemas reales — no para evaluar si memorizaste la API de Playwright.

---

## Contexto

Imaginá que acabás de entrar al equipo de QA de un cliente de Mobeats. Tu compañero/a anterior dejó este pequeño suite de tests automatizados sobre **SauceDemo** ([saucedemo.com](https://www.saucedemo.com/)), que es la app que estamos validando. El suite tiene algunas cosas que andan bien y otras que claramente no. Tu misión es entender qué hay, dejarlo en mejor estado, y agregar un test nuevo.

---

## Reglas del ejercicio

- 🗣️ **Pensá en voz alta.** No hay penalización por equivocarse; sí queremos escuchar cómo razonás. Si una decisión te resulta obvia, decila igual: a nosotros nos importa el "por qué".
- 🤖 **Podés usar IA.** Cursor, Copilot, ChatGPT, Claude, lo que uses normalmente. Pero esperamos que entiendas lo que pegás. Vamos a preguntarte sobre cualquier línea de código que aparezca.
- ❓ **Preguntá lo que necesites.** Si algo no está claro, si necesitás que repitamos un requisito, o si querés validar una decisión, dale.
- ⏱️ **No corras.** Es mejor avanzar bien tres tareas que terminar las cuatro a las apuradas.
- 🌐 **Internet permitido.** Documentación de Playwright, Stack Overflow, lo que uses en tu día a día.

---

## Stack

- **Playwright** (TypeScript)
- **Node.js** 18+
- **Sitio bajo prueba:** https://www.saucedemo.com/

---

## Setup

```bash
# 1. Instalar dependencias
npm install

# 2. Instalar el navegador de Playwright (solo Chromium para este ejercicio)
npx playwright install chromium

# 3. Correr el suite completo
npm test

# Opcional pero recomendado:
npm run test:ui          # Modo UI interactivo de Playwright
npm run report           # Ver el último reporte HTML
```

Si todo está bien instalado, al correr `npm test` deberías ver salida de Playwright ejecutando 5 tests.

---

## Estructura del repo

```
.
├── pages/
│   └── LoginPage.ts            # Page object existente
├── tests/
│   ├── 01-login.spec.ts
│   ├── 02-login-invalid.spec.ts
│   ├── 03-add-to-cart.spec.ts
│   ├── 04-product-sort.spec.ts
│   ├── 05-checkout.spec.ts
│   ├── 06-cart-validation.spec.ts
│   └── 07-cart-removal.spec.ts
├── playwright.config.ts
├── package.json
└── README.md
```

---

## Las tareas

### 🔎 Tarea 1 — Triage del suite *(~10-15 min)*

Corré el suite tal como está. Después contanos:

- ¿Cuántos tests pasan, cuántos fallan?
- De los que fallan, ¿es un bug del sistema bajo prueba o un bug del test?
- De los que pasan, ¿confiarías en todos por igual? ¿O hay alguno que te genere dudas?
- Si tuvieras que priorizar qué arreglar primero, ¿qué ordenarías y por qué?

> 💡 Tip: el modo UI (`npm run test:ui`) y el trace viewer pueden ayudarte mucho acá.

---

### 🔧 Tarea 2 — Arreglar los tests que fallan *(~20-25 min)*

Identificá la causa raíz de cada falla y proponé soluciones. Para cada uno queremos que nos cuentes:

- ¿Cuál era el problema?
- ¿Por qué tu fix es mejor que el original?
- ¿Cómo prevenís que vuelva a romperse?

---

### ⚡ Tarea 3 — Estabilizar el test inestable *(~15 min)*

Hay un test que es flaky: aunque pase en verde la mayoría de las veces, su código tiene un patrón que lo hace poco confiable.

- Identificá qué lo hace inestable.
- Reescribilo siguiendo buenas prácticas.
- Explicanos qué patrón evitaste y qué patrón usaste en su lugar.

> 💡 No te confíes del verde. La flakiness se detecta leyendo, no esperando que falle.

---

### 🔬 Tarea 4 — Code review crítico *(~10-15 min)*

Uno de los tests del suite pasa en verde, pero al equipo le quedó la duda de si realmente está validando lo que dice validar. Identificá cuál es y contanos:

- ¿Qué problemas encontrás en sus assertions?
- ¿En qué escenarios pasaría aunque haya un bug real en la aplicación?
- ¿Cómo lo reescribirías para que sea una validación confiable?

---

### ✨ Tarea 5 — Escribir tests nuevos *(~30-40 min)*

Implementá **al menos 2 de las siguientes user stories** (la tercera es bonus si te alcanza el tiempo). Tenés libertad total sobre cómo estructurar los tests: page objects, fixtures, helpers, lo que consideres apropiado. Te pedimos que justifiques las decisiones de diseño.

---

**User Story 1 — Flujo completo de compra**

> Como usuario logueado en SauceDemo, quiero agregar al carrito la **Sauce Labs Backpack** y la **Sauce Labs Bike Light**, eliminar la Backpack desde la página del carrito, y completar la compra. Espero ver el mensaje de confirmación "Thank you for your order!" al finalizar.

Criterios de aceptación:
- El test debe correr de forma independiente (no depende de ningún otro).
- Debe verificar que después de eliminar la Backpack, queda exactamente 1 ítem en el carrito.
- Debe completar el checkout y validar el mensaje de éxito.

---

**User Story 2 — Validaciones de error en el checkout**

> Como QA, quiero validar que el formulario de checkout no permite continuar cuando faltan campos obligatorios. Si el usuario deja vacío el **First Name**, el **Last Name**, o el **Postal Code**, debe ver un mensaje de error claro indicando cuál campo falta.

Criterios de aceptación:
- Cubrir los tres escenarios (uno por campo faltante).
- Validar el texto específico del mensaje de error en cada caso.
- Si lo considerás apropiado, usá un patrón parametrizado para no repetir código.

---

**User Story 3 — Comportamiento del login con diferentes tipos de usuarios**

> Como QA, quiero validar que el sistema reacciona correctamente al login según el tipo de usuario:
> - `standard_user` + `secret_sauce` → ingresa exitosamente al inventario
> - `locked_out_user` + `secret_sauce` → recibe el mensaje "Epic sadface: Sorry, this user has been locked out."
> - Cualquier usuario inexistente → recibe el mensaje "Epic sadface: Username and password do not match any user in this service"

Criterios de aceptación:
- Implementalo como **un test parametrizado** (data-driven), no como tres tests separados.
- Justificá la elección del patrón.

---

### 💭 Tarea 6 — Conversación final *(~5-10 min)*

Vamos a charlar sobre tu trabajo. Algunas preguntas que pueden surgir:

- Si tuvieras que correr este suite en CI con 8 workers en paralelo mañana, ¿qué cambiarías?
- ¿Cuándo NO usás IA en tu trabajo de QA?
- Si este suite tuviera 200 tests y tardara 45 minutos, ¿por dónde empezarías a optimizar?

---

## Tips para aprovechar el ejercicio

- **Leé antes de tocar.** Entender el repo antes de modificarlo te va a ahorrar tiempo.
- **Una cosa a la vez.** Cambiar cinco cosas y correr el test no es debugging, es adivinación.
- **Usá las herramientas.** El trace viewer de Playwright es oro puro. Si nunca lo usaste, probalo.
- **Comentanos tus hipótesis.** "Creo que esto falla porque X, voy a verificar haciendo Y" es muchísimo más valioso que un fix correcto sin explicación.

---

## ¿Qué evaluamos?

No buscamos respuestas perfectas. Buscamos:

| Buscamos | No buscamos |
|---|---|
| Criterio técnico | Memoria sintáctica |
| Razonamiento en voz alta | Silencio mientras codeás |
| Uso crítico de IA | Copy-paste sin entender |
| Tests determinísticos | "Anda en mi máquina" |
| Trade-offs articulados | Soluciones sin justificación |
| Curiosidad para preguntar | Asumir requisitos |

---

¡Éxitos! Estamos para acompañarte durante el ejercicio. Si en algún momento te trabás, decilo: la idea es que tengas la mejor experiencia posible.

— Equipo de Hiring, Mobeats
