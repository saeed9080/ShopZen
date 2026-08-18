import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { ForgetPasswordStyles } from '../../../utils/Style';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../../utils/Fontsize';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import useResponsive from '../../../hooks/useResponsive';

export default function ForgetPassword({ navigation }) {
  const { getResponsiveValue } = useResponsive();
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleEmailChange = text => {
    setEmail(text);
    if (errorMessage) setErrorMessage('');
  };

  const validateEmail = emailInput => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(emailInput);
  };

  const handleContinue = () => {
    // 1️⃣ Check empty field
    if (!email.trim()) {
      setErrorMessage('Please fill the field.');
      return;
    }

    // 2️⃣ Check valid email format
    if (!validateEmail(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    setErrorMessage('');
    navigation.navigate('OTPVerify');
  };

  return (
    <SafeAreaView style={ForgetPasswordStyles.container}>
      <View style={ForgetPasswordStyles.textContainer}>
        <Text
          style={[
            ForgetPasswordStyles.boldText,
            {
              fontSize: getResponsiveValue(BoldTextFontSize),
            },
          ]}
        >
          Forget Password
        </Text>
        <Text
          style={[
            ForgetPasswordStyles.regularText,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
            },
          ]}
        >
          Enter your email id for the verification process, we will send 4 digit
          to your email
        </Text>
      </View>
      <View style={ForgetPasswordStyles.inputContainer}>
        <Text
          style={[
            ForgetPasswordStyles.labelText,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
            },
          ]}
        >
          Email
        </Text>
        <View style={ForgetPasswordStyles.emailWrapper}>
          <TextInput
            style={[
              ForgetPasswordStyles.input,
              {
                fontSize: getResponsiveValue(RegularTextFontSize),
              },
            ]}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none" // Email me uppercase avoid kare
            autoCorrect={false} // Autocorrect avoid kare
            value={email}
            onChangeText={handleEmailChange}
          />
          <MaterialDesignIcons name={'email-outline'} size={22} color="#888" />
        </View>
      </View>
      {/* ✅ Error Message Display */}
      {errorMessage ? (
        <Text
          style={[
            ForgetPasswordStyles.errorText,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
            },
          ]}
        >
          {errorMessage}
        </Text>
      ) : null}
      <TouchableOpacity
        style={ForgetPasswordStyles.buttonContainer}
        onPress={handleContinue}
      >
        <Text
          style={[
            ForgetPasswordStyles.buttonText,
            {
              fontSize: getResponsiveValue(ButtonTextFontSize),
            },
          ]}
        >
          Continue
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
