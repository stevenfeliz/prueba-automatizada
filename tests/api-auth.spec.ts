import { test, expect, APIResponse } from '@playwright/test';

const baseURL: string = 'https://api.demoblaze.com';

test.describe('API Autenticación Demoblaze', () => {

    const randomUser: string = `user_${Date.now()}`;
    const password: string = '123456';

    test.describe.configure({ mode: 'serial' });

    test('Signup - Crear nuevo usuario', async ({ request }) => {

        const response: APIResponse = await request.post(`${baseURL}/signup`, {
            data: {
                username: randomUser,
                password: password
            }
        });

        const body: string = await response.text();
        console.log('Signup OK Response:', body);

        expect(response.status()).toBe(200);
    });

    test('Signup - Usuario ya existe', async ({ request }) => {

        const response: APIResponse = await request.post(`${baseURL}/signup`, {
            data: {
                username: randomUser,
                password: password
            }
        });

        const body: string = await response.text();
        console.log('Signup Duplicate Response:', body);

        expect(response.status()).toBe(200);
        expect(body).toContain('This user already exist.');
    });

    test('Login - Credenciales correctas', async ({ request }) => {

        const response: APIResponse = await request.post(`${baseURL}/login`, {
            data: {
                username: randomUser,
                password: password
            }
        });

        const body: string = await response.text();
        console.log('Login OK Response:', body);

        expect(response.status()).toBe(200);
        expect(body).toContain('Auth_token');
    });

    test('Login - Password incorrecto', async ({ request }) => {

        const response: APIResponse = await request.post(`${baseURL}/login`, {
            data: {
                username: randomUser,
                password: 'wrongpass'
            }
        });

        const body: string = await response.text();
        console.log('Login Fail Response:', body);

        expect(response.status()).toBe(200);
        expect(body).toContain('Wrong password.');
    });

});