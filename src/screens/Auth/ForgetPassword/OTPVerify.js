import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { OTPVerifyStyles } from '../../../utils/Style';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../../utils/Fontsize';
import useResponsive from '../../../hooks/useResponsive';
import OTPInputView from '@twotalltotems/react-native-otp-input';

export default function OTPVerify({ navigation }) {
  const { width, height, isSmall, isMedium, isLarge } = useResponsive();

  const handleContinue = () => {
    navigation.navigate('CreateNewPassword');
  };

  return (
    <SafeAreaView style={OTPVerifyStyles.container}>
      <View style={OTPVerifyStyles.textContainer}>
        <Text
          style={[
            OTPVerifyStyles.boldText,
            {
              fontSize: isSmall
                ? BoldTextFontSize.small
                : isMedium
                ? BoldTextFontSize.medium
                : BoldTextFontSize.large,
            },
          ]}
        >
          Enter 4 Digit Code
        </Text>
        <Text
          style={[
            OTPVerifyStyles.regularText,
            {
              fontSize: isSmall
                ? RegularTextFontSize.small
                : isMedium
                ? RegularTextFontSize.medium
                : RegularTextFontSize.large,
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
          // code={this.state.code} //You can supply this prop or not. The component will be used as a controlled / uncontrolled component respectively.
          // onCodeChanged = {code => { this.setState({code})}}
          autoFocusOnLoad
          codeInputFieldStyle={OTPVerifyStyles.underlineStyleBase}
          codeInputHighlightStyle={OTPVerifyStyles.underlineStyleHighLighted}
          onCodeFilled={code => {
            console.log(`Code is ${code}, you are good to go!`);
          }}
        />
      </View>
      <View style={OTPVerifyStyles.resendTextContainer}>
        <Text
          style={[
            OTPVerifyStyles.resendText,
            {
              fontSize: isSmall
                ? RegularTextFontSize.small
                : isMedium
                ? RegularTextFontSize.medium
                : RegularTextFontSize.large,
            },
          ]}
        >
          Email not received?{' '}
        </Text>
        <TouchableOpacity onPress={() => console.log('Resend Code pressed')}>
          <Text
            style={[
              OTPVerifyStyles.resendButtonText,
              {
                fontSize: isSmall
                  ? RegularTextFontSize.small
                  : isMedium
                  ? RegularTextFontSize.medium
                  : RegularTextFontSize.large,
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
              fontSize: isSmall
                ? ButtonTextFontSize.small
                : isMedium
                ? ButtonTextFontSize.medium
                : ButtonTextFontSize.large,
            },
          ]}
        >
          Continue
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
