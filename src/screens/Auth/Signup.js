import {
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { SignupStyles } from '../../utils/Style';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../utils/Fontsize';
import useResponsive from '../../hooks/useResponsive';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import SignupModal from '../../components/Modals/SignupModal';
import TermsAndConditionsModal from '../../components/Modals/TermsAndConditionsModal';

export default function Signup() {
  const { isSmall, isMedium } = useResponsive();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [agree, setAgree] = useState(false); // checkbox state
  const [termsModal, setTermsModal] = useState(false); // terms modal state

  const handleSignup = () => {
    if (!agree) {
      alert('Please agree to the Terms & Conditions before signing up.');
      return;
    }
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
              fontSize: isSmall
                ? BoldTextFontSize.small
                : isMedium
                ? BoldTextFontSize.medium
                : BoldTextFontSize.large,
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
            onChangeText={setEmail}
          />
          <MaterialDesignIcons
            name={'email-outline'}
            size={22}
            color="#888"
            onPress={() => setVisible(!visible)}
          />
        </View>
      </View>

      {/* Password */}
      <View style={SignupStyles.inputContainer}>
        <Text style={[SignupStyles.labelText]}>Password</Text>
        <View style={SignupStyles.passwordWrapper}>
          <TextInput
            style={SignupStyles.input}
            secureTextEntry={!visible}
            placeholder="Enter your password"
            autoCapitalize="none"
            autoCorrect={false}
            value={password}
            onChangeText={setPassword}
          />
          <MaterialDesignIcons
            name={visible ? 'eye-outline' : 'eye-off-outline'}
            size={22}
            color="#888"
            onPress={() => setVisible(!visible)}
          />
        </View>
      </View>

      {/* Confirm Password */}
      <View style={SignupStyles.inputContainer}>
        <Text style={[SignupStyles.labelText]}>Confirm Password</Text>
        <View style={SignupStyles.confirmPasswordWrapper}>
          <TextInput
            style={SignupStyles.input}
            secureTextEntry={!visible}
            placeholder="Enter your password"
            autoCapitalize="none"
            autoCorrect={false}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          <MaterialDesignIcons
            name={visible ? 'eye-outline' : 'eye-off-outline'}
            size={22}
            color="#888"
            onPress={() => setVisible(!visible)}
          />
        </View>
      </View>

      {/* ✅ Terms & Conditions Checkbox */}
      <TouchableOpacity
        style={SignupStyles.checkboxContainer}
        onPress={() => setAgree(!agree)}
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
            fontSize: isSmall
              ? RegularTextFontSize.small
              : isMedium
              ? RegularTextFontSize.medium
              : RegularTextFontSize.large,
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
              fontSize: isSmall
                ? ButtonTextFontSize.small
                : isMedium
                ? ButtonTextFontSize.medium
                : ButtonTextFontSize.large,
            },
          ]}
        >
          Signup
        </Text>
      </TouchableOpacity>

      {/* Signup Confirmation Modal */}
      <SignupModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
      />

      {/* Terms & Conditions Modal */}
      <TermsAndConditionsModal
        modalVisible={termsModal}
        setModalVisible={setTermsModal}
      />
    </SafeAreaView>
  );
}
