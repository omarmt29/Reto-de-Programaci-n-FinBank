# FinBankApp

App demo de banca móvil con **Expo SDK 54**, **React Native 0.81**, **Expo Router 6**, **NativeWind 4** y **Gluestack UI**. Los datos viven en **`data/mock/db.json`** y se sirven con **json-server** (API REST local). La sesión se guarda en **AsyncStorage**.

## Requisitos

- **Node.js** (LTS recomendado, p. ej. 20.x o 22.x)
- **npm** (incluido con Node) o **yarn** / **pnpm**
- Para dispositivo físico o emulador:
  - **Android**: [Android Studio](https://developer.android.com/studio) (emulador y/o herramientas de build)
  - **iOS** (solo macOS): Xcode y simulador

Opcional: app **Expo Go** en el teléfono para desarrollo rápido con `expo start`.

---

## Instalación

```bash
cd FinBankApp
npm install
```

> Si usas otro gestor de paquetes, usa el comando equivalente (`yarn`, `pnpm install`, etc.).

---

## Ejecución local completa (recomendado para probar la app)

La aplicación **necesita el mock API** para iniciar sesión, cargar cuentas, movimientos y **registrar transferencias** (POST / PATCH en `db.json`). Usa **dos terminales** en la raíz del proyecto.

### 1. Terminal A — API mock (json-server)

```bash
npm run api
```

- Sirve `data/mock/db.json` en el puerto **3002**.
- `--host 0.0.0.0` permite que **móviles en la misma Wi‑Fi** llamen a tu PC (no solo `localhost`).

Comprueba en el navegador del PC: [http://localhost:3002/credentials](http://localhost:3002/credentials) (deberías ver JSON).

**Firewall (Windows):** si el móvil no llega a la API, permite conexiones **entrantes TCP 3002** en red privada o prueba temporalmente el firewall para descartarlo.

### 2. Terminal B — Expo (app)

```bash
npm start
```

Desde el menú de Expo puedes abrir **Android**, **iOS**, **Web** o escanear el QR con **Expo Go**.

| Plataforma | Cómo suele resolverse la API |
|------------|------------------------------|
| **Web** (mismo PC) | `http://localhost:3002` |
| **iOS Simulator** (mismo PC) | `http://localhost:3002` |
| **Emulador Android** | `http://10.0.2.2:3002` (valor por defecto en la app) |
| **Celular físico** (Expo Go) | Debes apuntar a la **IPv4 de tu PC** en la Wi‑Fi (no uses `localhost` en el teléfono). |

#### Celular físico: variable `EXPO_PUBLIC_API_URL`

1. En Windows: `ipconfig` → anota la **IPv4** del adaptador **Wi‑Fi** (ej. `192.168.1.10`).
2. Copia `.env.example` a `.env` y ajusta:

   ```env
   EXPO_PUBLIC_API_URL=http://192.168.1.10:3002
   ```

3. **Reinicia** Expo (`Ctrl+C` y `npm start` de nuevo) tras cambiar `.env`.

4. Prueba en el **navegador del móvil**: `http://TU_IP:3002/credentials`. Si no carga, revisa Wi‑Fi, firewall o que `npm run api` siga en marcha.

### 3. Caché de Metro (si algo falla al bundlear)

```bash
npx expo start --clear
```

---

## Cuenta de demostración

En la pantalla de login:

- **Correo:** `maria@finbank.demo`
- **Contraseña:** `finbank`

Los valores coinciden con `data/mock/db.json` → colección `credentials`. Las constantes de ayuda en login se derivan del mismo mock importado en `contexts/auth-context.tsx`.

---

## Otros scripts

```bash
npm run lint
```

Ejecuta el lint configurado por Expo (`eslint-config-expo`).

---

## Estructura relevante

- `app/` — rutas y layouts (**Expo Router** file-based)
- `components/` — UI compartida (Gluestack, tarjetas, transacciones, analíticas, transferencias)
- `contexts/auth-context.tsx` — sesión, carga de datos vía API y `refetch`
- `lib/finbank-api.ts` — cliente del mock (login, dashboard, transferencias POST/PATCH)
- `data/mock/db.json` — fuente de verdad para **json-server**
- `.env.example` — plantilla para `EXPO_PUBLIC_API_URL` en dispositivo físico
- `metro.config.js` — incluye ajuste de resolución para `@react-native-community/datetimepicker` en Windows/Android
- `constants/theme.ts` — colores y clases de tema para navegación y tarjetas
- `global.css` + `tailwind.config.js` + **NativeWind** — estilos Tailwind en RN

---

## Builds de producción

Para generar binarios o publicar en tiendas, usa **[EAS Build](https://docs.expo.dev/build/introduction/)** u otro flujo definido en tu cuenta Expo. Este README se centra en **desarrollo y prueba local** con mock API.

---

## Notas

- El proyecto tiene **rutas tipadas** (`experiments.typedRoutes` en `app.json`).
- Las **transferencias** desde la pestaña correspondiente escriben en el mock (`POST /transactions`, `PATCH /accounts/...`); el archivo `db.json` se actualiza mientras `npm run api` está en ejecución.
