import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
// import Matches from './Matches'
import Matches from '../../../Components/MyCricketComponent/Matches';

const Teams = () => {
  return (
    <Matches tabsname={['My Team', 'Opponents', 'Following']} />

  )
}

export default Teams

const styles = StyleSheet.create({})