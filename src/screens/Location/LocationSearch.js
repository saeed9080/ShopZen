import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  FlatList,
} from 'react-native';
import React, { useState } from 'react';
import { LocationSearchStyles } from '../../utils/Style';
import useResponsive from '../../hooks/useResponsive';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../utils/Fontsize';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import Geolocation from 'react-native-geolocation-service';
import { getAddressFromCoords } from './locationHelper';

export default function LocationSearch({ navigation }) {
  const { isSmall, isMedium, isLarge } = useResponsive();
  const [location, setLocation] = useState('');
  const [results, setResults] = useState([]);

  const useCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      async position => {
        const { latitude, longitude } = position.coords;

        const address = await getAddressFromCoords(latitude, longitude);

        if (address) {
          setResults([{ id: '1', name: address }]);
        }
      },
      error => {
        alert('Unable to get current location');
      },
      { enableHighAccuracy: true },
    );
  };

  // const useCurrentLocation = () => {
  //   Geolocation.getCurrentPosition(
  //     position => {
  //       const coords = `${position.coords.latitude}, ${position.coords.longitude}`;
  //       setResults([{ id: '1', name: coords }]);
  //     },
  //     error => {
  //       console.log(error);
  //       alert('Unable to get current location');
  //     },
  //     { enableHighAccuracy: true },
  //   );
  // };

  const handleSearch = async text => {
    setLocation(text);

    if (text.length < 2) {
      setResults([]);
      return;
    }

    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${text}&key=AIzaSyCHxBDFVN6gM7dMBo-OfK5_tK4Z527zidQ&components=country:pk`,
      );

      const json = await res.json();

      const data = json.predictions.map((item, index) => ({
        id: index.toString(),
        name: item.description,
      }));

      setResults(data);
    } catch (error) {
      console.log(error);
    }
  };

  // const handleSearch = text => {
  //   setLocation(text);
  //   if (text.trim() !== '') {
  //     // Dummy result — in production, call Google Places API here
  //     setResults([{ id: '1', name: text }]);
  //   } else {
  //     setResults([]);
  //   }
  // };

  const selectLocation = name => {
    navigation.navigate('DashboardNavigation', { selectedLocation: name });
  };

  return (
    <SafeAreaView style={LocationSearchStyles.container}>
      <View style={LocationSearchStyles.textContainer}>
        <Text
          style={[
            LocationSearchStyles.boldText,
            {
              fontSize: isSmall
                ? BoldTextFontSize.small
                : isMedium
                ? BoldTextFontSize.medium
                : BoldTextFontSize.large,
            },
          ]}
        >
          Enter Your Location
        </Text>
      </View>

      <View style={LocationSearchStyles.inputContainer}>
        <View style={LocationSearchStyles.inputWrapper}>
          <MaterialDesignIcons name="magnify" size={22} color="#888" />
          <TextInput
            style={[
              LocationSearchStyles.input,
              {
                fontSize: isSmall
                  ? RegularTextFontSize.small
                  : isMedium
                  ? RegularTextFontSize.medium
                  : RegularTextFontSize.large,
              },
            ]}
            placeholder="Find your location"
            value={location}
            onChangeText={handleSearch}
          />
          {location.length > 0 && (
            <MaterialDesignIcons
              name="close-circle-outline"
              size={22}
              color="#888"
              onPress={() => {
                setLocation('');
                setResults([]);
              }}
            />
          )}
        </View>
      </View>

      <TouchableOpacity
        style={LocationSearchStyles.buttonContainer}
        onPress={useCurrentLocation}
      >
        <MaterialDesignIcons name="map-marker" size={35} color="#452CE8" />
        <Text
          style={[
            LocationSearchStyles.buttonText,
            {
              fontSize: isSmall
                ? ButtonTextFontSize.small
                : isMedium
                ? ButtonTextFontSize.medium
                : ButtonTextFontSize.large,
            },
          ]}
        >
          Use my current location
        </Text>
      </TouchableOpacity>

      <View style={LocationSearchStyles.searchResultsContainer}>
        <Text
          style={[
            LocationSearchStyles.searchResultText,
            {
              fontSize: isSmall
                ? RegularTextFontSize.small
                : isMedium
                ? RegularTextFontSize.medium
                : RegularTextFontSize.large,
            },
          ]}
        >
          Search Results
        </Text>
      </View>

      <FlatList
        data={results}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={LocationSearchStyles.searchResult}
            onPress={() => selectLocation(item.name)}
          >
            <Text
              style={[
                LocationSearchStyles.resultText,
                {
                  fontSize: isSmall
                    ? RegularTextFontSize.small
                    : isMedium
                    ? RegularTextFontSize.medium
                    : RegularTextFontSize.large,
                },
              ]}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
