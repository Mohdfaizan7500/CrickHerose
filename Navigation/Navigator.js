import { StyleSheet, Text, View } from 'react-native'
import React, { useState, useEffect } from 'react'
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import Splash from '../Screens/Splash';
const Navigator = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        checkAuthentication();
    }, []);

    const checkAuthentication = async () => {
        try {
            // Simulate checking for user authentication
            // Replace this with your actual authentication check
            // For example:
            // const userToken = await AsyncStorage.getItem('userToken');
            // const userData = await AsyncStorage.getItem('userData');
            
            // Simulate API call or token check
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // For demo, setting to false to show AuthNavigator
            // Change this based on your actual authentication logic
            setIsAuthenticated(true);
            
        } catch (error) {
            console.error('Auth check error:', error);
            setIsAuthenticated(false);
        } finally {
            setIsLoading(false);
        }
    };

    // Show Splash screen while loading
    if (isLoading) {
        return <Splash />;
    }

    return (
        <NavigationContainer>
            {
                isAuthenticated ?
                    <AppNavigator />
                    :
                    <AuthNavigator />
            }
        </NavigationContainer>
    )
}

export default Navigator;

const styles = StyleSheet.create({})