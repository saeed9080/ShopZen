import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/SplashScreen/SplashScreen';
import OnboardingScreen from '../screens/OnbordingScreen/OnboardingScreen';
import LoginOptions from '../screens/Auth/LoginOptions';
import Login from '../screens/Auth/Login';
import Signup from '../screens/Auth/Signup';
import ForgetPassword from '../screens/Auth/ForgetPassword/ForgetPassword';
import OTPVerify from '../screens/Auth/ForgetPassword/OTPVerify';
import CreateNewPassword from '../screens/Auth/ForgetPassword/CreateNewPassword';
import LocationAccess from '../screens/Location/LocationAccess';
import LocationSearch from '../screens/Location/LocationSearch';
import HomeScreen from './Screens/HomeScreen';
import Notifications from '../screens/Notification/Notifications';
import SearchScreen from '../screens/SearchScreen/SearchScreen';
import SearchResult from '../screens/SearchScreen/SearchResults';
import ProductDetails from '../screens/ProductDetails/ProductDetails';
import AllReviews from '../screens/AllReviews/AllReviews';
import DashboardNavigation from './DashboardNavigation';

const Stack = createNativeStackNavigator();

export default function Navigation() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="SplashScreen"
        component={SplashScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="OnboardingScreen"
        component={OnboardingScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="LoginOptions"
        component={LoginOptions}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Login"
        component={Login}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Signup"
        component={Signup}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ForgetPassword"
        component={ForgetPassword}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="OTPVerify"
        component={OTPVerify}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CreateNewPassword"
        component={CreateNewPassword}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="LocationAccess"
        component={LocationAccess}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="LocationSearch"
        component={LocationSearch}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="DashboardNavigation"
        component={DashboardNavigation}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Notifications"
        component={Notifications}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SearchScreen"
        component={SearchScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SearchResult"
        component={SearchResult}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetails}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="AllReviews"
        component={AllReviews}
        options={{
          headerShown: false,
          presentation: 'modal', // iOS par sheet wala look dega
          animation: 'slide_from_bottom', // Android ke liye
        }}
      />
    </Stack.Navigator>
  );
}
