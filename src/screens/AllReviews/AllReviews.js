import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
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
import useResponsive from '../../hooks/useResponsive';

export default function AllReviews({ navigation, route }) {
  const { product } = route.params;
  const { isSmall } = useResponsive();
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
      comment:
        "I've been using ShopSnap for a while now, and I'm consistently impressed with the ease of use and the wide variety of products available.",
      images: [product.image, product.image],
    },
    {
      id: '2',
      user: 'Zeeshan',
      rating: 4,
      date: 'June 12, 2024',
      title: 'Quality is Awesome',
      comment:
        'The product quality exceeded my expectations. Fast delivery as well!',
      images: [],
    },
  ];

  const renderReviewItem = ({ item }) => (
    <View style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        <View style={styles.starRow}>
          {[1, 2, 3, 4, 5].map(s => (
            <Ionicons
              key={s}
              name="star"
              size={14}
              color={s <= item.rating ? '#FFD700' : '#EEE'}
            />
          ))}
          <Text style={styles.reviewerName}> {item.user}</Text>
        </View>
        <Text
          style={[
            styles.reviewDate,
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
          styles.reviewTitleText,
          {
            fontSize: isSmall
              ? RegularTextFontSize.medium
              : RegularTextFontSize.large,
          },
        ]}
      >
        {item.title}
      </Text>
      <Text
        style={[
          styles.reviewComment,
          {
            fontSize: isSmall
              ? RegularTextFontSize.small
              : RegularTextFontSize.medium,
          },
        ]}
      >
        {item.comment}
      </Text>

      {item.images.length > 0 && (
        <View style={styles.imageRow}>
          {item.images.map((img, index) => (
            <Image key={index} source={{ uri: img }} style={styles.reviewImg} />
          ))}
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={28} color="black" />
        </TouchableOpacity>
        <Text
          style={[
            styles.headerTitle,
            {
              fontSize: isSmall
                ? ButtonTextFontSize.medium
                : ButtonTextFontSize.large,
            },
          ]}
        >
          Review & Ratings
        </Text>
        <View style={{ width: 28 }} />
      </View>

      {/* Summary Section */}
      <View style={styles.summaryBox}>
        <View style={styles.ratingInfo}>
          <Text
            style={[
              styles.bigRatingText,
              {
                fontSize: isSmall
                  ? BoldTextFontSize.medium
                  : BoldTextFontSize.large,
              },
            ]}
          >
            4.8/5
          </Text>
          <Text
            style={[
              styles.totalReviewsText,
              {
                fontSize: RegularTextFontSize.small,
              },
            ]}
          >
            Based on 105 Reviews
          </Text>
        </View>
        <View style={styles.starsSummary}>
          {/* Yahan aap rating bars design kar sakte hain */}
          {[5, 4, 3, 2, 1].map(num => (
            <View key={num} style={styles.barRow}>
              <Text
                style={[
                  styles.barNum,
                  {
                    fontSize: RegularTextFontSize.small - 2,
                  },
                ]}
              >
                {num}
              </Text>
              <View style={styles.barBg}>
                <View style={[styles.barFill, { width: `${num * 15}%` }]} />
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Filter Chips */}
      <View style={{ height: 50, marginBottom: 10 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20 }}
        >
          {filters.map(f => (
            <TouchableOpacity
              key={f}
              onPress={() => setActiveFilter(f)}
              style={[styles.chip, activeFilter === f && styles.activeChip]}
            >
              <Text
                style={[
                  styles.chipText,
                  activeFilter === f && styles.activeChipText,
                ]}
              >
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={reviewsData}
        keyExtractor={item => item.id}
        renderItem={renderReviewItem}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  headerTitle: { fontWeight: '700' },
  summaryBox: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bigRatingText: { fontWeight: 'bold' },
  totalReviewsText: { color: '#68656E' },
  barRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  barBg: {
    height: 6,
    width: 100,
    backgroundColor: '#EEE',
    borderRadius: 3,
    marginLeft: 5,
  },
  barFill: { height: 6, backgroundColor: '#FFD700', borderRadius: 3 },
  barNum: { width: 10 },

  // Chips
  chip: {
    paddingHorizontal: 20,
    height: 35,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EEE',
    justifyContent: 'center',
    marginRight: 10,
  },
  activeChip: { backgroundColor: '#4A3AFF', borderColor: '#4A3AFF' },
  chipText: { color: '#68656E' },
  activeChipText: { color: '#FFF' },

  // Review Card
  reviewCard: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  starRow: { flexDirection: 'row', alignItems: 'center' },
  reviewerName: { fontWeight: '600', marginLeft: 5 },
  reviewDate: { color: '#999' },
  reviewTitleText: { fontWeight: '700', marginTop: 10 },
  reviewComment: { color: '#68656E', marginTop: 5, lineHeight: 20 },
  imageRow: { flexDirection: 'row', marginTop: 10 },
  reviewImg: { width: 60, height: 60, borderRadius: 10, marginRight: 10 },
});
