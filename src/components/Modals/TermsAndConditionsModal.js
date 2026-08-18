import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Alert,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';
import { TermsAndConditionsModalStyles } from '../../utils/Style';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../utils/Fontsize';
import useResponsive from '../../hooks/useResponsive';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';

export default function TermsAndConditionsModal({
  modalVisible,
  setModalVisible,
}) {
  const { getResponsiveValue } = useResponsive();
  const [showModalInternal, setShowModalInternal] = useState(modalVisible);

  // Animation value
  const translateY = useSharedValue(300); // start from bottom

  useEffect(() => {
    if (modalVisible) {
      setShowModalInternal(true);
      translateY.value = withTiming(0, { duration: 400 });
    } else {
      translateY.value = withTiming(300, { duration: 300 }, isFinished => {
        if (isFinished) {
          runOnJS(setShowModalInternal)(false);
        }
      });
    }
  }, [modalVisible, translateY]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  if (!showModalInternal) return null;

  return (
    <Modal
      transparent={true}
      visible={showModalInternal}
      animationType="none" // disable default
      onRequestClose={() => {
        Alert.alert('Modal has been closed.');
        setModalVisible(false);
      }}
    >
      <View style={TermsAndConditionsModalStyles.modalContainer}>
        <Animated.View
          style={[TermsAndConditionsModalStyles.modalView, animatedStyle]}
        >
          <View style={TermsAndConditionsModalStyles.textContainer}>
            <Text
              style={[
                TermsAndConditionsModalStyles.boldText,
                {
                  fontSize: getResponsiveValue(BoldTextFontSize),
                },
              ]}
            >
              Terms & Conditions
            </Text>
          </View>
          <ScrollView>
            <Text
              style={[
                TermsAndConditionsModalStyles.text,
                {
                  fontSize: getResponsiveValue(RegularTextFontSize),
                },
              ]}
            >
              Welcome to our app!{'\n\n'}
              1. You agree to use this app responsibly.{'\n'}
              2. We may update these terms at any time.{'\n'}
              3. Your data is safe with us.{'\n'}
              4. No illegal activity is allowed on the app.{'\n'}
              5. For any issues, contact our support team.{'\n\n'}
              By clicking "Agree", you accept these terms.
            </Text>
          </ScrollView>
          <TouchableOpacity
            style={[TermsAndConditionsModalStyles.buttonContainer]}
            onPress={() => setModalVisible(false)}
          >
            <Text
              style={[
                TermsAndConditionsModalStyles.buttonText,
                {
                  fontSize: getResponsiveValue(ButtonTextFontSize),
                },
              ]}
            >
              Close
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}
