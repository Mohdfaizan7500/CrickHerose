import { StyleSheet } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../Screens/AppScreen/Home';
import Looking from '../Screens/AppScreen/Looking';
import MyCricket from '../Screens/AppScreen/MyCricket';
import Community from '../Screens/AppScreen/Community';
import StoreScreen from '../Screens/AppScreen/StoreScreen';
import { CommunityIcon, CricketIcon, HomeIcon, LookingIcon, StoreIcon } from '../Assets/Icons/SVGIcons';
import THEME from '../Constants/color';

const Tabs = createBottomTabNavigator();

const BottomTabs = () => {
    return (
        <Tabs.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: THEME.light.primary,
                tabBarInactiveTintColor: THEME.light.gray[800],
                tabBarStyle: styles.tabBar,
                tabBarLabelStyle: styles.tabBarLabel,

            }}
        >
            <Tabs.Screen
                name='Home'
                component={Home}
                options={{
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
                name='StoreScreen'
                component={StoreScreen}
                options={{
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
        paddingTop: 5,
        height: 60,
    },
    tabBarLabel: {
        fontSize: 12,
        fontWeight: '500',
        color: THEME.light.gray[400],
        marginBottom: 5,
    },
});