import { Dimensions, FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import THEME from '../../Constants/color'
import { s } from 'react-native-size-matters'
import { AcademiesIcon, CommentatorsIcon, FitnessIcon, GroundsIcon, HomeIcon, NetsIcon, OrganisersIcon, PersonalCohingIcon, ScoreIcon, StoreIcon, StreamersIcon, UmpaireIcon } from '../../Assets/Icons/SVGIcons'

const Community = () => {

  const size= s(40) ;
  const color = THEME.light.gray[500];
  const communityData = [
    { id: '1', name: 'Scorers', icon: <ScoreIcon width={s(size)} height={s(size)} fill={color} /> },
    { id: '2', name: 'Umpires', icon: <UmpaireIcon width={s(size)} height={s(size)} fill={color}/> },
    { id: '3', name: 'Commentators', icon: <CommentatorsIcon width={s(size)} height={s(size)} fill={color}/>  },
    { id: '4', name: 'Streamers', icon: <StreamersIcon width={s(size)} height={s(size)} stroke={color}/>  },
    { id: '5', name: 'Organisers', icon: <OrganisersIcon width={s(size)} height={s(size)} fill={color}/>  },
    { id: '6', name: 'Academies', icon: <AcademiesIcon width={s(size)} height={s(size)} fill={color}/>  },
    { id: '7', name: 'Grounds', icon: <GroundsIcon width={s(size)} height={s(size)} fill={color} />  },
    { id: '8', name: 'Shops', icon: <StoreIcon width={s(size)} height={s(size)} stroke={color}/>  },
    { id: '9', name: 'Physio & Fitness', icon: <FitnessIcon width={s(size)} height={s(size)} fill={color}/>  },
    { id: '10', name: 'Personal Coaching', icon: <PersonalCohingIcon width={s(size)} height={s(size)} stroke={color}/>  },
    { id: '11', name: 'Box Cricket & Nets', icon: <NetsIcon width={s(size)} height={s(size)} stroke={color}/>  },
  ]

  return (
    <SafeAreaView style={styles.conatiner}>
      <Text style={styles.heading}>
        Cricket Community in <Text style={{ color: THEME.light.cyan }}>Moradabad</Text>
      </Text>
      <FlatList
        data={communityData}
        contentContainerStyle={styles.FlatlistContainer}
        numColumns={3}
        renderItem={({ item }) => (
          <View style={styles.Card}>
            {item.icon}
            {/* <Text style={styles.icon}>{item.icon}</Text> */}
            <Text style={styles.name}>{item.name}</Text>
          </View>
        )}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  )
}

export default Community

const styles = StyleSheet.create({
  conatiner: {
    flex: 1,
    backgroundColor: THEME.light.white,
  },
  heading: {
    fontSize: s(14),
    color: THEME.light.text,
    fontWeight: '500',
    paddingTop: s(10),
    paddingStart: s(15)
  },
  Card: {
    width: Dimensions.get('window').width / 3 - s(15),
    height: Dimensions.get('window').width / 3 - s(10),
    justifyContent: "center",
    alignItems: "center",
    borderRadius: s(12),
    borderWidth: s(1.5),
    // elevation: 3,
    borderColor: THEME.light.gray[200],
    backgroundColor: THEME.light.white,
    marginHorizontal: s(5),
    padding: s(10),
  },
  FlatlistContainer: {
    paddingTop: s(20),
    alignItems: "center",
    gap: s(10),
    paddingBottom: s(20),
  },
  icon: {
    fontSize: s(24),
    marginBottom: s(8),
  },
  name: {
    fontSize: s(10),
    fontWeight: '500',
    color: THEME.light.text,
    textAlign: 'center',
  }
})