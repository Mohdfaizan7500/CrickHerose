import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ForYouScreen from './Homescreen/ForYouScreen';
import ClubScreen from './Homescreen/ClubScreen';

const Home = () => {
  const TopTabs = createMaterialTopTabNavigator();
  
  return (
    <TopTabs.Navigator
      screenOptions={{
        tabBarIndicatorStyle: {
          backgroundColor: '#ffa601ff', // Custom indicator color
        },
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: 'bold',
          textTransform: 'none', // Prevents uppercase transformation
        },
        tabBarStyle: {
          backgroundColor: '#fff', // Tab bar background
        },
        tabBarActiveTintColor: '#e46419ff', // Active tab text color
        tabBarInactiveTintColor: '#6d7075ff', // Inactive tab text color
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