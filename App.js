import { StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Navigator from './Navigation/Navigator';
import Matches from './Screens/AppScreen/MyCricketScreens/Matches';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import StartMatch from './Components/MyCricketComponent/StartMatch';
import Test from './Test';
const App = () => {

  // const insets = useSafeAreaInsets();
  // console.log("StatusBar Height:", insets.top);
  return (
    <SafeAreaProvider>
      <Navigator />
    </SafeAreaProvider>
    // <StartMatch/>
    // <Matches/>
    // <SafeAreaView style={{ flex: 1, backgroundColor: "#ebe7e7ff" }}>
    //   <StatusBar backgroundColor={"red"}/>
    // <SafeAreaProvider>
    //   <Test/>
    // </SafeAreaProvider>
    // </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({})