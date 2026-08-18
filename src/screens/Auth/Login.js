import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { AuthModalStyles, LoginStyles } from '../../utils/Style';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../utils/Fontsize';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
// import LoginModal from '../../components/Modals/LoginModal';
import useResponsive from '../../hooks/useResponsive';
import SuccessActionModal from '../../components/Modals/SuccessActionModal';

export default function Login({ navigation }) {
  const { getResponsiveValue } = useResponsive();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);

  // ✅ Validation state
  const [errorMessage, setErrorMessage] = useState('');

  // ✅ Solution 1: Inputs Change Handlers
  const handleEmailChange = text => {
    setEmail(text);
    if (errorMessage) setErrorMessage('');
  };

  const handlePasswordChange = text => {
    setPassword(text);
    if (errorMessage) setErrorMessage('');
  };

  const handleForgetPassword = () => {
    navigation.navigate('ForgetPassword');
  };

  const validateEmail = emailInput => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(emailInput);
  };

  const handleLogin = () => {
    // 1️⃣ Check empty fields
    if (!email.trim() || !password.trim()) {
      setErrorMessage('Please fill in all fields.');
      return;
    }

    // 2️⃣ Check valid email format
    if (!validateEmail(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    // 3️⃣ Check minimum password length
    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    // ✅ Clear error and proceed
    setErrorMessage('');
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={LoginStyles.container}>
      <View style={LoginStyles.textContainer}>
        <Text
          style={[
            LoginStyles.boldText,
            {
              fontSize: getResponsiveValue(BoldTextFontSize),
            },
          ]}
        >
          Login with Email
        </Text>
      </View>
      <View style={LoginStyles.inputContainer}>
        <Text
          style={[
            LoginStyles.labelText,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
            },
          ]}
        >
          Email
        </Text>
        <View style={LoginStyles.emailWrapper}>
          <TextInput
            style={[
              LoginStyles.input,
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
      <View style={LoginStyles.inputContainer}>
        <Text
          style={[
            LoginStyles.labelText,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
            },
          ]}
        >
          Password
        </Text>
        <View style={LoginStyles.passwordWrapper}>
          <TextInput
            style={[
              LoginStyles.input,
              {
                fontSize: getResponsiveValue(RegularTextFontSize),
              },
            ]}
            secureTextEntry={!visible}
            placeholder="Enter your password"
            keyboardType="default"
            autoCapitalize="none"
            autoCorrect={false}
            value={password}
            onChangeText={handlePasswordChange}
          />
          <MaterialDesignIcons
            name={visible ? 'eye-outline' : 'eye-off-outline'}
            size={22}
            color="#888"
            onPress={() => setVisible(!visible)}
          />
        </View>
        <TouchableOpacity
          style={LoginStyles.forgotPasswordContainer}
          onPress={handleForgetPassword}
        >
          <Text
            style={[
              LoginStyles.forgotPasswordText,
              {
                fontSize: getResponsiveValue(ButtonTextFontSize),
              },
            ]}
          >
            Forgot Password?
          </Text>
        </TouchableOpacity>
      </View>
      {/* ✅ Error Message Display */}
      {errorMessage ? (
        <Text
          style={[
            LoginStyles.errorText,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
            },
          ]}
        >
          {errorMessage}
        </Text>
      ) : null}
      <TouchableOpacity
        style={LoginStyles.buttonContainer}
        onPress={handleLogin}
      >
        <Text
          style={[
            LoginStyles.buttonText,
            {
              fontSize: getResponsiveValue(ButtonTextFontSize),
            },
          ]}
        >
          Login
        </Text>
      </TouchableOpacity>
      {/* <LoginModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
      /> */}
      <SuccessActionModal
        modalVisible={isModalVisible}
        setModalVisible={setModalVisible}
        title="Login Successful!"
        buttonText="Done"
        styles={AuthModalStyles}
        onPressAction={() => navigation.navigate('DashboardNavigation')}
      />
    </SafeAreaView>
  );
}
