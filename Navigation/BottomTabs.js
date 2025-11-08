import { StyleSheet } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../Screens/AppScreen/Home';
import Looking from '../Screens/AppScreen/Looking';
import MyCricket from '../Screens/AppScreen/MyCricket';
import Community from '../Screens/AppScreen/Community';
import StoreScreen from '../Screens/AppScreen/StoreScreen'
// import Fontisto from 'react-native-vector-icons/Fontisto';
// import Fontisto from '@react-native-vector-icons/Fontisto';

const Tabs = createBottomTabNavigator();

const BottomTabs = () => {
    return (
        <Tabs.Navigator
            screenOptions={{
                headerShown: false, // optional, hides header
                tabBarActiveTintColor: '#ff0000', // optional, active tab color
            }}
        >
            <Tabs.Screen
                name='Home'
                component={Home}
            // options={{
            //     tabBarIcon: ({ color, size }) => (
            //         <Fontisto name="house" color={color} size={size} />
            //     ),
            //     tabBarLabel: 'Home', // optional
            // }}
            />
            <Tabs.Screen
                name='Looking'
                component={Looking}

            />
            <Tabs.Screen
                name='MyCricket'
                component={MyCricket}

            />
            <Tabs.Screen
                name='Community'
                component={Community}

            />
            <Tabs.Screen
                name='StoreScreen'
                component={StoreScreen}

            />
        </Tabs.Navigator>
    );
};

export default BottomTabs;

const styles = StyleSheet.create({});
