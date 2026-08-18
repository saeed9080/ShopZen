import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { OnboardingScreenStyles } from '../../utils/Style';
import useResponsive from '../../hooks/useResponsive';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../utils/Fontsize';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OnboardingScreen({ navigation }) {
  const { getResponsiveValue } = useResponsive();
  const handleSubmit = () => {
    navigation.navigate('LoginOptions');
  };

  return (
    <SafeAreaView style={OnboardingScreenStyles.container}>
      <View style={OnboardingScreenStyles.imageContainer}>
        <Image
          source={require('../../assets/Images/OnboardingScreen.png')}
          style={{
            width: getResponsiveValue({ small: 200, medium: 300, large: 400 }),
            height: getResponsiveValue({ small: 200, medium: 300, large: 400 }),
            resizeMode: 'contain',
          }}
        />
      </View>
      <View style={OnboardingScreenStyles.textContainer}>
        <Text
          style={[
            OnboardingScreenStyles.boldText,
            {
              fontSize: getResponsiveValue(BoldTextFontSize),
            },
          ]}
        >
          Welcome to ShopZen
        </Text>
        <Text
          style={[
            OnboardingScreenStyles.regularText,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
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
              fontSize: getResponsiveValue(ButtonTextFontSize),
            },
          ]}
        >
          Get Started
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
