import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  SectionList,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { NotificationStyles } from '../../utils/Style';
import {
  RegularTextFontSize,
  BoldTextFontSize,
  ButtonTextFontSize,
} from '../../utils/Fontsize';
import useResponsive from '../../hooks/useResponsive';

export default function Notifications({ navigation }) {
  const { isSmall } = useResponsive();
  // Dummy data: Is array ko khali [] kar ke dekhen Empty State check karne ke liye
  const [notifications, setNotifications] = useState([
    {
      title: 'Today',
      data: [
        {
          id: '1',
          title: '30% Special Discount!',
          desc: 'Special promotion only valid today.',
          icon: 'pricetag-outline',
          type: 'promo',
        },
      ],
    },
    {
      title: 'Yesterday',
      data: [
        {
          id: '2',
          title: 'Top Up E-wallet Successfully!',
          desc: 'You have top up your e-wallet.',
          icon: 'wallet-outline',
          type: 'wallet',
        },
        {
          id: '3',
          title: 'New Service Available!',
          desc: 'Now you can track order in real-time.',
          icon: 'location-outline',
          type: 'service',
        },
      ],
    },
    {
      title: 'June 15, 2024',
      data: [
        {
          id: '4',
          title: 'Credit Card Connected!',
          desc: 'Credit card has been linked.',
          icon: 'card-outline',
          type: 'wallet',
        },
        {
          id: '5',
          title: 'Account Setup Successfully!',
          desc: 'Your account has been created.',
          icon: 'person-outline',
          type: 'account',
        },
      ],
    },
  ]);

  return (
    <SafeAreaView style={NotificationStyles.container}>
      {/* Header */}
      <View style={NotificationStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
        <Text
          style={[
            NotificationStyles.headerTitle,
            {
              fontSize: BoldTextFontSize.medium,
            },
          ]}
        >
          Notifications
        </Text>
        <View />
      </View>

      {notifications.length > 0 ? (
        <SectionList
          sections={notifications}
          keyExtractor={item => item.id}
          stickySectionHeadersEnabled={false}
          renderSectionHeader={({ section: { title } }) => (
            <Text
              style={[
                NotificationStyles.sectionHeader,
                {
                  fontSize: isSmall
                    ? RegularTextFontSize.medium
                    : RegularTextFontSize.large,
                },
              ]}
            >
              {title}
            </Text>
          )}
          renderItem={({ item }) => (
            <View style={NotificationStyles.itemContainer}>
              <View style={NotificationStyles.iconBox}>
                <Ionicons name={item.icon} size={24} color="black" />
              </View>
              <View style={NotificationStyles.textContainer}>
                <Text
                  style={[
                    NotificationStyles.itemTitle,
                    {
                      fontSize: isSmall
                        ? RegularTextFontSize.small
                        : RegularTextFontSize.medium,
                    },
                  ]}
                >
                  {item.title}
                </Text>
                <Text
                  style={[
                    NotificationStyles.itemDesc,
                    {
                      fontSize: RegularTextFontSize.small,
                    },
                  ]}
                >
                  {item.desc}
                </Text>
              </View>
            </View>
          )}
          ItemSeparatorComponent={() => (
            <View style={NotificationStyles.separator} />
          )}
          contentContainerStyle={{ paddingHorizontal: 20 }}
        />
      ) : (
        // Empty State Component
        <View style={NotificationStyles.emptyContainer}>
          <View style={NotificationStyles.bellCircle}>
            <Ionicons
              name="notifications-outline"
              size={80}
              color={NotificationStyles.placeholderTextColor}
            />
          </View>
          <Text
            style={[
              NotificationStyles.emptyTitle,
              {
                fontSize: isSmall
                  ? ButtonTextFontSize.medium
                  : ButtonTextFontSize.large,
              },
            ]}
          >
            You haven’t gotten any notifications yet!
          </Text>
          <Text
            style={[
              NotificationStyles.emptyDesc,
              {
                fontSize: isSmall
                  ? RegularTextFontSize.medium
                  : RegularTextFontSize.large,
              },
            ]}
          >
            We’ll alert you when something cool happens.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}
