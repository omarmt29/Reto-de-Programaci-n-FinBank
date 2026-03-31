import { useMemo, type ReactNode } from 'react';
import { Platform, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets, type Edge } from 'react-native-safe-area-context';

import { Box } from '@/components/ui/box';
import { BackgroundColors } from '@/constants/theme';

type ScreenContentProps = {
  children: ReactNode;
  /**
   * Clases del contenedor interior (debajo del inset seguro).
   * Por defecto `px-5`; en login puedes pasar p. ej. `justify-center px-6`.
   */
  className?: string;
  /** Bordes con inset del sistema (notch, status bar, navigation bar, etc.). */
  edges?: Edge[];
  /**
   * Contenido a ancho completo (sin el `px-5` del contenido principal).
   * Útil para cabeceras / hero que deben llegar al borde horizontal.
   */
  fullBleedTop?: ReactNode;
};

/**
 * Contenedor común para pantallas. Usa insets nativos en `style` (no solo SafeAreaView)
 * para que Android edge-to-edge respete la barra de estado de forma fiable con NativeWind.
 */
export function ScreenContent({
  children,
  className = 'px-5',
  edges = ['top', 'left', 'right'],
  fullBleedTop,
}: ScreenContentProps) {
  const insets = useSafeAreaInsets();

  const safeAreaStyle = useMemo(() => {
    const top =
      edges.includes('top')
        ? Math.max(
            insets.top,
            Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) : 0
          )
        : 0;

    return {
      paddingTop: top,
      paddingBottom: edges.includes('bottom') ? insets.bottom : 0,
      paddingLeft: edges.includes('left') ? insets.left : 0,
      paddingRight: edges.includes('right') ? insets.right : 0,
    };
  }, [edges, insets.top, insets.bottom, insets.left, insets.right]);

  const rootStyle = [safeAreaStyle, { backgroundColor: BackgroundColors.primary }];

  return (
    <Box
      className="flex-1"
      style={
        Platform.OS === 'web' ? StyleSheet.flatten(rootStyle) : rootStyle
      }
    >
      {fullBleedTop}
      <Box
        className={`min-h-0 flex-1 ${fullBleedTop ? '' : 'pt-8'} ${className}`}>
        {children}
      </Box>
    </Box>
  );
}
