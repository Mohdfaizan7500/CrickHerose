import { StatusBar, StyleSheet } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../Screens/AppScreen/Home';
import Looking from '../Screens/AppScreen/Looking';
import MyCricket from '../Screens/AppScreen/MyCricket';
import Community from '../Screens/AppScreen/Community';
import StoreScreen from '../Screens/AppScreen/StoreScreen';
import { CommunityIcon, CricketIcon, HomeIcon, LookingIcon, StoreIcon } from '../Assets/Icons/SVGIcons';
import THEME from '../Constants/color';
import { SafeAreaInsetsContext, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { s } from 'react-native-size-matters';

const Tabs = createBottomTabNavigator();

const BottomTabs = () => {

    const insets = useSafeAreaInsets();
    console.log("safe insets:", insets);
    console.log("StatusBar Height:", StatusBar.currentHeight);

    return (
        <Tabs.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: THEME.light.primary, // Blue color for active
                tabBarInactiveTintColor: '#8E8E93', // Gray color for inactive
                tabBarStyle: [styles.tabBar, { marginBottom: insets.bottom }],
                tabBarLabelStyle: styles.tabBarLabel,


            }}
        >
            <Tabs.Screen
                name='Home'
                component={Home}
                options={{
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ color, size, focused }) => (
                        <HomeIcon
                            stroke={color}
                            width={size}
                            height={size}
                            opacity={focused ? 1 : 0.7}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name='Looking'
                component={Looking}
                options={{
                    tabBarLabel: 'Looking',
                    tabBarIcon: ({ color, size, focused }) => (
                        <LookingIcon
                            stroke={color}
                            width={size}
                            height={size}
                            opacity={focused ? 1 : 0.7}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name='MyCricket'
                component={MyCricket}
                options={{
                    tabBarLabel: 'My Cricket',
                    tabBarIcon: ({ color, size, focused }) => (
                        <CricketIcon
                            fill={color}
                            width={size}
                            height={size}
                            opacity={focused ? 1 : 0.7}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name='Community'
                component={Community}
                options={{
                    tabBarLabel: 'Community',
                    tabBarIcon: ({ color, size, focused }) => (
                        <CommunityIcon
                            fill={color}
                            width={size}
                            height={size}
                            opacity={focused ? 1 : 0.7}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="Store"
                component={StoreScreen}
                listeners={({ navigation }) => ({
                    tabPress: (e) => {
                        e.preventDefault();  // Stop default tab behavior
                        navigation.navigate("StorwItem"); // Navigate to another screen
                    },
                })}
                options={{
                    tabBarLabel: "Store",
                    tabBarIcon: ({ color, size, focused }) => (
                        <StoreIcon
                            stroke={color}
                            width={size}
                            height={size}
                            opacity={focused ? 1 : 0.7}
                        />
                    ),
                }}
            />
        </Tabs.Navigator>
    );
};

export default BottomTabs;

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: '#ffffff',
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        paddingBottom: 5,
        // marginBottom: s(42),
        paddingTop: 5,
        height: 60,
    },
    tabBarLabel: {
        fontSize: 12,
        fontWeight: '500',
        // marginBottom: 200,
    },
});