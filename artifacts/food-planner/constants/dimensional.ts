import type { ViewStyle } from 'react-native';

type Lift = 'soft' | 'strong';

export function liftedSurface(
  shadowColor: string,
  lift: Lift = 'soft',
): ViewStyle {
  const strong = lift === 'strong';

  return {
    shadowColor,
    shadowOffset: { width: 0, height: strong ? 10 : 6 },
    shadowOpacity: strong ? 0.2 : 0.14,
    shadowRadius: strong ? 16 : 11,
    elevation: strong ? 9 : 5,
  };
}

export const gentlePerspective: ViewStyle = {
  transform: [
    { perspective: 900 },
    { rotateX: '4deg' },
    { rotateY: '-3deg' },
  ],
};

export const slightPerspective: ViewStyle = {
  transform: [
    { perspective: 900 },
    { rotateX: '2deg' },
    { rotateY: '-1deg' },
  ],
};
