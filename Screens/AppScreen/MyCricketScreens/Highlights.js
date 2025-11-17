import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
// import Matches from './Matches'
import Matches from '../../../Components/MyCricketComponent/Matches';

const Highlights = () => {
  return (
    <Matches tabsname={['My Highlights', 'My Downloads']} />

  )
}

export default Highlights

const styles = StyleSheet.create({})