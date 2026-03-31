/**
 * Colores para APIs de React Navigation / Expo que no usan tokens NativeWind.
 * Valores alineados con `components/ui/gluestack-ui-provider/config` (tema dark).
 */

export const Colors = {
  primary: 'rgb(61, 152, 238)',
  secondary: 'rgb(163, 163, 163)',
};

export const BackgroundColors = {
  primary: 'rgb(24, 24, 27)',
  secondary: 'rgb(39, 38, 37)',
};
  
export const NavigationColors = {
  tabBarActive: Colors.primary,
  tabBarInactive: Colors.secondary,
};

/**
 * Fondos sólidos con tokens Gluestack (válidos en React Native).
 * Bordes gruesos + `shadow-card-float` (tailwind.config) para relieve elegante.
 */
export const accountCardClass = {
  ahorros:
    'overflow-hidden rounded-2xl border-2 border-success-600 bg-success-500 p-[20px] shadow-card-float',
  corriente:
    'overflow-hidden rounded-2xl border-2 border-secondary-300 bg-secondary-600 p-[20px] shadow-card-float',
  default:
    'overflow-hidden rounded-2xl border-2 border-info-400 bg-info-700 p-[20px] shadow-card-float',
} as const;

export function getAccountCardClass(accountType: string): string {
  if (accountType === 'ahorros') return accountCardClass.ahorros;
  if (accountType === 'corriente') return accountCardClass.corriente;
  return accountCardClass.default;
}


/** Misma línea visual que las tarjetas del carousel (bloques de contenido). */
export const surfaceCardClass =
  'overflow-hidden rounded-2xl border border-outline-400/20 bg-secondary-100/20 p-[18px] shadow-card-float';
