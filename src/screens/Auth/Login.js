import {
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { LoginStyles } from '../../utils/Style';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../utils/Fontsize';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import LoginModal from '../../components/Modals/LoginModal';
import useResponsive from '../../hooks/useResponsive';

export default function Login({ navigation }) {
  const { width, height, isSmall, isMedium, isLarge } = useResponsive();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const handleForgetPassword = () => {
    navigation.navigate('ForgetPassword');
  };

  const handleLogin = () => {
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={LoginStyles.container}>
      <View style={LoginStyles.textContainer}>
        <Text
          style={[
            LoginStyles.boldText,
            {
              fontSize: isSmall
                ? BoldTextFontSize.small
                : isMedium
                ? BoldTextFontSize.medium
                : BoldTextFontSize.large,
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
        <View style={LoginStyles.emailWrapper}>
          <TextInput
            style={[
              LoginStyles.input,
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
      <View style={LoginStyles.inputContainer}>
        <Text
          style={[
            LoginStyles.labelText,
            {
              fontSize: isSmall
                ? RegularTextFontSize.small
                : isMedium
                ? RegularTextFontSize.medium
                : RegularTextFontSize.large,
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
                fontSize: isSmall
                  ? RegularTextFontSize.small
                  : isMedium
                  ? RegularTextFontSize.medium
                  : RegularTextFontSize.large,
              },
            ]}
            secureTextEntry={!visible}
            placeholder="Enter your password"
            keyboardType="default"
            autoCapitalize="none"
            autoCorrect={false}
            value={password}
            onChangeText={text => setPassword(text)}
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
                fontSize: isSmall
                  ? ButtonTextFontSize.small
                  : isMedium
                  ? ButtonTextFontSize.medium
                  : ButtonTextFontSize.large,
              },
            ]}
          >
            Forgot Password?
          </Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={LoginStyles.buttonContainer}
        onPress={handleLogin}
      >
        <Text
          style={[
            LoginStyles.buttonText,
            {
              fontSize: isSmall
                ? ButtonTextFontSize.small
                : isMedium
                ? ButtonTextFontSize.medium
                : ButtonTextFontSize.large,
            },
          ]}
        >
          Login
        </Text>
      </TouchableOpacity>
      <LoginModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
      />
    </SafeAreaView>
  );
}
