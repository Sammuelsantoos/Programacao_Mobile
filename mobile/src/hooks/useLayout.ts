import { useWindowDimensions } from 'react-native';

export function useLayout() {
  const { width } = useWindowDimensions();
  return { width, desktop: width >= 1000, tablet: width >= 768, compact: width < 420 };
}
