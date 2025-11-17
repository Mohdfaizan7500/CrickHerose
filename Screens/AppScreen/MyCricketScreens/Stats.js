import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
// import Matches from './Matches'
import Matches from '../../../Components/MyCricketComponent/Matches';

const Stats = () => {
  return (
    <Matches tabsname={['Batting', 'Bowling', 'Fielding', 'Captain']} />

  )
}

export default Stats

const styles = StyleSheet.create({})