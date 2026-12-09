import { test, expect } from '@playwright/test';

// EJERCICIO 2 - SauceDemo (Pre-entrega 2).
// Datos para el login:
const USUARIO = 'standard_user';
const PASSWORD = 'secret_sauce';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
});

test('primer test: mostrar el formulario de login', async ({ page }) => {
  
  //valida que username y password son visibles
  await expect(page.getByPlaceholder('Username')).toBeVisible();
  await expect(page.getByPlaceholder('Password')).toBeVisible();
  //valida que el boton Login este habilitado
  await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();
});

test('segundo test: inicia sesión con datos válidos', async ({ page }) => {
  //ingresar valores validos en Usuario y Password
  await page.getByPlaceholder('Username').fill(USUARIO);
  await page.getByPlaceholder('Password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
//valida que la url es la correcta y que muestra el texto "Products"
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products')).toBeVisible();

});

test('tercer test: validar error al intentar loguearse con contraseña incorrecta', async ({ page }) => {
//ingresar datos de usuario valido y password incorrecto y hacer click en el boton Login
  await page.getByPlaceholder('Username').fill(USUARIO);
  await page.getByPlaceholder('Password').fill('clave_incorrecta');
  await page.getByRole('button', { name: 'Login' }).click();

  //validar que se muestra el error correcto y que no haya ido a la pagina de inventario
  await expect(page.getByText(/Username and password do not match/)).toBeVisible();
  await expect(page).not.toHaveURL(/inventory\.html/);
});

test('cuarto test: agregar el producto mochila al carrito', async ({ page }) => {

//loguearse con un usuario valido
  await page.getByPlaceholder('Username').fill(USUARIO);
  await page.getByPlaceholder('Password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
 //buscar el producto Sauce Labs Backpack y hacer click en el boton Add to cart
  const mochila = page
    .getByTestId('inventory-item')
    .filter({ hasText: 'Sauce Labs Backpack' });
  await mochila.getByRole('button', { name: 'Add to cart' }).click();

  //verificar que el boton add to cart fue reemplazado por el boton Remove 
  // y que hay un producto en el carrito
  await expect(mochila.getByRole('button', { name: 'Remove' })).toBeVisible();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
});