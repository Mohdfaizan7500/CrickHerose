import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Matches  from '../../../Components/MyCricketComponent/Matches';
const Tournaments = () => {
  return (
    <Matches  tabsname={['My','Participate','Network','All']}/>
  )
}

export default Tournaments

const styles = StyleSheet.create({})