import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from 'react-native';
import React from 'react';
import { LoginOptionsStyles } from '../../utils/Style';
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
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={LoginOptionsStyles.container}>
      <View style={LoginOptionsStyles.topArea}>
        <View style={LoginOptionsStyles.textContainer}>
          <Text
            style={[
              LoginOptionsStyles.boldText,
              {
                fontSize: isSmall
                  ? BoldTextFontSize.small
                  : isMedium
                  ? BoldTextFontSize.medium
                  : BoldTextFontSize.large,
              },
            ]}
          >
            Login to ShopZen
          </Text>
        </View>
        <TouchableOpacity
          style={LoginOptionsStyles.loginButtonContainer}
          onPress={() => {
            handleSubmit();
          }}
        >
          <Image
            source={require('../../assets/Images/google-icon.png')}
            style={{ width: 25, height: 25 }}
          />
          <Text
            style={[
              LoginOptionsStyles.loginButtonText,
              {
                fontSize: isSmall
                  ? ButtonTextFontSize.small
                  : isMedium
                  ? ButtonTextFontSize.medium
                  : ButtonTextFontSize.large,
              },
            ]}
          >
            Login with Google
          </Text>
        </TouchableOpacity>
        <View style={LoginOptionsStyles.lineContainer}>
          <View style={LoginOptionsStyles.line} />
          <Text style={LoginOptionsStyles.orText}>Or</Text>
          <View style={LoginOptionsStyles.line} />
        </View>
        <TouchableOpacity
          style={LoginOptionsStyles.buttonContainer}
          onPress={() => {
            handleSubmit();
          }}
        >
          <Text
            style={[
              LoginOptionsStyles.buttonText,
              {
                fontSize: isSmall
                  ? ButtonTextFontSize.small
                  : isMedium
                  ? ButtonTextFontSize.medium
                  : ButtonTextFontSize.large,
              },
            ]}
          >
            Login with Email
          </Text>
        </TouchableOpacity>
      </View>
      <View style={LoginOptionsStyles.accountTextContainer}>
        <Text style={LoginOptionsStyles.accountText}>
          Don't have an account yet?
        </Text>
        <TouchableOpacity
          style={LoginOptionsStyles.signupTextContainer}
          onPress={() => navigation.navigate('Signup')}
        >
          <Text style={LoginOptionsStyles.signupText}>Sign up</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
