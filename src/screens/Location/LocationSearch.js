import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import React, { useState } from 'react';
import { LocationSearchStyles } from '../../utils/Style';
import useResponsive from '../../hooks/useResponsive';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../utils/Fontsize';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import Geolocation from 'react-native-geolocation-service';
import { getAddressFromCoords } from './locationHelper';
import { GOOGLE_MAPS_API_KEY } from '../../utils/Constants';

export default function LocationSearch({ navigation }) {
  const { getResponsiveValue } = useResponsive();
  const [location, setLocation] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const useCurrentLocation = () => {
    setLoading(true);
    Geolocation.getCurrentPosition(
      async position => {
        const { latitude, longitude } = position.coords;

        const address = await getAddressFromCoords(latitude, longitude);
        setLoading(false);
        if (address) {
          selectLocation(address);
        } else {
          alert('Unable to resolve address from coordinates.');
        }
      },
      error => {
        setLoading(false);
        alert('Unable to get current location');
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
    );
  };

  // API Call Execution
  const fetchPlaces = async text => {
    if (text.trim().length < 2) {
      setResults([]);
      return;
    }

    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(
          text,
        )}&key=${GOOGLE_MAPS_API_KEY}&components=country:pk`,
      );

      const json = await res.json();

      if (json.predictions) {
        const data = json.predictions.map(item => ({
          id: item.place_id, // ✅ Unique Google Place ID instead of index
          name: item.description,
        }));
        setResults(data);
      }
    } catch (error) {
      console.error('Places Search Error:', error);
    }
  };
  const handleSearch = text => {
    setLocation(text);
    fetchPlaces(text);
  };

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
              fontSize: getResponsiveValue(BoldTextFontSize),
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
                fontSize: getResponsiveValue(RegularTextFontSize),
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
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#452CE8" />
        ) : (
          <>
            <MaterialDesignIcons name="map-marker" size={35} color="#452CE8" />
            <Text
              style={[
                LocationSearchStyles.buttonText,
                { fontSize: getResponsiveValue(ButtonTextFontSize) },
              ]}
            >
              Use my current location
            </Text>
          </>
        )}
      </TouchableOpacity>

      <View style={LocationSearchStyles.searchResultsContainer}>
        <Text
          style={[
            LocationSearchStyles.searchResultText,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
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
                  fontSize: getResponsiveValue(RegularTextFontSize),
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
