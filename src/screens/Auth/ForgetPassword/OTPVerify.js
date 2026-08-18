import { Text, TouchableOpacity, View, Alert } from 'react-native';
import React, { useState } from 'react';
import { OTPVerifyStyles } from '../../../utils/Style';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../../utils/Fontsize';
import { SafeAreaView } from 'react-native-safe-area-context';
import useResponsive from '../../../hooks/useResponsive';
import OTPInputView from '@twotalltotems/react-native-otp-input';

export default function OTPVerify({ navigation }) {
  const { getResponsiveValue } = useResponsive();
  const [otpCode, setOtpCode] = useState('');
  const handleContinue = () => {
    if (otpCode.length < 4) {
      Alert.alert(
        'Incomplete Code',
        'Please enter the 4-digit OTP code sent to your email.',
      );
      return;
    }
    navigation.navigate('CreateNewPassword');
  };

  return (
    <SafeAreaView style={OTPVerifyStyles.container}>
      <View style={OTPVerifyStyles.textContainer}>
        <Text
          style={[
            OTPVerifyStyles.boldText,
            {
              fontSize: getResponsiveValue(BoldTextFontSize),
            },
          ]}
        >
          Enter 4 Digit Code
        </Text>
        <Text
          style={[
            OTPVerifyStyles.regularText,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
            },
          ]}
        >
          Enter 4 digit code that your receive on your email
          (pixelshipon@gmail.com).
        </Text>
      </View>
      <View style={OTPVerifyStyles.OTPContainer}>
        <OTPInputView
          style={{ width: '80%', height: 150 }}
          pinCount={4}
          code={otpCode}
          onCodeChanged={code => setOtpCode(code)}
          autoFocusOnLoad
          codeInputFieldStyle={OTPVerifyStyles.underlineStyleBase}
          codeInputHighlightStyle={OTPVerifyStyles.underlineStyleHighLighted}
          onCodeFilled={code => setOtpCode(code)}
        />
      </View>
      <View style={OTPVerifyStyles.resendTextContainer}>
        <Text
          style={[
            OTPVerifyStyles.resendText,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
            },
          ]}
        >
          Email not received?{' '}
        </Text>
        <TouchableOpacity
          onPress={() =>
            Alert.alert('OTP Sent', 'A new OTP has been sent to your email.')
          }
        >
          <Text
            style={[
              OTPVerifyStyles.resendButtonText,
              {
                fontSize: getResponsiveValue(RegularTextFontSize),
              },
            ]}
          >
            Resend Code
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={OTPVerifyStyles.buttonContainer}
        onPress={handleContinue}
      >
        <Text
          style={[
            OTPVerifyStyles.buttonText,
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
