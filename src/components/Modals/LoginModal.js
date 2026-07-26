import React, { useEffect } from 'react';
import { View, Text, Alert, TouchableOpacity, Modal } from 'react-native';
import { LoginModalStyles } from '../../utils/Style';
import { BoldTextFontSize, ButtonTextFontSize } from '../../utils/Fontsize';
import LottieView from 'lottie-react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import useResponsive from '../../hooks/useResponsive';

export default function LoginModal({ modalVisible, setModalVisible }) {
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
      <View style={LoginModalStyles.modalContainer}>
        <Animated.View style={[LoginModalStyles.modalView, animatedStyle]}>
          <View style={LoginModalStyles.successContainer}>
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
          <View style={LoginModalStyles.textContainer}>
            <Text
              style={[
                LoginModalStyles.boldText,
                {
                  fontSize: isSmall
                    ? BoldTextFontSize.small
                    : isMedium
                    ? BoldTextFontSize.medium
                    : BoldTextFontSize.large,
                },
              ]}
            >
              Login Successful!
            </Text>
          </View>
          <TouchableOpacity
            style={[
              LoginModalStyles.buttonContainer,
              { backgroundColor: doneEnabled ? '#452CE8' : '#ccc' },
            ]}
            disabled={!doneEnabled}
            onPress={() => setModalVisible(false)}
          >
            <Text
              style={[
                LoginModalStyles.buttonText,
                {
                  fontSize: isSmall
                    ? ButtonTextFontSize.small
                    : isMedium
                    ? ButtonTextFontSize.medium
                    : ButtonTextFontSize.large,
                },
              ]}
            >
              Done
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}
