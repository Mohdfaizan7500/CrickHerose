import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import THEME from '../Constants/color'
import LottieView from 'lottie-react-native'
import { s } from 'react-native-size-matters'

const LoadingScreen = () => {
    return (
        <View style={styles.container}>
            <LottieView
                source={require('../Assets/video/Connection lost.json')}
                style={{ width: s(200), height: s(200) }}
                loop
                autoPlay
            />
            <Text>Loading ...</Text>
        </View>
    )
}

export default LoadingScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: THEME.light.bg,
        justifyContent: "center",
        alignItems: "center",

    }
})