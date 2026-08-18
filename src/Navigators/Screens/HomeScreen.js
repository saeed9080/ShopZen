import {
  View,
  Text,
  TextInput,
  Alert,
  ScrollView,
  Image,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { HomeScreenStyles } from '../../utils/Style';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import useResponsive from '../../hooks/useResponsive';
import { ButtonTextFontSize, RegularTextFontSize } from '../../utils/Fontsize';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';

const { width } = Dimensions.get('window');
const BANNER_WIDTH = width - 32; // Responsive padding balance

// Banner Dummy Data
const banners = [
  {
    id: '1',
    image:
      'https://marketplace.canva.com/EAE6GJRFBO8/2/0/1600w/canva-red-and-white-modern-online-sale-and-discount-banner-EQntJWpYr4w.jpg',
  },
  {
    id: '2',
    image:
      'https://previews.123rf.com/images/vectorgift/vectorgift1812/vectorgift181200194/126819633-sale-banner-template-design-super-sale-for-online-shopping-vector-illustration.jpg',
  },
  {
    id: '3',
    image:
      'https://png.pngtree.com/png-clipart/20230526/original/pngtree-sale-landing-page-banner-template-promo-shopping-discount-banner-png-image_9170587.png',
  },
];

// Dummy Data
const categories = [
  { id: '1', name: 'Fashion', icon: 'shirt-outline' },
  { id: '2', name: 'Fitness', icon: 'barbell-outline' },
  { id: '3', name: 'Living', icon: 'bed-outline' },
  { id: '4', name: 'Games', icon: 'game-controller-outline' },
  { id: '5', name: 'Stationery', icon: 'pencil-outline' },
  { id: '6', name: 'Beauty', icon: 'brush-outline' },
  { id: '7', name: 'Electronics', icon: 'laptop-outline' },
];

const products = [
  {
    id: '1',
    name: 'Portable Neck Fan',
    price: '$40',
    category: 'Electronics',
    oldPrice: '$60',
    rating: '4.8 (120)',
    image:
      'https://harcheez.pk/wp-content/uploads/2023/05/6c0f2c3d586bb54b2fc149c5e7eb70d9.jpg_720x720.jpg_.webp',
  },
  {
    id: '2',
    name: 'Refurbished Echo Dot',
    price: '$40',
    category: 'Electronics',
    oldPrice: '$60',
    rating: '4.8 (120)',
    image:
      'https://m.media-amazon.com/images/I/61xVBvs6zhL._AC_UF894,1000_QL80_.jpg',
  },
  {
    id: '3',
    name: 'Ring Stick Up Cam',
    price: '$40',
    category: 'Electronics',
    oldPrice: '$60',
    rating: '4.8 (120)',
    image:
      'https://powerhouseexpress.com.pk/cdn/shop/files/ring-stick-up-battery-camera-3_c5fe21e1-7014-4c34-8f6f-750a8795dba1.webp?v=1772654000&width=1946',
  },
  {
    id: '4',
    name: "Women's Swing Tunic",
    price: '$40',
    category: 'Fashion', // Yeh fashion hai
    oldPrice: '$60',
    rating: '4.8 (120)',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIWwtwoyWT1WGXtnolyJjNALH6r9ZC9lpelA&s',
  },
];

export default function HomeScreen({
  navigation,
  savedItems = [],
  toggleSave,
  selectedLocation,
  addToCart,
}) {
  const { getResponsiveValue } = useResponsive();
  const [location, setLocation] = useState(null);
  const [search, setSearch] = useState('');

  // Banner Autoplay Logic
  const bannerRef = useRef(null);
  // const [activeBanner, setActiveBanner] = useState(0);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     let nextIndex =
  //       activeBanner === banners.length - 1 ? 0 : activeBanner + 1;
  //     setActiveBanner(nextIndex);
  //     bannerRef.current?.scrollToIndex({ index: nextIndex, animated: true });
  //   }, 3000);
  //   return () => clearInterval(interval);
  // }, [activeBanner]);
  const activeIndexRef = useRef(0);

  // Safe Autoplay Effect
  useEffect(() => {
    const interval = setInterval(() => {
      let nextIndex =
        activeIndexRef.current === banners.length - 1
          ? 0
          : activeIndexRef.current + 1;
      activeIndexRef.current = nextIndex;
      bannerRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  React.useEffect(() => {
    if (selectedLocation) {
      setLocation(selectedLocation);
    }
  }, [selectedLocation]);

  // Product Render Function for FlatList
  const renderProduct = ({ item }) => {
    // Check karo ke kya ye item saved hai?
    const isSaved = savedItems.some(s => s.id === item.id);
    return (
      <TouchableOpacity
        style={HomeScreenStyles.productCard}
        onPress={() =>
          navigation.navigate('ProductDetails', {
            product: item,
            addToCart,
          })
        }
      >
        <TouchableOpacity
          style={HomeScreenStyles.wishlistBtn}
          onPress={() => toggleSave(item)} // Yahan se logic toggle hogi
        >
          <Ionicons
            name={isSaved ? 'heart' : 'heart-outline'}
            size={18}
            color={isSaved ? '#FF4D4D' : '#000'}
          />
        </TouchableOpacity>
        <Image
          source={{ uri: item.image }}
          style={HomeScreenStyles.productImg}
        />
        <Text
          style={[
            HomeScreenStyles.productName,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
            },
          ]}
          numberOfLines={2}
        >
          {item.name}
        </Text>
        <View style={HomeScreenStyles.priceRow}>
          <Text
            style={[
              HomeScreenStyles.currentPrice,
              {
                fontSize: getResponsiveValue(RegularTextFontSize),
              },
            ]}
          >
            {item.price}
          </Text>
          <Text
            style={[
              HomeScreenStyles.oldPrice,
              {
                fontSize: getResponsiveValue(RegularTextFontSize),
              },
            ]}
          >
            {item.oldPrice}
          </Text>
        </View>
        <View style={HomeScreenStyles.ratingRow}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text
            style={[
              HomeScreenStyles.ratingText,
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
  };
  return (
    <SafeAreaView style={HomeScreenStyles.container}>
      {/* Header Section */}
      <View style={HomeScreenStyles.LNContainer}>
        <View style={HomeScreenStyles.locationContainer}>
          <Text
            style={[
              HomeScreenStyles.locationHeading,
              {
                fontSize: getResponsiveValue(RegularTextFontSize),
              },
            ]}
          >
            Location
          </Text>
          {location && (
            <View style={HomeScreenStyles.location}>
              <Text
                style={[
                  HomeScreenStyles.locationText,
                  {
                    fontSize: getResponsiveValue(RegularTextFontSize),
                  },
                ]}
              >
                {location}
              </Text>
            </View>
          )}
        </View>
        <TouchableOpacity
          style={HomeScreenStyles.notification}
          onPress={() => navigation.navigate('Notifications')}
        >
          <Ionicons name="notifications-outline" size={25} color="#555" />
        </TouchableOpacity>
      </View>
      {/* Search Bar */}
      <View style={HomeScreenStyles.searchWrapper}>
        <Ionicons name={'search-outline'} size={25} color="#68656E" />
        <TextInput
          style={[
            HomeScreenStyles.input,
            {
              fontSize: getResponsiveValue(RegularTextFontSize),
            },
          ]}
          onFocus={() => navigation.navigate('SearchScreen')} // <--- Yahan navigate karwa dein
          showSoftInputOnFocus={false} // Taki home par keyboard na khule, direct switch ho jaye
          placeholder="Find your favorite items"
          keyboardType="default"
          value={search}
          onChangeText={text => setSearch(text)}
        />
        <MaterialDesignIcons
          name={'line-scan'}
          size={25}
          color="#68656E"
          onPress={() => {
            // Handle scan action
            Alert.alert('Scan feature coming soon!');
          }}
        />
      </View>
      {/* Main Content inside FlatList to avoid Nested Scroll Error */}
      <FlatList
        data={products}
        keyExtractor={item => item.id}
        renderItem={renderProduct}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Categories Section - Original structure kept */}
            <View style={HomeScreenStyles.sectionHeader}>
              <Text
                style={[
                  HomeScreenStyles.sectionTitle,
                  {
                    fontSize: getResponsiveValue(ButtonTextFontSize),
                  },
                ]}
              >
                Categories
              </Text>
              <TouchableOpacity>
                <Text
                  style={[
                    HomeScreenStyles.viewAll,
                    {
                      fontSize: RegularTextFontSize.small,
                    },
                  ]}
                >
                  View All
                </Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ marginBottom: 20 }}
            >
              {categories.map(item => (
                <View key={item.id} style={HomeScreenStyles.catItem}>
                  <View style={HomeScreenStyles.catIconBox}>
                    <Ionicons name={item.icon} size={24} color="#555" />
                  </View>
                  <Text
                    style={[
                      HomeScreenStyles.catText,
                      {
                        fontSize: getResponsiveValue(RegularTextFontSize),
                      },
                    ]}
                  >
                    {item.name}
                  </Text>
                </View>
              ))}
            </ScrollView>

            {/* Banner Section - Now with FlatList Autoplay */}
            <View style={HomeScreenStyles.bannerContainer}>
              <FlatList
                ref={bannerRef}
                data={banners}
                horizontal
                pagingEnabled
                keyExtractor={item => item.id}
                showsHorizontalScrollIndicator={false}
                onScrollToIndexFailed={() => {}}
                renderItem={({ item }) => (
                  <Image
                    source={{ uri: item.image }}
                    style={{
                      width: BANNER_WIDTH,
                      height: 160,
                      borderRadius: 15,
                    }}
                    resizeMode="cover"
                  />
                )}
              />
            </View>

            <Text
              style={[
                HomeScreenStyles.sectionTitle,
                {
                  marginBottom: 10,
                  fontSize: getResponsiveValue(ButtonTextFontSize),
                },
              ]}
            >
              Hot Deals
            </Text>
          </>
        }
      />
    </SafeAreaView>
  );
}
