import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import Home from '../Screens/AppScreen/Home';
import BottomTabs from '../Navigation/BottomTabs';
import Drawer from '../Navigation/Drawer';
const AppNavigator = () => {
    const Stack = createStackNavigator();
    return (
        <Stack.Navigator screenOptions={{ animation: "slide_from_right", headerShown: false }}>
            
            <Stack.Screen name='Drawer' component={Drawer} />

        </Stack.Navigator>
    )
}

export default AppNavigator

const styles = StyleSheet.create({})