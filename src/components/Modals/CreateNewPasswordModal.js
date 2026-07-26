import React, { useEffect } from 'react';
import { View, Text, Alert, TouchableOpacity, Modal } from 'react-native';
import { CreateNewPasswordModalStyles } from '../../utils/Style';
import { BoldTextFontSize, ButtonTextFontSize } from '../../utils/Fontsize';
import LottieView from 'lottie-react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import useResponsive from '../../hooks/useResponsive';

export default function CreateNewPasswordModal({
  modalVisible,
  setModalVisible,
}) {
  const { isSmall, isMedium } = useResponsive();
  const [doneEnabled, setDoneEnabled] = React.useState(false);

  // Animation value
  const translateY = useSharedValue(300); // start from bottom

  useEffect(() => {
    if (modalVisible) {
      // ✅ Reset button disable state every time modal opens
      setDoneEnabled(false);

      // Slide in animation
      translateY.value = withTiming(0, { duration: 400 });
    } else {
      // Slide out animation
      translateY.value = withTiming(300, { duration: 400 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modalVisible]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  return (
    <Modal
      transparent={true}
      visible={modalVisible}
      animationType="none" // disable default
      onRequestClose={() => {
        Alert.alert('Modal has been closed.');
        setModalVisible(false);
      }}
    >
      <View style={CreateNewPasswordModalStyles.modalContainer}>
        <Animated.View
          style={[CreateNewPasswordModalStyles.modalView, animatedStyle]}
        >
          <View style={CreateNewPasswordModalStyles.successContainer}>
            <LottieView
              style={{
                width: isSmall ? 50 : isMedium ? 100 : 150,
                height: isSmall ? 50 : isMedium ? 100 : 150,
              }}
              source={require('../../assets/JSONFiles/Success.json')}
              autoPlay
              loop={false}
              onAnimationFinish={() => setDoneEnabled(true)}
            />
          </View>
          <View style={CreateNewPasswordModalStyles.textContainer}>
            <Text
              style={[
                CreateNewPasswordModalStyles.boldText,
                {
                  fontSize: isSmall
                    ? BoldTextFontSize.small
                    : isMedium
                    ? BoldTextFontSize.medium
                    : BoldTextFontSize.large,
                },
              ]}
            >
              Password updated Successfully!
            </Text>
          </View>
          <TouchableOpacity
            style={[
              CreateNewPasswordModalStyles.buttonContainer,
              { backgroundColor: doneEnabled ? '#452CE8' : '#ccc' },
            ]}
            disabled={!doneEnabled}
            onPress={() => setModalVisible(false)}
          >
            <Text
              style={[
                CreateNewPasswordModalStyles.buttonText,
                {
                  fontSize: isSmall
                    ? ButtonTextFontSize.small
                    : isMedium
                    ? ButtonTextFontSize.medium
                    : ButtonTextFontSize.large,
                },
              ]}
            >
              Continue to Login
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}
