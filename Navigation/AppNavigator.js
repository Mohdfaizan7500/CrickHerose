import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import Home from '../Screens/AppScreen/Home';
import BottomTabs from '../Navigation/BottomTabs'
const AppNavigator = () => {
    const Stack = createStackNavigator();
    return (
        <Stack.Navigator screenOptions={{animation:"slide_from_right"}}>
            {/* <Stack.Screen name='Home' component={Home} /> */}
            <Stack.Screen name='BottomTabs' component={BottomTabs}/>

        </Stack.Navigator>
    )
}

export default AppNavigator

const styles = StyleSheet.create({})