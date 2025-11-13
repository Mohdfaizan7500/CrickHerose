import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const Matches = () => {
  return (
    <SafeAreaView style={styles.conatiner}>
      <Text>Matches</Text>
    </SafeAreaView>
  )
}

export default Matches

const styles = StyleSheet.create({
    conatiner:{
        flex:1,
        // backgroundColor:"red"
    }
})