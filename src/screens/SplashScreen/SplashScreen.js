import { useWindowDimensions, View } from 'react-native';
import React, { useEffect } from 'react';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { SplashScreenStyles } from '../../utils/Style';

export default function SplashScreen() {
  const { width, height } = useWindowDimensions();
  const navigation = useNavigation();
  // create reference using useSharedValue
  // const animation = useSharedValue(0);
  const animation = useSharedValue(1); // for scaling, we can start with 1
  // create animated style using useAnimatedStyle
  const animatedStyle = useAnimatedStyle(() => {
    // for scaling, we can use interpolation
    const size = interpolate(animation.value, [0, 1], [200, 0]);
    return {
      width: size,
      height: size,
    };
  });
  useEffect(() => {
    animation.value = withTiming(0, { duration: 2000 });

    // Navigate after animation duration (e.g., 2000ms)
    const timer = setTimeout(() => {
      navigation.replace('OnboardingScreen');
    }, 3000); // match animation duration

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <View style={SplashScreenStyles.container}>
      <Animated.Image
        source={require('../../assets/Images/Logo.png')}
        style={[
          {
            resizeMode: 'contain',
            width: width * 0.3,
            height: height * 0.5,
          },
          animatedStyle,
        ]}
      />
    </View>
  );
}
