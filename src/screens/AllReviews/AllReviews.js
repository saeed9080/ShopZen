import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import {
  BoldTextFontSize,
  ButtonTextFontSize,
  RegularTextFontSize,
} from '../../utils/Fontsize';
import { SafeAreaView } from 'react-native-safe-area-context';
import useResponsive from '../../hooks/useResponsive';
import { AllReviewsStyles } from '../../utils/Style';

export default function AllReviews({ navigation, route }) {
  const { product } = route.params || {};
  const { getResponsiveValue } = useResponsive();
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', '5 Star', '4 Star', '3 Star', '2 Star'];
  // Dummy Reviews Data
  const reviewsData = [
    {
      id: '1',
      user: 'Shipon',
      rating: 5,
      date: 'June 15, 2024',
      title: 'Great Shopping Experience!',
      comment: "I've been using ShopSnap for a while now...",
      images: [product?.image, product?.image],
    },
    {
      id: '2',
      user: 'Zeeshan',
      rating: 4,
      date: 'June 12, 2024',
      title: 'Quality is Awesome',
      comment: 'The product quality exceeded my expectations.',
      images: [],
    },
  ];

  // Dynamic Filter Logic
  const filteredReviews = reviewsData.filter(item => {
    if (activeFilter === 'All') return true;
    const targetRating = parseInt(activeFilter.split(' ')[0], 10);
    return item.rating === targetRating;
  });

  const renderReviewItem = ({ item }) => (
    <View style={AllReviewsStyles.reviewCard}>
      <View style={AllReviewsStyles.reviewHeader}>
        <View style={AllReviewsStyles.starRow}>
          {[1, 2, 3, 4, 5].map(s => (
            <Ionicons
              key={s}
              name="star"
              size={14}
              color={s <= item.rating ? '#FFD700' : '#EEE'}
            />
          ))}
          <Text style={AllReviewsStyles.reviewerName}> {item.user}</Text>
        </View>
        <Text
          style={[
            AllReviewsStyles.reviewDate,
            {
              fontSize: RegularTextFontSize.small,
            },
          ]}
        >
          {item.date}
        </Text>
      </View>

      <Text
        style={[
          AllReviewsStyles.reviewTitleText,
          {
            fontSize: getResponsiveValue(RegularTextFontSize),
          },
        ]}
      >
        {item.title}
      </Text>
      <Text
        style={[
          AllReviewsStyles.reviewComment,
          {
            fontSize: getResponsiveValue(RegularTextFontSize),
          },
        ]}
      >
        {item.comment}
      </Text>

      {item.images?.length > 0 && (
        <View style={AllReviewsStyles.imageRow}>
          {item.images.map((img, index) => (
            <Image
              key={index}
              source={{ uri: img }}
              style={AllReviewsStyles.reviewImg}
            />
          ))}
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={AllReviewsStyles.container}>
      {/* Header */}
      <View style={AllReviewsStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={28} color="black" />
        </TouchableOpacity>
        <Text
          style={[
            AllReviewsStyles.headerTitle,
            {
              fontSize: getResponsiveValue(ButtonTextFontSize),
            },
          ]}
        >
          Review & Ratings
        </Text>
        <View style={{ width: 28 }} />
      </View>

      {/* Summary Section */}
      <View style={AllReviewsStyles.summaryBox}>
        <View style={AllReviewsStyles.ratingInfo}>
          <Text
            style={[
              AllReviewsStyles.bigRatingText,
              {
                fontSize: getResponsiveValue(BoldTextFontSize),
              },
            ]}
          >
            4.8/5
          </Text>
          <Text
            style={[
              AllReviewsStyles.totalReviewsText,
              {
                fontSize: getResponsiveValue(RegularTextFontSize),
              },
            ]}
          >
            Based on 105 Reviews
          </Text>
        </View>
        <View style={AllReviewsStyles.starsSummary}>
          {/* Yahan aap rating bars design kar sakte hain */}
          {[5, 4, 3, 2, 1].map(num => (
            <View key={num} style={AllReviewsStyles.barRow}>
              <Text
                style={[
                  AllReviewsStyles.barNum,
                  {
                    fontSize: getResponsiveValue(RegularTextFontSize) - 2,
                  },
                ]}
              >
                {num}
              </Text>
              <View style={AllReviewsStyles.barBg}>
                <View
                  style={[AllReviewsStyles.barFill, { width: `${num * 15}%` }]}
                />
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Filter Chips */}
      <View style={AllReviewsStyles.filterChips}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20 }}
        >
          {filters.map(f => (
            <TouchableOpacity
              key={f}
              onPress={() => setActiveFilter(f)}
              style={[
                AllReviewsStyles.chip,
                activeFilter === f && AllReviewsStyles.activeChip,
              ]}
            >
              <Text
                style={[
                  AllReviewsStyles.chipText,
                  activeFilter === f && AllReviewsStyles.activeChipText,
                ]}
              >
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredReviews}
        keyExtractor={item => item.id}
        renderItem={renderReviewItem}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}
