import React, { useEffect } from 'react';
import { View, Text, Alert, TouchableOpacity, Modal } from 'react-native';
import { SignupModalStyles } from '../../utils/Style';
import { BoldTextFontSize, ButtonTextFontSize } from '../../utils/Fontsize';
import useResponsive from '../../hooks/useResponsive';
import LottieView from 'lottie-react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';

export default function SignupModal({ modalVisible, setModalVisible }) {
  const navigation = useNavigation();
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
      <View style={SignupModalStyles.modalContainer}>
        <Animated.View style={[SignupModalStyles.modalView, animatedStyle]}>
          <View style={SignupModalStyles.successContainer}>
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
          <View style={SignupModalStyles.textContainer}>
            <Text
              style={[
                SignupModalStyles.boldText,
                {
                  fontSize: isSmall
                    ? BoldTextFontSize.small
                    : isMedium
                    ? BoldTextFontSize.medium
                    : BoldTextFontSize.large,
                },
              ]}
            >
              Signup Successful!
            </Text>
          </View>
          <TouchableOpacity
            style={[
              SignupModalStyles.buttonContainer,
              { backgroundColor: doneEnabled ? '#452CE8' : '#ccc' },
            ]}
            disabled={!doneEnabled}
            onPress={() => {
              setModalVisible(false);
              navigation.navigate('LocationAccess');
            }}
          >
            <Text
              style={[
                SignupModalStyles.buttonText,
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
