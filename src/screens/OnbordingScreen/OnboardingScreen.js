import {
  View,
  Text,
  Image,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import { OnboardingScreenStyles } from '../../utils/Style';
import useResponsive from '../../hooks/useResponsive';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../utils/Fontsize';

export default function OnboardingScreen({ navigation }) {
  const { width, height, isSmall, isMedium, isLarge } = useResponsive();
  console.log({
    width: width,
    height: height,
    isSmall: isSmall,
    isMedium: isMedium,
    isLarge: isLarge,
  });
  const handleSubmit = () => {
    navigation.navigate('LoginOptions');
  };

  return (
    <SafeAreaView style={OnboardingScreenStyles.container}>
      <View style={OnboardingScreenStyles.imageContainer}>
        <Image
          source={require('../../assets/Images/OnboardingScreen.png')}
          style={{
            width: isSmall ? 200 : isMedium ? 300 : 400,
            height: isLarge ? 400 : isMedium ? 300 : 200,
            resizeMode: 'contain',
          }}
        />
      </View>
      <View style={OnboardingScreenStyles.textContainer}>
        <Text
          style={[
            OnboardingScreenStyles.boldText,
            {
              fontSize: isSmall
                ? BoldTextFontSize.small
                : isMedium
                ? BoldTextFontSize.medium
                : BoldTextFontSize.large,
            },
          ]}
        >
          Welcome to ShopZen
        </Text>
        <Text
          style={[
            OnboardingScreenStyles.regularText,
            {
              fontSize: isSmall
                ? RegularTextFontSize.small
                : isMedium
                ? RegularTextFontSize.medium
                : RegularTextFontSize.large,
            },
          ]}
        >
          Your one-stop solution for all shopping needs
        </Text>
      </View>
      <TouchableOpacity
        style={OnboardingScreenStyles.buttonContainer}
        onPress={() => {
          handleSubmit();
        }}
      >
        <Text
          style={[
            OnboardingScreenStyles.buttonText,
            {
              fontSize: isSmall
                ? ButtonTextFontSize.small
                : isMedium
                ? ButtonTextFontSize.medium
                : ButtonTextFontSize.large,
            },
          ]}
        >
          Get Started
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
