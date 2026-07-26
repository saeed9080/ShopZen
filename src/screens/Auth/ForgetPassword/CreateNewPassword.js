import {
  Alert,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { CreateNewPasswordStyles } from '../../../utils/Style';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../../utils/Fontsize';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import useResponsive from '../../../hooks/useResponsive';
import CreateNewPasswordModal from '../../../components/Modals/CreateNewPasswordModal';

export default function CreateNewPassword({ navigation }) {
  const { width, height, isSmall, isMedium, isLarge } = useResponsive();
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [newPasswordVisible, setNewPasswordVisible] = useState(false);
  const [confirmNewPasswordVisible, setConfirmNewPasswordVisible] =
    useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  // ✅ State for messages
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'error' | 'warning' | 'info'

  // ✅ Reset messages when user clears any field
  useEffect(() => {
    if (newPassword === '' || confirmNewPassword === '') {
      setMessage('');
      setMessageType('');
    }
  }, [newPassword, confirmNewPassword]);

  const handleUpdate = () => {
    // 1️⃣ If any field is empty
    if (newPassword === '' || confirmNewPassword === '') {
      setMessage('Please fill in all fields');
      setMessageType('warning');
      return;
    }

    // 2️⃣ If password is too short
    if (newPassword.length < 8) {
      setMessage('Password must be at least 8 characters long');
      setMessageType('info');
      return;
    }

    // 3️⃣ If passwords don’t match
    if (newPassword !== confirmNewPassword) {
      setMessage('Passwords do not match');
      setMessageType('error');
      return;
    }

    // ✅ All validations passed
    setMessage('');
    setMessageType('');
    setModalVisible(true);
  };

  const renderMessage = () => {
    if (!message) return null;

    const styleMap = {
      error: CreateNewPasswordStyles.errorText,
      warning: CreateNewPasswordStyles.warningText,
      info: CreateNewPasswordStyles.infoText,
    };

    return <Text style={styleMap[messageType]}>{message}</Text>;
  };

  return (
    <SafeAreaView style={CreateNewPasswordStyles.container}>
      <View style={CreateNewPasswordStyles.textContainer}>
        <Text
          style={[
            CreateNewPasswordStyles.boldText,
            {
              fontSize: isSmall
                ? BoldTextFontSize.small
                : isMedium
                ? BoldTextFontSize.medium
                : BoldTextFontSize.large,
            },
          ]}
        >
          Create New Password
        </Text>
      </View>

      {/* New Password */}
      <View style={CreateNewPasswordStyles.inputContainer}>
        <Text
          style={[
            CreateNewPasswordStyles.labelText,
            {
              fontSize: isSmall
                ? RegularTextFontSize.small
                : isMedium
                ? RegularTextFontSize.medium
                : RegularTextFontSize.large,
            },
          ]}
        >
          New Password
        </Text>
        <View style={CreateNewPasswordStyles.passwordWrapper}>
          <TextInput
            style={[
              CreateNewPasswordStyles.input,
              {
                fontSize: isSmall
                  ? RegularTextFontSize.small
                  : isMedium
                  ? RegularTextFontSize.medium
                  : RegularTextFontSize.large,
              },
            ]}
            placeholder="Enter your new password..."
            keyboardType="default"
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry={!newPasswordVisible}
            value={newPassword}
            onChangeText={setNewPassword}
          />
          <MaterialDesignIcons
            name={newPasswordVisible ? 'eye-outline' : 'eye-off-outline'}
            size={22}
            color="#888"
            onPress={() => setNewPasswordVisible(!newPasswordVisible)}
          />
        </View>
      </View>

      {/* Confirm Password */}
      <View style={CreateNewPasswordStyles.inputContainer}>
        <Text
          style={[
            CreateNewPasswordStyles.labelText,
            {
              fontSize: isSmall
                ? RegularTextFontSize.small
                : isMedium
                ? RegularTextFontSize.medium
                : RegularTextFontSize.large,
            },
          ]}
        >
          Confirm Password
        </Text>
        <View style={CreateNewPasswordStyles.passwordWrapper}>
          <TextInput
            style={[
              CreateNewPasswordStyles.input,
              {
                fontSize: isSmall
                  ? RegularTextFontSize.small
                  : isMedium
                  ? RegularTextFontSize.medium
                  : RegularTextFontSize.large,
              },
            ]}
            placeholder="Enter your confirm password..."
            keyboardType="default"
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry={!confirmNewPasswordVisible}
            value={confirmNewPassword}
            onChangeText={setConfirmNewPassword}
          />
          <MaterialDesignIcons
            name={confirmNewPasswordVisible ? 'eye-outline' : 'eye-off-outline'}
            size={22}
            color="#888"
            onPress={() =>
              setConfirmNewPasswordVisible(!confirmNewPasswordVisible)
            }
          />
        </View>

        {/* ✅ Show message below */}
        {renderMessage()}
      </View>

      {/* Update Button */}
      <TouchableOpacity
        style={CreateNewPasswordStyles.buttonContainer}
        onPress={handleUpdate}
      >
        <Text
          style={[
            CreateNewPasswordStyles.buttonText,
            {
              fontSize: isSmall
                ? ButtonTextFontSize.small
                : isMedium
                ? ButtonTextFontSize.medium
                : ButtonTextFontSize.large,
            },
          ]}
        >
          Update Password
        </Text>
      </TouchableOpacity>
      <CreateNewPasswordModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
      />
    </SafeAreaView>
  );
}
