import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { SearchResultsStyles } from '../../utils/Style';
import { ButtonTextFontSize, RegularTextFontSize } from '../../utils/Fontsize';
import useResponsive from '../../hooks/useResponsive';
import { SafeAreaView } from 'react-native-safe-area-context';

const searchResults = [
  {
    id: '1',
    name: 'Fitbit Versa 4 Fitness Smartwatch',
    price: '$40',
    oldPrice: '$60',
    rating: '4.8 (120)',
    image: 'https://m.media-amazon.com/images/I/61Xg6PPrpWL._AC_SL1500_.jpg',
  },
  {
    id: '2',
    name: 'Apple Watch SE (2nd Gen)',
    price: '$40',
    oldPrice: '$60',
    rating: '4.8 (120)',
    image: 'https://m.media-amazon.com/images/I/71Lfnk5un9L._AC_SL1500_.jpg',
  },
  {
    id: '3',
    name: 'Garmin vívoactive 5, Health and Fitness',
    price: '$40',
    oldPrice: '$60',
    rating: '4.8 (120)',
    image: 'https://m.media-amazon.com/images/I/5187p89I39L._AC_SL1000_.jpg',
  },
  {
    id: '4',
    name: 'AGPTEK Smart Watch for Women',
    price: '$40',
    oldPrice: '$60',
    rating: '4.8 (120)',
    image: 'https://m.media-amazon.com/images/I/71uS5+v6YAL._AC_SL1500_.jpg',
  },
  {
    id: '5',
    name: 'GRV Smart Watch for iOS and Android',
    price: '$40',
    oldPrice: '$60',
    rating: '4.8 (120)',
    image: 'https://m.media-amazon.com/images/I/61fPSuYfI3L._AC_SL1500_.jpg',
  },
  {
    id: '6',
    name: 'Garmin Venu 3 Slate Stainless Steel',
    price: '$40',
    oldPrice: '$60',
    rating: '4.8 (120)',
    image: 'https://m.media-amazon.com/images/I/619v-JvH9pL._AC_SL1500_.jpg',
  },
];

export default function SearchResult({ route, navigation }) {
  const { getResponsiveValue } = useResponsive();
  const { query } = route.params || { query: 'Smart Watch' };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={SearchResultsStyles.card}
      onPress={() => navigation.navigate('ProductDetails', { product: item })}
      activeOpacity={0.8}
    >
      <View style={SearchResultsStyles.imageContainer}>
        <Image
          source={{ uri: item.image }}
          style={SearchResultsStyles.productImg}
        />
        <TouchableOpacity
          style={SearchResultsStyles.wishlistBtn}
          onPress={() => console.log('Wishlist Toggled', item.id)}
        >
          <Ionicons name="heart-outline" size={18} color="#000" />
        </TouchableOpacity>
      </View>

      <Text
        style={[
          SearchResultsStyles.productName,
          {
            fontSize: getResponsiveValue(RegularTextFontSize),
          },
        ]}
        numberOfLines={2}
      >
        {item.name}
      </Text>

      <View style={SearchResultsStyles.priceRow}>
        <Text
          style={[
            SearchResultsStyles.currentPrice,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
            },
          ]}
        >
          {item.price}
        </Text>
        <Text
          style={[
            SearchResultsStyles.oldPrice,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
            },
          ]}
        >
          {item.oldPrice}
        </Text>
      </View>

      <View style={SearchResultsStyles.ratingRow}>
        <Ionicons name="star" size={14} color="#FFD700" />
        <Text
          style={[
            SearchResultsStyles.ratingText,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
            },
          ]}
        >
          {item.rating}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={SearchResultsStyles.container}>
      {/* Custom Header */}
      <View style={SearchResultsStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
        <Text
          style={[
            SearchResultsStyles.headerTitle,
            {
              fontSize: getResponsiveValue(ButtonTextFontSize),
            },
          ]}
        >
          {query}
        </Text>
        <View style={SearchResultsStyles.alignHeaderTitle} />
      </View>

      {/* Item Count */}
      <View style={SearchResultsStyles.countContainer}>
        <Text
          style={[
            SearchResultsStyles.countText,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
            },
          ]}
        >
          {searchResults.length} Items Found
        </Text>
      </View>

      <FlatList
        data={searchResults}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={SearchResultsStyles.columnWrapper}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={SearchResultsStyles.contentContainerStyle}
      />
    </SafeAreaView>
  );
}
