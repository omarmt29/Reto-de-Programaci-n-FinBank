import { Platform } from 'react-native';

/** Emulador Android → máquina host. Dispositivo físico: usa EXPO_PUBLIC_API_URL. */
const DEFAULT_ANDROID_EMULATOR = 'http://10.0.2.2:3002';
const DEFAULT_LOCAL = 'http://localhost:3002';

/**
 * En celular físico define en `.env`:
 * EXPO_PUBLIC_API_URL=http://<IPv4-de-tu-PC-en-WiFi>:3002
 * (misma URL que probaste en el navegador del móvil). Reinicia Expo tras cambiar `.env`.
 */
export function getApiBaseUrl(): string {
  const fromEnv = process.env.EXPO_PUBLIC_API_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, '');

  if (Platform.OS === 'android') return DEFAULT_ANDROID_EMULATOR;
  return DEFAULT_LOCAL;
}
