import React, { useEffect, useState } from 'react';
import { View, Text, Alert, TouchableOpacity, Modal } from 'react-native';
import LottieView from 'lottie-react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import useResponsive from '../../hooks/useResponsive';
import { BoldTextFontSize, ButtonTextFontSize } from '../../utils/Fontsize';

export default function SuccessActionModal({
  modalVisible,
  setModalVisible,
  title = 'Successful!',
  buttonText = 'Done',
  onPressAction,
  styles, // Pass corresponding modal styles object
}) {
  const { getResponsiveValue } = useResponsive();
  const [doneEnabled, setDoneEnabled] = useState(false);
  const [showModalInternal, setShowModalInternal] = useState(modalVisible);

  const translateY = useSharedValue(300);

  useEffect(() => {
    if (modalVisible) {
      setShowModalInternal(true);
      setDoneEnabled(false);
      translateY.value = withTiming(0, { duration: 400 });
    } else {
      // Fix: Run slide-out animation first, then hide modal natively
      translateY.value = withTiming(300, { duration: 300 }, isFinished => {
        if (isFinished) {
          runOnJS(setShowModalInternal)(false);
        }
      });
    }
  }, [modalVisible, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const handleClose = () => {
    setModalVisible(false);
    if (onPressAction) {
      onPressAction();
    }
  };

  if (!showModalInternal) return null;

  return (
    <Modal
      transparent={true}
      visible={showModalInternal}
      animationType="none"
      onRequestClose={() => {
        Alert.alert('Modal closed');
        setModalVisible(false);
      }}
    >
      <View style={styles.modalContainer}>
        <Animated.View style={[styles.modalView, animatedStyle]}>
          <View style={styles.successContainer}>
            <LottieView
              style={{
                width: getResponsiveValue({
                  small: 50,
                  medium: 100,
                  large: 150,
                }),
                height: getResponsiveValue({
                  small: 50,
                  medium: 100,
                  large: 150,
                }),
              }}
              source={require('../../assets/JSONFiles/Success.json')}
              autoPlay
              loop={false}
              onAnimationFinish={() => setDoneEnabled(true)}
            />
          </View>
          <View style={styles.textContainer}>
            <Text
              style={[
                styles.boldText,
                { fontSize: getResponsiveValue(BoldTextFontSize) },
              ]}
            >
              {title}
            </Text>
          </View>
          <TouchableOpacity
            style={[
              styles.buttonContainer,
              { backgroundColor: doneEnabled ? '#452CE8' : '#ccc' },
            ]}
            disabled={!doneEnabled}
            onPress={handleClose}
          >
            <Text
              style={[
                styles.buttonText,
                { fontSize: getResponsiveValue(ButtonTextFontSize) },
              ]}
            >
              {buttonText}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}
