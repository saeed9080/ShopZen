import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { AuthModalStyles, SignupStyles } from '../../utils/Style';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../utils/Fontsize';
import { SafeAreaView } from 'react-native-safe-area-context';
import useResponsive from '../../hooks/useResponsive';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
// import SignupModal from '../../components/Modals/SignupModal';
import TermsAndConditionsModal from '../../components/Modals/TermsAndConditionsModal';
import SuccessActionModal from '../../components/Modals/SuccessActionModal';

export default function Signup({ navigation }) {
  const { getResponsiveValue } = useResponsive();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isModalVisible, setModalVisible] = useState(false);
  const [agree, setAgree] = useState(false); // checkbox state
  const [termsModal, setTermsModal] = useState(false); // terms modal state
  // ✅ Separate visibility states for password fields
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  // ✅ Validation Error State
  const [errorMessage, setErrorMessage] = useState('');

  // ✅ Solution 1: Handlers for Signup Fields
  const handleEmailChange = text => {
    setEmail(text);
    if (errorMessage) setErrorMessage('');
  };

  const handlePasswordChange = text => {
    setPassword(text);
    if (errorMessage) setErrorMessage('');
  };

  const handleConfirmPasswordChange = text => {
    setConfirmPassword(text);
    if (errorMessage) setErrorMessage('');
  };

  const handleCheckboxToggle = () => {
    setAgree(!agree);
    if (errorMessage) setErrorMessage('');
  };

  const validateEmail = emailInput => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(emailInput);
  };

  const handleSignup = () => {
    // 1️⃣ Check terms agreement
    if (!agree) {
      setErrorMessage('Please agree to the Terms & Conditions.');
      return;
    }

    // 2️⃣ Check empty fields
    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      setErrorMessage('Please fill in all fields.');
      return;
    }

    // 3️⃣ Email format validation
    if (!validateEmail(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    // 4️⃣ Password length check
    if (password.length < 8) {
      setErrorMessage('Password must be at least 8 characters long.');
      return;
    }

    // 5️⃣ Password match check
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    // ✅ All checks passed
    setErrorMessage('');
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={SignupStyles.container}>
      {/* Title */}
      <View style={SignupStyles.textContainer}>
        <Text
          style={[
            SignupStyles.boldText,
            {
              fontSize: getResponsiveValue(BoldTextFontSize),
            },
          ]}
        >
          Signup with Email
        </Text>
      </View>

      {/* Email */}
      <View style={SignupStyles.inputContainer}>
        <Text style={[SignupStyles.labelText]}>Email</Text>
        <View style={SignupStyles.emailWrapper}>
          <TextInput
            style={SignupStyles.input}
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

      {/* Password */}
      <View style={SignupStyles.inputContainer}>
        <Text style={[SignupStyles.labelText]}>Password</Text>
        <View style={SignupStyles.passwordWrapper}>
          <TextInput
            style={SignupStyles.input}
            secureTextEntry={!passwordVisible}
            placeholder="Enter your password"
            autoCapitalize="none"
            autoCorrect={false}
            value={password}
            onChangeText={handlePasswordChange}
          />
          <MaterialDesignIcons
            name={passwordVisible ? 'eye-outline' : 'eye-off-outline'}
            size={22}
            color="#888"
            onPress={() => setPasswordVisible(!passwordVisible)}
          />
        </View>
      </View>

      {/* Confirm Password */}
      <View style={SignupStyles.inputContainer}>
        <Text style={[SignupStyles.labelText]}>Confirm Password</Text>
        <View style={SignupStyles.confirmPasswordWrapper}>
          <TextInput
            style={SignupStyles.input}
            secureTextEntry={!confirmPasswordVisible}
            placeholder="Enter your password"
            autoCapitalize="none"
            autoCorrect={false}
            value={confirmPassword}
            onChangeText={handleConfirmPasswordChange}
          />
          <MaterialDesignIcons
            name={confirmPasswordVisible ? 'eye-outline' : 'eye-off-outline'}
            size={22}
            color="#888"
            onPress={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
          />
        </View>
      </View>

      {/* ✅ Terms & Conditions Checkbox */}
      <TouchableOpacity
        style={SignupStyles.checkboxContainer}
        onPress={handleCheckboxToggle}
      >
        <View
          style={[
            SignupStyles.checkbox,
            {
              backgroundColor: agree ? '#007bff' : 'transparent',
              borderWidth: agree ? 0 : 1,
            },
          ]}
        >
          {agree && <MaterialDesignIcons name="check" size={16} color="#fff" />}
        </View>
        <Text
          style={{
            fontSize: getResponsiveValue(RegularTextFontSize),
          }}
        >
          I agree to the{' '}
          <Text
            style={SignupStyles.termsAndConditionsText}
            onPress={() => setTermsModal(true)}
          >
            Terms & Conditions
          </Text>
        </Text>
      </TouchableOpacity>

      {/* ✅ Error Message Display */}
      {errorMessage ? (
        <Text
          style={[
            SignupStyles.errorText,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
            },
          ]}
        >
          {errorMessage}
        </Text>
      ) : null}

      {/* Signup Button */}
      <TouchableOpacity
        style={[
          SignupStyles.buttonContainer,
          { backgroundColor: agree ? '#452CE8' : '#ccc' },
        ]}
        onPress={handleSignup}
        disabled={!agree}
      >
        <Text
          style={[
            SignupStyles.buttonText,
            {
              fontSize: getResponsiveValue(ButtonTextFontSize),
            },
          ]}
        >
          Signup
        </Text>
      </TouchableOpacity>

      {/* Signup Confirmation Modal */}
      {/* <SignupModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
      /> */}
      <SuccessActionModal
        modalVisible={isModalVisible}
        setModalVisible={setModalVisible}
        title="Signup Successful!"
        buttonText="Done"
        styles={AuthModalStyles}
        onPressAction={() => navigation.navigate('LocationAccess')}
      />

      {/* Terms & Conditions Modal */}
      <TermsAndConditionsModal
        modalVisible={termsModal}
        setModalVisible={setTermsModal}
      />
    </SafeAreaView>
  );
}
