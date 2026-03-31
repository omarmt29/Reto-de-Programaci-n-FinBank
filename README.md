# FinBankApp

App demo de banca móvil con **Expo SDK 54**, **React Native 0.81**, **Expo Router 6**, **NativeWind 4** y **Gluestack UI**. Los datos son simulados (`data/mock/finbank-user.json`) y la sesión se guarda en `AsyncStorage`.

## Requisitos

- **Node.js** (LTS recomendado, p. ej. 20.x o 22.x)
- **npm** (incluido con Node) o **yarn** / **pnpm**
- Para dispositivo físico o emulador:
  - **Android**: [Android Studio](https://developer.android.com/studio) (emulador y/o herramientas de build)
  - **iOS** (solo macOS): Xcode y simulador

Opcional: app **Expo Go** en el teléfono para desarrollo rápido con `expo start`.

## Instalación

Clona el repositorio y en la raíz del proyecto:

```bash
cd FinBankApp
npm install
```

> Si usas otro gestor de paquetes, instala dependencias con el comando equivalente (`yarn`, `pnpm install`, etc.).

## Ejecución en desarrollo

Arranca el servidor de desarrollo de Expo:

```bash
npm start
```

Desde la terminal interactiva de Expo (o el menú en el navegador) puedes elegir plataforma, o ejecutar directamente:

| Plataforma | Comando |
|------------|---------|
| Android (emulador o dispositivo con depuración USB) | `npm run android` |
| iOS (simulador, solo macOS) | `npm run ios` |
| Web | `npm run web` |

- Escanea el QR con **Expo Go** (Android/iOS) cuando uses `npm start` sin `--android` / `--ios`.
- En **web**, algunas animaciones o detalles pueden diferir del build nativo.

## Cuenta de demostración

Tras abrir la pantalla de login:

- **Correo:** `maria@finbank.demo`  
- **Contraseña:** `finbank`  

Los mismos valores están definidos en `data/mock/finbank-user.json` y exportados en `contexts/auth-context.tsx` como `DEMO_LOGIN_EMAIL` y `DEMO_LOGIN_PASSWORD`.

## Otros scripts

```bash
npm run lint
```

Ejecuta el lint configurado por Expo (`eslint-config-expo`).

## Estructura relevante

- `app/` — rutas y layouts (**Expo Router** file-based)
- `components/` — UI compartida (Gluestack, tarjetas, transacciones, analíticas)
- `contexts/auth-context.tsx` — sesión y datos mock
- `constants/theme.ts` — colores y clases de tema para navegación y tarjetas
- `global.css` + `tailwind.config.js` + `nativewind` — estilos Tailwind en RN

## Builds de producción

Para generar binarios o tiendas, usa **[EAS Build](https://docs.expo.dev/build/introduction/)** o el flujo de build que definas en tu cuenta Expo. Este README cubre solo instalación y desarrollo local.

## Notas

- El proyecto tiene **rutas tipadas** (`experiments.typedRoutes` en `app.json`).
- Si algo falla con caché de Metro: `npx expo start -c`.
