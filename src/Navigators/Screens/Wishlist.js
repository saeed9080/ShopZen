import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { RegularTextFontSize, ButtonTextFontSize } from '../../utils/Fontsize';
import { WishlistStyles } from '../../utils/Style';
import useResponsive from '../../hooks/useResponsive';

export default function Wishlist({ savedItems, toggleSave, navigation }) {
  const { isSmall } = useResponsive();
  const renderSavedItem = ({ item }) => (
    <TouchableOpacity
      style={WishlistStyles.productCard} // Wahi HomeScreen wala style
      onPress={() => navigation.navigate('ProductDetails', { product: item })}
    >
      {/* Top right par heart icon - bilkul grid design ki tarah */}
      <TouchableOpacity
        style={WishlistStyles.wishlistBtn}
        onPress={() => toggleSave(item)}
      >
        <Ionicons name="heart" size={18} color="#FF4D4D" />
      </TouchableOpacity>

      <Image source={{ uri: item.image }} style={WishlistStyles.productImg} />

      <Text
        style={[
          WishlistStyles.productName,
          {
            fontSize: isSmall
              ? RegularTextFontSize.small
              : RegularTextFontSize.medium,
          },
        ]}
        numberOfLines={2}
      >
        {item.name}
      </Text>

      <View style={WishlistStyles.priceRow}>
        <Text
          style={[
            WishlistStyles.currentPrice,
            { fontSize: RegularTextFontSize.medium },
          ]}
        >
          {item.price}
        </Text>
        <Text
          style={[
            WishlistStyles.oldPrice,
            { fontSize: RegularTextFontSize.small },
          ]}
        >
          {item.oldPrice}
        </Text>
      </View>

      <View style={WishlistStyles.ratingRow}>
        <Ionicons name="star" size={14} color="#FFD700" />
        <Text
          style={[
            WishlistStyles.ratingText,
            { fontSize: RegularTextFontSize.small },
          ]}
        >
          {item.rating}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={WishlistStyles.container}>
      {/* Custom Header */}
      <View style={WishlistStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
        <Text
          style={[
            WishlistStyles.headerTitle,
            {
              fontSize: isSmall
                ? ButtonTextFontSize.medium
                : ButtonTextFontSize.large,
            },
          ]}
        >
          Saved Items
        </Text>
        <TouchableOpacity
          style={WishlistStyles.notification}
          onPress={() => navigation.navigate('Notifications')}
        >
          <Ionicons name="notifications-outline" size={25} color="#555" />
        </TouchableOpacity>
      </View>

      {/* Item Count */}
      <View style={WishlistStyles.countContainer}>
        <Text
          style={[
            WishlistStyles.countText,
            {
              fontSize: isSmall
                ? RegularTextFontSize.medium
                : RegularTextFontSize.large,
            },
          ]}
        >
          {savedItems.length}
        </Text>
      </View>

      {savedItems.length > 0 ? (
        <FlatList
          data={savedItems}
          keyExtractor={item => item.id}
          renderItem={renderSavedItem}
          numColumns={2} // Grid layout ke liye
          columnWrapperStyle={WishlistStyles.columnWrapperStyle}
          contentContainerStyle={WishlistStyles.contentContainerStyle}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        /* Empty State Design based on saved empty.png */
        <View style={WishlistStyles.emptyContainer}>
          <View style={WishlistStyles.iconCircle}>
            <Ionicons name="heart-outline" size={60} color="#452CE8" />
          </View>
          <Text
            style={[
              WishlistStyles.emptyTitle,
              {
                fontSize: isSmall
                  ? ButtonTextFontSize.medium
                  : ButtonTextFontSize.large,
              },
            ]}
          >
            No Saved Items
          </Text>
          <Text
            style={[
              WishlistStyles.emptySubtitle,
              {
                fontSize: isSmall
                  ? RegularTextFontSize.small
                  : RegularTextFontSize.medium,
              },
            ]}
          >
            You haven't saved any items yet. Start exploring and save your
            favorites!
          </Text>
          <TouchableOpacity
            style={WishlistStyles.exploreBtn}
            onPress={() => navigation.navigate('Home')}
          >
            <Text
              style={[
                WishlistStyles.exploreText,
                {
                  fontSize: isSmall
                    ? RegularTextFontSize.medium
                    : RegularTextFontSize.large,
                },
              ]}
            >
              Explore Now
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  emptyTitle: { fontSize: 22, fontWeight: '700', color: '#323135' },
});
