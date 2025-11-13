import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ForYouScreen from './Homescreen/ForYouScreen';
import ClubScreen from './Homescreen/ClubScreen';
import THEME from '../../Constants/color';
import { s } from 'react-native-size-matters';

const Home = () => {
  const TopTabs = createMaterialTopTabNavigator();

  // Custom label component for Club tab
  const ClubLabel = ({ focused, color }) => (
    <View style={styles.labelContainer}>
      <View style={styles.proBadge}>
        <Text style={styles.proText}>Pro</Text>
      </View>
      <Text style={[styles.tabText, { color }]}>Club</Text>

    </View>
  );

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
        options={{
          tabBarLabel: ({ focused, color }) => (
            <ClubLabel focused={focused} color={color} />
          )
        }}
      />
    </TopTabs.Navigator>
  )
}

export default Home

const styles = StyleSheet.create({
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(10)
  },
  tabText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  proBadge: {
    backgroundColor: THEME.light.cyan,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 1,
    marginLeft: 6,
  },
  proText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
})