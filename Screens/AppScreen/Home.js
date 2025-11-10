import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ForYouScreen from './Homescreen/ForYouScreen';
import ClubScreen from './Homescreen/ClubScreen';
import THEME from '../../Constants/color';

const Home = () => {
  const TopTabs = createMaterialTopTabNavigator();

  return (
    <TopTabs.Navigator
      screenOptions={{
        tabBarIndicatorStyle: {
          backgroundColor: THEME.light.primary, // Custom indicator color
        },
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: 'bold',
          textTransform: 'none', // Prevents uppercase transformation
        },
        tabBarStyle: {
          backgroundColor: '#fff', // Tab bar background
        },
        tabBarActiveTintColor: THEME.light.primary, // Active tab text color
        tabBarInactiveTintColor: THEME.light.muted, // Inactive tab text color
      }}
    >
      <TopTabs.Screen
        name="ForYou"
        component={ForYouScreen}
        options={{ title: 'For You' }}
      />
      <TopTabs.Screen
        name="Club"
        component={ClubScreen}
        options={{ title: 'Club' }}
      />
    </TopTabs.Navigator>
  )
}

export default Home

const styles = StyleSheet.create({})