import React from 'react';
import { View, type ViewProps } from 'react-native';

/**
 * Sustituto ligero del UIIcon de Gluestack para ranuras internas (Button/Input).
 * Evita importar `react-native-svg` vía `@gluestack-ui/core/icon/creator`.
 */
export type GluestackSlotIconProps = ViewProps & {
  states?: object;
  className?: string;
  classNameColor?: string;
  /** Prop de iconos Gluestack; no se aplica a `View`. */
  size?: number | string;
  fill?: string;
  stroke?: string;
  color?: string;
  as?: React.ElementType;
};

export const GluestackSlotIcon = React.forwardRef<View, GluestackSlotIconProps>(
  function GluestackSlotIcon(
    {
      states: _states,
      classNameColor: _classNameColor,
      size: _size,
      fill: _fill,
      stroke: _stroke,
      color: _color,
      as: _as,
      ...props
    },
    ref
  ) {
    return <View ref={ref} collapsable={false} {...props} />;
  }
);

GluestackSlotIcon.displayName = 'GluestackSlotIcon';
