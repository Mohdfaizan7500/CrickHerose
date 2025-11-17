import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Matches from '../../../Components/MyCricketComponent/Matches'

const MatchesScreen = () => {
  return (
    <Matches tabsname={['My Matches', 'Played', 'Netowrk', 'All']} />
  )
}

export default MatchesScreen

const styles = StyleSheet.create({})