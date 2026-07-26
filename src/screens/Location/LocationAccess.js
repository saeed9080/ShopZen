import { View, Text, SafeAreaView, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { LocationAccessStyles } from '../../utils/Style';
import useResponsive from '../../hooks/useResponsive';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../utils/Fontsize';
import LottieView from 'lottie-react-native';
import { LocationAccessColors } from '../../utils/Colors';
import Geolocation from 'react-native-geolocation-service';
import { PermissionsAndroid, Platform } from 'react-native';
import { getAddressFromCoords } from './locationHelper';

export default function LocationAccess({ navigation }) {
  const { width, height, isSmall, isMedium, isLarge } = useResponsive();
  const [location, setLocation] = useState(null);

  const requestLocationPermission = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          getCurrentLocation();
        } else {
          alert('Location permission denied');
        }
      } else {
        getCurrentLocation();
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const getCurrentLocation = async () => {
    Geolocation.getCurrentPosition(
      async position => {
        const { latitude, longitude } = position.coords;

        const address = await getAddressFromCoords(latitude, longitude);
        const loc = address ? address : `${latitude}, ${longitude}`;

        setLocation(loc);

        // Navigate here, after location is ready
        navigation.navigate('DashboardNavigation', { selectedLocation: loc });
      },
      error => {
        alert('Unable to fetch location');
      },
      { enableHighAccuracy: true },
    );
  };

  const AllowLocationAccess = () => {
    requestLocationPermission();
  };

  const EnterLocationManually = () => {
    navigation.navigate('LocationSearch');
  };

  return (
    <SafeAreaView style={LocationAccessStyles.container}>
      <View style={LocationAccessStyles.locationContainer}>
        <LottieView
          style={{
            width: isSmall ? 50 : isMedium ? 100 : 150,
            height: isSmall ? 50 : isMedium ? 100 : 150,
          }}
          source={require('../../assets/JSONFiles/Location.json')}
          autoPlay
          loop={false}
        />
      </View>

      <View style={LocationAccessStyles.textContainer}>
        <Text
          style={[
            LocationAccessStyles.boldText,
            {
              fontSize: isSmall
                ? BoldTextFontSize.small
                : isMedium
                ? BoldTextFontSize.medium
                : BoldTextFontSize.large,
            },
          ]}
        >
          Enable Location Access
        </Text>
        <Text
          style={[
            LocationAccessStyles.regularText,
            {
              fontSize: isSmall
                ? RegularTextFontSize.small
                : isMedium
                ? RegularTextFontSize.medium
                : RegularTextFontSize.large,
            },
          ]}
        >
          To provide better services, we need access to your location.
        </Text>
      </View>

      <TouchableOpacity
        style={[
          LocationAccessStyles.buttonContainer,
          { backgroundColor: LocationAccessColors.buttonBackgroundColor },
        ]}
        onPress={AllowLocationAccess}
      >
        <Text
          style={[
            LocationAccessStyles.buttonText,
            {
              color: LocationAccessColors.buttonTextColor1,
              fontFamily: 'Poppins-Medium',
              fontSize: isSmall
                ? ButtonTextFontSize.small
                : isMedium
                ? ButtonTextFontSize.medium
                : ButtonTextFontSize.large,
            },
          ]}
        >
          Allow Location Access
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[LocationAccessStyles.buttonContainer, { marginTop: 30 }]}
        onPress={EnterLocationManually}
      >
        <Text
          style={[
            LocationAccessStyles.buttonText,
            {
              color: LocationAccessColors.buttonTextColor2,
              fontFamily: 'Poppins-SemiBold',
              fontSize: isSmall
                ? ButtonTextFontSize.small
                : isMedium
                ? ButtonTextFontSize.medium
                : ButtonTextFontSize.large,
            },
          ]}
        >
          Enter Location Manually
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
