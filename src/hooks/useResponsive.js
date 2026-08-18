// hooks/useResponsive.js

import { useWindowDimensions } from 'react-native';

// New helper function
export default function useResponsive() {
  const { width, height } = useWindowDimensions();

  const isSmall = width < 360;
  const isMedium = width >= 360 && width < 768;
  const isLarge = width >= 768;

  /**
   * Helper function to return value based on screen size
   * @param {Object} values - { small, medium, large }
   */
  const getResponsiveValue = values => {
    if (!values) return undefined;
    if (isSmall) return values.small ?? values.medium ?? values.large;
    if (isMedium) return values.medium ?? values.large ?? values.small;
    return values.large ?? values.medium ?? values.small;
  };

  return {
    width,
    height,
    isSmall,
    isMedium,
    isLarge,
    getResponsiveValue, // 👈 New helper function
  };
}
