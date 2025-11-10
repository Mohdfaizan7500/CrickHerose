import { Image, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import THEME from '../Constants/color'
import { s } from 'react-native-size-matters'

const Splash = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar translucent backgroundColor={THEME.light.primary} barStyle={'light-content'} />
      <Image source={require('../Assets/images/ceicheroicon.png')}
      style={{width:s(150), height:s(150)}}
      />

    </SafeAreaView>
  )
}

export default Splash

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: THEME.light.primary
  }
})