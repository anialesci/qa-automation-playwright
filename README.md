# QA Automation – Playwright

Proyecto de automatización de pruebas end-to-end sobre [Sauce Demo](https://www.saucedemo.com/), desarrollado con Playwright y TypeScript.

## Tecnologías utilizadas

- [Playwright Test](https://playwright.dev/) (`@playwright/test`)
- TypeScript
- Node.js / npm
- Navegadores: Chromium, Firefox y WebKit

## Requisitos

- [Node.js](https://nodejs.org/) 20 o superior (incluye npm)

## Instalación

Instalar las dependencias del proyecto:

```bash
npm install
```

Instalar los navegadores de Playwright:

```bash
npx playwright install
```

## Ejecución de los tests

Ejecutar todos los tests en todos los navegadores:

```bash
npx playwright test
```

Ejecutar solo el sanity test en Chromium:

```bash
npx playwright test tests/sanity.spec.ts --project=chromium
```

Ejecutar solo los tests funcionales (preentrega 2):

```bash
npx playwright test tests/ejercicio2.spec.ts
```

Ejecutar los tests viendo el navegador:

```bash
npx playwright test tests/ejercicio2.spec.ts --headed --project=chromium
```

Ejecutar un único test por su nombre (cada test es independiente y se puede correr solo):

```bash
npx playwright test -g "agregar el producto mochila al carrito"
```

Ver el reporte HTML de la última ejecución:

```bash
npx playwright show-report
```

## Sanity Test

El archivo `tests/sanity.spec.ts` verifica que la página principal de Sauce Demo cargue correctamente:

1. Navega a la URL base configurada en `playwright.config.ts` (`baseURL`).
2. Valida que la página tenga un título no vacío.
3. Valida que el `body` de la página sea visible.
4. Valida que el botón de **Login** (`#login-button`) sea visible.

Si alguna de estas validaciones falla, el sitio no está disponible o no cargó bien, y no tiene sentido ejecutar el resto de las pruebas.

## Tests funcionales (preentrega 2)

Aplicación automatizada: **[Sauce Demo](https://www.saucedemo.com/)**, una tienda online de práctica con inicio de sesión, listado de productos y carrito.

El archivo `tests/ejercicio2.spec.ts` contiene 4 tests funcionales. Antes de cada test, un `test.beforeEach()` abre la página de login, así cada test arranca desde cero y no depende de los demás.

| # | Test | Tipo | Qué comprueba |
|---|------|------|---------------|
| 1 | Mostrar el formulario de login | Smoke | Los campos **Username** y **Password** son visibles y el botón **Login** está habilitado. |
| 2 | Iniciar sesión con datos válidos | Interacción exitosa | Con un usuario válido se llega a `inventory.html` y se muestra el título **Products**. |
| 3 | Error con contraseña incorrecta | Validación negativa | Se muestra el mensaje *"Username and password do not match"* y no se accede al inventario. |
| 4 | Agregar la mochila al carrito | Cambio de estado | Al agregar **Sauce Labs Backpack**, el botón cambia de **Add to cart** a **Remove** y el contador del carrito muestra **1**. |

### Buenas prácticas aplicadas

- **Locators semánticos:** `getByRole`, `getByPlaceholder`, `getByText` y `getByTestId`, en lugar de selectores CSS frágiles o XPath.
- **Assertions web-first:** `toBeVisible()`, `toBeEnabled()`, `toHaveURL()` y `toHaveText()`, que esperan automáticamente a que se cumpla la condición.
- **Sin pausas fijas:** no se usa `waitForTimeout()`.
- **Tests independientes:** cada test hace su propio login cuando lo necesita.

## Configuración y datos de prueba

En `playwright.config.ts`:

- `baseURL: 'https://www.saucedemo.com/'`: URL base de la aplicación.
- `testIdAttribute: 'data-test'`: Sauce Demo identifica sus elementos con el atributo `data-test` (no `data-testid`, que es el valor por defecto de Playwright), así que `getByTestId()` necesita esta configuración.
- Proyectos para **Chromium**, **Firefox** y **WebKit**.
- Captura de pantalla solo cuando un test falla.

Datos de prueba: se usa el usuario `standard_user`. Es un usuario público de demostración que Sauce Demo muestra en su propia página de login; no es una credencial real ni sensible. No se necesitan variables de entorno ni cuentas propias.
