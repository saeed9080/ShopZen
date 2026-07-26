import {
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { ForgetPasswordStyles } from '../../../utils/Style';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../../utils/Fontsize';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import useResponsive from '../../../hooks/useResponsive';

export default function ForgetPassword({ navigation }) {
  const { width, height, isSmall, isMedium, isLarge } = useResponsive();
  const [email, setEmail] = useState('');
  const [visible, setVisible] = useState(false);

  const handleContinue = () => {
    navigation.navigate('OTPVerify');
  };

  return (
    <SafeAreaView style={ForgetPasswordStyles.container}>
      <View style={ForgetPasswordStyles.textContainer}>
        <Text
          style={[
            ForgetPasswordStyles.boldText,
            {
              fontSize: isSmall
                ? BoldTextFontSize.small
                : isMedium
                ? BoldTextFontSize.medium
                : BoldTextFontSize.large,
            },
          ]}
        >
          Forget Password
        </Text>
        <Text
          style={[
            ForgetPasswordStyles.regularText,
            {
              fontSize: isSmall
                ? RegularTextFontSize.small
                : isMedium
                ? RegularTextFontSize.medium
                : RegularTextFontSize.large,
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
              fontSize: isSmall
                ? RegularTextFontSize.small
                : isMedium
                ? RegularTextFontSize.medium
                : RegularTextFontSize.large,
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
                fontSize: isSmall
                  ? RegularTextFontSize.small
                  : isMedium
                  ? RegularTextFontSize.medium
                  : RegularTextFontSize.large,
              },
            ]}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none" // Email me uppercase avoid kare
            autoCorrect={false} // Autocorrect avoid kare
            value={email}
            onChangeText={text => setEmail(text)}
          />
          <MaterialDesignIcons
            name={'email-outline'}
            size={22}
            color="#888"
            onPress={() => setVisible(!visible)}
          />
        </View>
      </View>
      <TouchableOpacity
        style={ForgetPasswordStyles.buttonContainer}
        onPress={handleContinue}
      >
        <Text
          style={[
            ForgetPasswordStyles.buttonText,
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
