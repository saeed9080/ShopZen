import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { ProductDetailsStyles } from '../../utils/Style';
import useResponsive from '../../hooks/useResponsive';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../utils/Fontsize';

export default function ProductDetails({ route, navigation }) {
  const { product } = route.params;
  const [selectedSize, setSelectedSize] = useState('L');
  const [selectedColor, setSelectedColor] = useState('Black');
  const [isReviewsVisible, setReviewsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const { isSmall } = useResponsive();

  const colors = [
    { name: 'Red', code: '#E44343' },
    { name: 'Purple', code: '#8A43E4' },
    { name: 'Black', code: '#2D2D2D' },
    { name: 'Blue', code: '#4361E4' },
    { name: 'Pink', code: '#E443BF' },
  ];

  const sizes = ['S', 'M', 'L', 'XL', 'XXI'];

  return (
    <SafeAreaView style={ProductDetailsStyles.container}>
      {/* Header */}
      <View style={ProductDetailsStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={28} color="black" />
        </TouchableOpacity>
        <Text
          style={[
            ProductDetailsStyles.headerTitle,
            {
              fontSize: isSmall
                ? ButtonTextFontSize.medium
                : ButtonTextFontSize.large,
            },
          ]}
        >
          Product Details
        </Text>
        <View style={ProductDetailsStyles.emptyView} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={ProductDetailsStyles.productImageContainer}>
          {/* Main Product Image */}
          <Image
            source={{ uri: product.image }}
            style={ProductDetailsStyles.mainImage}
            resizeMode="contain"
          />
          <TouchableOpacity style={ProductDetailsStyles.wishlistBtn}>
            <Ionicons name="heart-outline" size={26} color="black" />
          </TouchableOpacity>
        </View>
        {/* Thumbnail Row */}
        <View style={ProductDetailsStyles.thumbnailRow}>
          {[1, 2, 3, 4, 5].map((_, i) => (
            <Image
              key={i}
              source={{ uri: product.image }}
              style={ProductDetailsStyles.thumbnail}
            />
          ))}
        </View>

        <View style={ProductDetailsStyles.contentPadding}>
          <Text
            style={[
              ProductDetailsStyles.productTitle,
              {
                fontSize: isSmall
                  ? ButtonTextFontSize.medium
                  : ButtonTextFontSize.large,
              },
            ]}
          >
            {product.name}
          </Text>

          <View style={ProductDetailsStyles.priceRow}>
            <Text
              style={[
                ProductDetailsStyles.price,
                {
                  fontSize: isSmall
                    ? ButtonTextFontSize.medium
                    : ButtonTextFontSize.large,
                },
              ]}
            >
              {product.price}
            </Text>
            <View style={ProductDetailsStyles.ratingBadge}>
              <Ionicons name="star" size={16} color="#FFD700" />
              <Text
                style={[
                  ProductDetailsStyles.ratingText,
                  {
                    fontSize: isSmall
                      ? RegularTextFontSize.small
                      : RegularTextFontSize.medium,
                  },
                ]}
              >
                {' '}
                4.3 (16 Review)
              </Text>
            </View>
          </View>

          {/* Product Description */}
          <Text
            style={[
              ProductDetailsStyles.sectionTitle,
              {
                fontSize: isSmall
                  ? ButtonTextFontSize.small
                  : ButtonTextFontSize.medium,
              },
            ]}
          >
            Product Details
          </Text>
          <View>
            <Text
              style={[
                ProductDetailsStyles.description,
                {
                  fontSize: isSmall
                    ? RegularTextFontSize.small
                    : RegularTextFontSize.medium,
                },
              ]}
              numberOfLines={isExpanded ? 0 : 3}
            >
              Made from responsibly sourced materials and with the Gap ethos in
              mind, our everyday essentials come in a wide range of fits, sizes,
              and colors. This classic crewneck sweatshirt is made from soft
              cotton fleece and features a relaxed fit, ribbed cuffs and hem,
              and a small embroidered logo on the chest. It's the perfect
              layering piece for any season.
            </Text>

            {/* Read More Button - Isse Text ke bahar rakha hai taaki cut na ho */}
            <TouchableOpacity
              onPress={() => setIsExpanded(!isExpanded)}
              style={ProductDetailsStyles.readMoreBtn}
            >
              <Text style={ProductDetailsStyles.readMore}>
                {isExpanded ? 'Read Less' : 'Read More...'}
              </Text>
            </TouchableOpacity>
          </View>

          {product.category === 'Fashion' ? (
            <>
              {/* Size Selection */}
              <Text
                style={[
                  ProductDetailsStyles.sectionTitle,
                  {
                    fontSize: isSmall
                      ? ButtonTextFontSize.small
                      : ButtonTextFontSize.medium,
                  },
                ]}
              >
                Select Size
              </Text>
              <View style={ProductDetailsStyles.sizeRow}>
                {sizes.map(size => (
                  <TouchableOpacity
                    key={size}
                    onPress={() => setSelectedSize(size)}
                    style={[
                      ProductDetailsStyles.sizeBox,
                      selectedSize === size &&
                        ProductDetailsStyles.selectedSizeBox,
                    ]}
                  >
                    <Text
                      style={[
                        ProductDetailsStyles.sizeText,
                        selectedSize === size &&
                          ProductDetailsStyles.selectedSizeText,
                      ]}
                    >
                      {size}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Color Selection */}
              <Text
                style={[
                  ProductDetailsStyles.sectionTitle,
                  {
                    fontSize: isSmall
                      ? ButtonTextFontSize.small
                      : ButtonTextFontSize.medium,
                  },
                ]}
              >
                Select Color: {selectedColor}
              </Text>
              <View style={ProductDetailsStyles.colorRow}>
                {colors.map(color => (
                  <TouchableOpacity
                    key={color.name}
                    onPress={() => setSelectedColor(color.name)}
                    style={[
                      ProductDetailsStyles.colorCircle,
                      { backgroundColor: color.code },
                      selectedColor === color.name &&
                        ProductDetailsStyles.selectedColorCircle,
                    ]}
                  />
                ))}
              </View>
            </>
          ) : (
            <>
              {/* Color Selection */}
              <Text
                style={[
                  ProductDetailsStyles.sectionTitle,
                  {
                    fontSize: isSmall
                      ? ButtonTextFontSize.small
                      : ButtonTextFontSize.medium,
                  },
                ]}
              >
                Select Color: {selectedColor}
              </Text>
              <View style={ProductDetailsStyles.colorRow}>
                {colors.map(color => (
                  <TouchableOpacity
                    key={color.name}
                    onPress={() => setSelectedColor(color.name)}
                    style={[
                      ProductDetailsStyles.colorCircle,
                      { backgroundColor: color.code },
                      selectedColor === color.name &&
                        ProductDetailsStyles.selectedColorCircle,
                    ]}
                  />
                ))}
              </View>
            </>
          )}

          {/* Ratings & Reviews Accordion */}
          <TouchableOpacity
            style={ProductDetailsStyles.accordionHeader}
            onPress={() => setReviewsVisible(!isReviewsVisible)}
          >
            <Text
              style={[
                ProductDetailsStyles.sectionTitle,
                {
                  fontSize: isSmall
                    ? ButtonTextFontSize.small
                    : ButtonTextFontSize.medium,
                },
              ]}
            >
              Rating & Reviews
            </Text>
            <Ionicons
              name={isReviewsVisible ? 'chevron-up' : 'chevron-down'}
              size={24}
              color="black"
            />
          </TouchableOpacity>

          {isReviewsVisible && (
            <View style={ProductDetailsStyles.reviewContent}>
              <View style={ProductDetailsStyles.overallRatingRow}>
                <Text
                  style={[
                    ProductDetailsStyles.bigRating,
                    {
                      fontSize: isSmall
                        ? BoldTextFontSize.medium
                        : BoldTextFontSize.large,
                    },
                  ]}
                >
                  4.8/5
                </Text>
                <View>
                  <Text
                    style={[
                      ProductDetailsStyles.overallText,
                      {
                        fontSize: isSmall
                          ? RegularTextFontSize.small
                          : RegularTextFontSize.medium,
                      },
                    ]}
                  >
                    Overall Rating
                  </Text>
                  <Text
                    style={[
                      ProductDetailsStyles.totalRatings,
                      {
                        fontSize: RegularTextFontSize.small,
                      },
                    ]}
                  >
                    105 Ratings
                  </Text>
                </View>
              </View>
              {/* Individual Review Example */}
              <View style={ProductDetailsStyles.reviewCard}>
                <View style={ProductDetailsStyles.starRow}>
                  {[1, 2, 3, 4, 5].map(s => (
                    <Ionicons key={s} name="star" size={14} color="#FFD700" />
                  ))}
                  <Text
                    style={[
                      ProductDetailsStyles.reviewerName,
                      {
                        fontSize: RegularTextFontSize.small,
                      },
                    ]}
                  >
                    Shipon
                  </Text>
                </View>
                <Text
                  style={[
                    ProductDetailsStyles.reviewTitle,
                    {
                      fontSize: isSmall
                        ? RegularTextFontSize.medium
                        : RegularTextFontSize.large,
                    },
                  ]}
                >
                  Great Shopping Experience!
                </Text>
                <Text
                  style={[
                    ProductDetailsStyles.reviewText,
                    {
                      fontSize: isSmall
                        ? RegularTextFontSize.small
                        : RegularTextFontSize.medium,
                    },
                  ]}
                >
                  I've been using ShopSnap for a while now...
                </Text>
                {/* Thumbnail Row */}
                <View style={ProductDetailsStyles.reviewThumbnailRow}>
                  {[1, 2, 3].map((_, i) => (
                    <Image
                      key={i}
                      source={{ uri: product.image }}
                      style={ProductDetailsStyles.thumbnail}
                    />
                  ))}
                </View>
                <Text
                  style={[
                    ProductDetailsStyles.reviewDate,
                    {
                      fontSize: isSmall
                        ? RegularTextFontSize.small
                        : RegularTextFontSize.medium,
                    },
                  ]}
                >
                  Shipon on June 15, 2024
                </Text>
                <TouchableOpacity
                  style={ProductDetailsStyles.viewAllReviews}
                  onPress={() => {
                    setReviewsVisible(!isReviewsVisible);
                    navigation.navigate('AllReviews', { product });
                  }}
                >
                  <Text
                    style={[
                      ProductDetailsStyles.viewAllReviewsText,
                      {
                        fontSize: isSmall
                          ? ButtonTextFontSize.small
                          : ButtonTextFontSize.medium,
                      },
                    ]}
                  >
                    View All 105 Reviews
                  </Text>
                  <Ionicons
                    name={isReviewsVisible ? 'chevron-up' : 'chevron-down'}
                    size={24}
                    color="black"
                  />
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Add to Cart Button */}
      <View style={ProductDetailsStyles.footer}>
        <TouchableOpacity style={ProductDetailsStyles.cartBtn}>
          <Text
            style={[
              ProductDetailsStyles.cartBtnText,
              {
                fontSize: isSmall
                  ? ButtonTextFontSize.small
                  : ButtonTextFontSize.medium,
              },
            ]}
          >
            Add to Cart
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
