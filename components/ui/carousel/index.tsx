import React, { useMemo } from 'react';
import { ScrollView, View, type ViewProps, useWindowDimensions } from 'react-native';

/** Alineado con `ScreenContent` (`px-5` ≈ 20px por lado). */
const CONTENT_HORIZONTAL_INSET = 40;

export type CarouselRenderItemInfo<T> = {
  item: T;
  index: number;
};

export type CarouselProps<T> = {
  data: T[];
  renderItem: (info: CarouselRenderItemInfo<T>) => React.ReactNode;
  keyExtractor?: (item: T, index: number) => string;
  /** Espacio entre slides (px). */
  gap?: number;
  className?: string;
  style?: ViewProps['style'];
};

function defaultKeyExtractor<T>(item: T, index: number): string {
  if (item != null && typeof item === 'object' && 'id' in item) {
    return String((item as { id: string | number }).id);
  }
  return String(index);
}

/**
 * Carrusel horizontal con snap, pensado para usarse dentro de un `ScrollView` vertical
 * (usa `ScrollView` horizontal + `nestedScrollEnabled`, no `FlatList` anidada).
 */
export function Carousel<T>({
  data,
  renderItem,
  keyExtractor = defaultKeyExtractor,
  gap = 12,
  className,
  style,
}: CarouselProps<T>) {
  const { width: windowWidth } = useWindowDimensions();

  const { slideWidth, snapInterval } = useMemo(() => {
    const w = Math.max(200, windowWidth - CONTENT_HORIZONTAL_INSET);
    return {
      slideWidth: w,
      snapInterval: w + gap,
    };
  }, [windowWidth, gap]);

  if (data.length === 0) {
    return null;
  }

  return (
    <View className={className} style={style}>
      <ScrollView
        horizontal
        nestedScrollEnabled
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={snapInterval}
        snapToAlignment="start"
        disableIntervalMomentum
        contentContainerStyle={{
          gap,
          paddingRight: CONTENT_HORIZONTAL_INSET / 2,
        }}>
        {data.map((item, index) => (
          <View key={keyExtractor(item, index)} style={{ width: slideWidth }}>
            {renderItem({ item, index })}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
