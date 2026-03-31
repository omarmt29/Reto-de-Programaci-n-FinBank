import React, { useEffect } from 'react';
import { config } from './config';
import { BackgroundColors } from '@/constants/theme';
import {
  Platform,
  StyleSheet,
  View,
  ViewProps,
  type ViewStyle,
} from 'react-native';
import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { ToastProvider } from '@gluestack-ui/core/toast/creator';
import { useColorScheme } from 'nativewind';

export type ModeType = 'light' | 'dark' | 'system';

export function GluestackUIProvider({
  mode = 'light',
  ...props
}: {
  mode?: ModeType;
  children?: React.ReactNode;
  style?: ViewProps['style'];
}) {
  const { colorScheme, setColorScheme } = useColorScheme();

  useEffect(() => {
    setColorScheme(mode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const providerStyle = [
    config[colorScheme!],
    {
      flex: 1,
      backgroundColor: BackgroundColors.primary,
    },
    props.style,
  ];

  return (
    <View
      style={
        Platform.OS === 'web'
          ? (StyleSheet.flatten(providerStyle) as ViewStyle)
          : providerStyle
      }
    >
      <OverlayProvider>
        <ToastProvider>{props.children}</ToastProvider>
      </OverlayProvider>
    </View>
  );
}
