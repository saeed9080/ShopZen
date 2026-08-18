import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './Screens/HomeScreen';
import Wishlist from './Screens/Wishlist';
import Cart from './Screens/Cart';
import Account from './Screens/Account';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { RegularTextFontSize } from '../utils/Fontsize';

const Tab = createBottomTabNavigator();

export default function DashboardNavigation({ route }) {
  const { selectedLocation } = route.params || {};
  // 🔥 Dummy cart count (baad me Redux ya API se laga dena)
  const [cartCount, setCartCount] = useState(3);
  // 🔥 Saved Items ki state yahan rakhein taaki dono screens share kar saken
  const [savedItems, setSavedItems] = useState([]);
  const [cartItems, setCartItems] = useState([
    {
      id: '1',
      name: 'Portable Neck Fan',
      price: 40,
      oldPrice: 60,
      image:
        'https://harcheez.pk/wp-content/uploads/2023/05/6c0f2c3d586bb54b2fc149c5e7eb70d9.jpg_720x720.jpg_.webp',
      quantity: 1,
      category: 'Electronics',
    },
    {
      id: '2',
      name: 'Refurbished Echo Dot',
      price: 40,
      oldPrice: 60,
      image:
        'https://m.media-amazon.com/images/I/61xVBvs6zhL._AC_UF894,1000_QL80_.jpg',
      quantity: 2,
      category: 'Electronics',
    },
  ]);

  // Global Add To Cart Handler
  const addToCart = product => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = id => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, type) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              quantity:
                type === 'plus'
                  ? item.quantity + 1
                  : Math.max(1, item.quantity - 1),
            }
          : item,
      ),
    );
  };

  // Save/Unsave karne ka function
  // const toggleSave = product => {
  //   const isExist = savedItems.find(item => item.id === product.id);
  //   if (isExist) {
  //     setSavedItems(savedItems.filter(item => item.id !== product.id));
  //   } else {
  //     setSavedItems([...savedItems, product]);
  //   }
  // };
  const toggleSave = product => {
    setSavedItems(prev => {
      const isExist = prev.some(item => item.id === product.id);
      if (isExist) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: '#452CE8',
        tabBarInactiveTintColor: 'gray',

        tabBarStyle: {
          height: 60,
          paddingBottom: 5,
        },

        tabBarLabelStyle: {
          fontSize: RegularTextFontSize.small,
        },

        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Wishlist') {
            iconName = focused ? 'heart' : 'heart-outline';
          } else if (route.name === 'Cart') {
            iconName = focused ? 'cart' : 'cart-outline';
          } else if (route.name === 'Account') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return (
            <View>
              <Ionicons name={iconName} size={size} color={color} />

              {/* 🔴 Cart Badge */}
              {route.name === 'Cart' && cartItems.length > 0 && (
                <View
                  style={{
                    position: 'absolute',
                    right: -6,
                    top: -3,
                    backgroundColor: 'red',
                    borderRadius: 10,
                    width: RegularTextFontSize.large + 2,
                    height: RegularTextFontSize.large + 2,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Text
                    style={{
                      color: '#fff',
                      fontSize: RegularTextFontSize.small - 2,
                    }}
                  >
                    {cartItems.length}
                  </Text>
                </View>
              )}
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Home">
        {props => (
          <HomeScreen
            {...props}
            savedItems={savedItems}
            toggleSave={toggleSave}
            selectedLocation={selectedLocation}
            addToCart={addToCart} // Fixed Missing Prop!
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Wishlist">
        {props => (
          <Wishlist
            {...props}
            savedItems={savedItems}
            toggleSave={toggleSave}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Cart">
        {props => (
          <Cart
            {...props}
            cartItems={cartItems}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Account" component={Account} />
    </Tab.Navigator>
  );
}
