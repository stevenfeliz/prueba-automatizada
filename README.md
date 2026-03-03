# Prueba Técnica - Devsu (Playwright E2E & API)

Este proyecto contiene una suite de pruebas automatizadas para la plataforma **Demoblaze**, cubriendo tanto flujos de interfaz de usuario (E2E) como validaciones de interfaz de programación de aplicaciones (API).

## 🚀 Tecnologías Utilizadas

- **Playwright**: Framework principal para la automatización de pruebas E2E y API.
- **TypeScript**: Lenguaje de programación para asegurar tipado fuerte y mejor integración con el IDE.
- **Allure Report**: Generación de reportes detallados y visuales con capturas de pantalla integradas.

## 📁 Estructura del Proyecto

- `tests/`: Contiene los archivos de prueba.
  - `compra-e2e.spec.ts`: Flujo completo de compra (Agregar 2 productos, carrito y checkout).
  - `api-auth.spec.ts`: Pruebas de API para Signup y Login (casos de éxito y error).
- `playwright.config.ts`: Configuración global de Playwright.
- `tsconfig.json`: Configuración de TypeScript.

## 🛠️ Instalación

1. Clonar el repositorio.
2. Instalar las dependencias de Node.js:
   ```bash
   npm install
   ```
3. Instalar los navegadores de Playwright:
   ```bash
   npx playwright install
   ```

## 🏃 Ejecución de Pruebas

### Ejecutar todas las pruebas
```bash
npx playwright test
```

### Ejecutar con encabezado (UI Mode)
```bash
npx playwright test --ui
```

### Ejecutar una prueba específica
```bash
npx playwright test tests/compra-e2e.spec.ts
```

## 📊 Reportes con Allure

El proyecto está configurado para generar reportes Allure automáticamente.

1. **Generar y abrir el reporte:**
   ```bash
   npm run generate-allure
   ```
   *Este comando genera el folder `allure-report` a partir de `allure-results` y lo abre en el navegador.*

2. **Servir el reporte directamente:**
   ```bash
   npm run allure-server
   ```

---
*Desarrollado como parte de la prueba técnica para Devsu.*
