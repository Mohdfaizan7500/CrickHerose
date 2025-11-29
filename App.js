import { StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Navigator from './Navigation/Navigator';
import {ReduxProvider} from './ReduxProvider/ReduxProvider';
const App = () => {

  return (
    <ReduxProvider>
      <Navigator />
    </ReduxProvider>

  )
}

export default App

const styles = StyleSheet.create({})