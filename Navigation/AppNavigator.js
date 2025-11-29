import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import Home from '../Screens/AppScreen/Home';
import BottomTabs from '../Navigation/BottomTabs';
import Drawer from '../Navigation/Drawer';
import CommentScreen from '../Screens/AppScreen/Homescreen/CommentScreen';
import StorwItem from '../Screens/AppScreen/StorTabScreens/StorwItem'
import BannerScreen from '../Components/CommonComponents/BannerScreen';
const AppNavigator = () => {
    const Stack = createStackNavigator();
    return (
        <Stack.Navigator screenOptions={{ animation: "slide_from_right", headerShown: false }}>

            <Stack.Screen name='Drawer' component={Drawer} />
            <Stack.Screen name='CommentScreen' component={CommentScreen} options={{ animation: "slide_from_bottom" }} />
            <Stack.Screen name='StorwItem' component={StorwItem} options={{ animation: "slide_from_right" }} />
            <Stack.Screen name='BannerScreen' component={BannerScreen}/>



        </Stack.Navigator>
    )
}

export default AppNavigator

const styles = StyleSheet.create({})