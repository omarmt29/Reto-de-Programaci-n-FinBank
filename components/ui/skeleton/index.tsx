import { useEffect } from 'react';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

type SkeletonProps = {
  className?: string;
};

export function Skeleton({ className }: SkeletonProps) {
  const pulse = useSharedValue(0.38);
  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(0.72, { duration: 620 }),
        withTiming(0.38, { duration: 620 })
      ),
      -1,
      false
    );
  }, [pulse]);
  const animated = useAnimatedStyle(() => ({ opacity: pulse.value }));

  return (
    <Animated.View
      style={animated}
      className={`rounded-xl bg-outline-200 ${className ?? ''}`}
    />
  );
}
