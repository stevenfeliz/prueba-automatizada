import { test, expect } from '@playwright/test';
import { ContentType } from 'allure-js-commons';
import { allure } from 'allure-playwright';

test.describe('E2E Compra Demoblaze', () => {

    test('Flujo de compra Demoblaze', async ({ page }) => {

        const attachScreenshot = async (name: string) => {
            const screenshot = await page.screenshot({ fullPage: true });
            await allure.attachment(name, screenshot, ContentType.PNG);
        };

        await test.step('Navegar a la página de inicio', async () => {
            await page.goto('https://www.demoblaze.com/');
            await attachScreenshot('Home');
        });

        await test.step('Seleccionar producto 1', async () => {
            await page.click('text=Samsung galaxy s6');
            await attachScreenshot('Producto 1 - Detalle');
        });

        await test.step('Agregar producto 1 al carrito', async () => {
            page.once('dialog', dialog => dialog.accept());
            await page.click('text=Add to cart');
            await attachScreenshot('Producto 1 - Agregado');
        });

        await test.step('Volver a la página de inicio', async () => {
            await page.click('#nava');
            await attachScreenshot('Volver Home');
        });

        await test.step('Seleccionar producto 2', async () => {
            await page.click('text=Nokia lumia 1520');
            await attachScreenshot('Producto 2 - Detalle');
        });

        await test.step('Agregar producto 2 al carrito', async () => {
            page.once('dialog', dialog => dialog.accept());
            await page.click('text=Add to cart');
            await attachScreenshot('Producto 2 - Agregado');
        });

        await test.step('Ir al carrito', async () => {
            await page.click("//a[contains(text(),'Cart')]");
            await attachScreenshot('Carrito');
        });

        await test.step('Verificar productos en el carrito', async () => {
            await expect(page.locator('tbody tr')).toHaveCount(2);
            await attachScreenshot('Validación Carrito');
        });

        await test.step('Abrir modal de compra', async () => {
            await page.click("//button[contains(text(),'Place Order')]");
            await attachScreenshot('Modal Compra');
        });

        await test.step('Llenar formulario de compra', async () => {
            await page.fill('#name', 'Steven');
            await page.fill('#country', 'Dominican Republic');
            await page.fill('#city', 'Santo Domingo');
            await page.fill('#card', '123456789');
            await page.fill('#month', '12');
            await page.fill('#year', '2026');
            await attachScreenshot('Formulario Completo');
        });

        await test.step('Confirmar compra', async () => {
            await page.click('text=Purchase');
            await attachScreenshot('Compra Realizada');
        });

        await test.step('Validar confirmación', async () => {
            await expect(page.locator('.sweet-alert'))
                .toContainText('Thank you for your purchase');
            await attachScreenshot('Confirmación');
        });

    });

});
