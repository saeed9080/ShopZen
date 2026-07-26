// hooks/useResponsive.js

import { useWindowDimensions } from 'react-native';

export default function useResponsive() {
  const { width, height } = useWindowDimensions();

  return {
    width,
    height,
    isSmall: width < 360, // Small devices (phones) return true or false according to screen size
    isMedium: width >= 360 && width < 768, // Medium devices (Phones, tablets) return true or false according to screen size
    isLarge: width >= 768, // Large devices (desktops) return true or false according to screen size
  };
}
