import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { SearchScreenStyles } from '../../utils/Style'; // Apni existing style use karein
import useResponsive from '../../hooks/useResponsive';
import { ButtonTextFontSize, RegularTextFontSize } from '../../utils/Fontsize';

export default function SearchScreen({ navigation }) {
  const { isSmall } = useResponsive();
  const [searchText, setSearchText] = useState('');
  const [history, setHistory] = useState([
    'Jeans',
    'Casual clothes',
    'Hoodie',
    'Nike shoes black',
  ]);

  // Filter logic: Check karta hai ke search text history mein hai ya nahi
  const filteredHistory = history.filter(item =>
    item.toLowerCase().includes(searchText.toLowerCase()),
  );

  const removeHistoryItem = itemToRemove => {
    setHistory(history.filter(item => item !== itemToRemove));
  };

  const handleSearch = query => {
    if (query.trim()) {
      navigation.navigate('SearchResult', { query: query });
    }
  };

  return (
    <SafeAreaView style={SearchScreenStyles.container}>
      {/* Header */}
      <TouchableOpacity
        style={SearchScreenStyles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="chevron-back" size={24} color="black" />
      </TouchableOpacity>

      {/* Active Search Input */}
      <View
        style={[
          SearchScreenStyles.searchWrapper,
          searchText.length > 0 && { borderColor: '#4A3AFF' }, // Blue border on typing
        ]}
      >
        <Ionicons
          name="search-outline"
          size={22}
          color={searchText.length > 0 ? '#4A3AFF' : '#68656E'}
        />
        <TextInput
          style={SearchScreenStyles.input}
          autoFocus={true}
          placeholder="Search items..."
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={() => handleSearch(searchText)}
        />
        {searchText.length > 0 && (
          <TouchableOpacity onPress={() => setSearchText('')}>
            <Ionicons name="close-circle" size={20} color="#68656E" />
          </TouchableOpacity>
        )}
      </View>

      {/* Conditional Rendering: History vs No Result */}
      {searchText.length > 0 && filteredHistory.length === 0 ? (
        <View style={SearchScreenStyles.noResultContainer}>
          <Image
            source={require('../../assets/Images/no-result.png')} // Apni image ka path sahi karein
            style={SearchScreenStyles.noResultImage}
            resizeMode="contain"
          />
          <Text
            style={[
              SearchScreenStyles.noResultTitle,
              {
                fontSize: isSmall
                  ? ButtonTextFontSize.medium
                  : ButtonTextFontSize.large,
              },
            ]}
          >
            No Result Found!
          </Text>
        </View>
      ) : (
        <>
          {/* Popular / Recent Searches Header */}
          <View style={SearchScreenStyles.popularSearches}>
            <Text
              style={[
                SearchScreenStyles.popularSearchesText,
                {
                  fontSize: isSmall
                    ? RegularTextFontSize.medium
                    : RegularTextFontSize.large,
                },
              ]}
            >
              {searchText.length > 0 ? 'Suggestions' : 'Popular Searches'}
            </Text>
            {!searchText && (
              <TouchableOpacity onPress={() => setHistory([])}>
                <Text
                  style={[
                    SearchScreenStyles.clearAllText,
                    {
                      fontSize: isSmall
                        ? RegularTextFontSize.small
                        : RegularTextFontSize.medium,
                    },
                  ]}
                >
                  Clear All
                </Text>
              </TouchableOpacity>
            )}
          </View>

          <FlatList
            data={filteredHistory}
            keyExtractor={item => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={SearchScreenStyles.historyItem}
                onPress={() => handleSearch(item)}
              >
                <Text
                  style={[
                    SearchScreenStyles.historyItemText,
                    { fontSize: RegularTextFontSize.large },
                  ]}
                >
                  {item}
                </Text>
                <TouchableOpacity onPress={() => removeHistoryItem(item)}>
                  <Ionicons
                    name="close-circle-outline"
                    size={20}
                    color="#CCC"
                  />
                </TouchableOpacity>
              </TouchableOpacity>
            )}
          />
        </>
      )}
    </SafeAreaView>
  );
}
