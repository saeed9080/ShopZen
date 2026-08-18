import { View, Text, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { LoginOptionsStyles } from '../../utils/Style';
import useResponsive from '../../hooks/useResponsive';
import { BoldTextFontSize, ButtonTextFontSize } from '../../utils/Fontsize';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginOptions({ navigation }) {
  const { getResponsiveValue } = useResponsive();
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
                fontSize: getResponsiveValue(BoldTextFontSize),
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
                fontSize: getResponsiveValue(ButtonTextFontSize),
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
                fontSize: getResponsiveValue(ButtonTextFontSize),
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
