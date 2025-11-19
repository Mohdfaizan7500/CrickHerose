import { FlatList, Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import THEME from '../../Constants/color'
import { s, vs } from 'react-native-size-matters'
import { GroundsIcon, GroupIcon, ListIcon, LockIcon } from '../../Assets/Icons/SVGIcons'

const Batting = () => {

  const Theme = false;
  const colors = Theme ? THEME.dark : THEME.light;

  // Static data with 5 items
const battingData = [
    {
      id: 1,
      title: "Leather Ball",
      category: "WW",
      image: "https://images.unsplash.com/photo-1592913400093-e50d0c0d7455?w=600&auto=format&fit=crop&q=60",
      mainTitle: "Full Stats, Full Story",
      description: "Track every run, wicket, and pattern that defines your game with PRO",
      buttonText: "Try PRO Free"
    },
    {
      id: 2,
      title: "Tennis Ball",
      category: "ODI",
      image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&auto=format&fit=crop&q=60",
      mainTitle: "Complete Analysis",
      description: "Get detailed insights into your batting performance and improvements",
      buttonText: "Upgrade Now"
    },
    {
      id: 3,
      title: "Test Match",
      category: "TEST",
      image: "https://images.unsplash.com/photo-1626968368074-2e0bd16c94e4?w=600&auto=format&fit=crop&q=60",
      mainTitle: "Advanced Statistics",
      description: "Deep dive into your batting patterns with professional analytics",
      buttonText: "View Details"
    },
    {
      id: 4,
      title: "T20 Format",
      category: "T20",
      image: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=600&auto=format&fit=crop&q=60",
      mainTitle: "Power Hitting Stats",
      description: "Analyze your strike rate, boundary percentage and more",
      buttonText: "Get PRO"
    },
    {
      id: 5,
      title: "Practice Sessions",
      category: "PRAC",
      image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&auto=format&fit=crop&q=60",
      mainTitle: "Training Progress",
      description: "Monitor your practice sessions and skill development over time",
      buttonText: "Start Tracking"
    },
    {
      id: 6,
      title: "One Day International",
      category: "ODI",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=60",
      mainTitle: "ODI Performance",
      description: "Comprehensive analysis of your 50-over match performances",
      buttonText: "Analyze Now"
    },
    {
      id: 7,
      title: "Domestic Cricket",
      category: "DOM",
      image: "https://images.unsplash.com/photo-1553778263-73a83babd9e1?w=600&auto=format&fit=crop&q=60",
      mainTitle: "Domestic Records",
      description: "Track your performance in domestic tournaments and leagues",
      buttonText: "View Stats"
    },
    {
      id: 8,
      title: "Net Practice",
      category: "NET",
      image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=600&auto=format&fit=crop&q=60",
      mainTitle: "Practice Analytics",
      description: "Detailed analysis of your net session performances",
      buttonText: "Track Practice"
    },
    {
      id: 9,
      title: "Tournament Play",
      category: "TRN",
      image: "https://images.unsplash.com/photo-1518091043644-c1d445bba2c5?w=600&auto=format&fit=crop&q=60",
      mainTitle: "Tournament Stats",
      description: "Complete tournament performance analysis and insights",
      buttonText: "View Tournament"
    },
    {
      id: 10,
      title: "Season Review",
      category: "SEASON",
      image: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=600&auto=format&fit=crop&q=60",
      mainTitle: "Season Summary",
      description: "Comprehensive review of your entire season performance",
      buttonText: "Review Season"
    },
    {
      id: 11,
      title: "Power Hitting",
      category: "PWR",
      image: "https://images.unsplash.com/photo-1519452635269-0c38943b2c3e?w=600&auto=format&fit=crop&q=60",
      mainTitle: "Power Analysis",
      description: "Measure your hitting power and boundary scoring ability",
      buttonText: "Check Power"
    },
    {
      id: 12,
      title: "Technique Analysis",
      category: "TECH",
      image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=600&auto=format&fit=crop&q=60",
      mainTitle: "Technical Breakdown",
      description: "Detailed analysis of your batting technique and form",
      buttonText: "Analyze Technique"
    },
    {
      id: 13,
      title: "Match Pressure",
      category: "PRESS",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&auto=format&fit=crop&q=60",
      mainTitle: "Pressure Performance",
      description: "How you perform under different match situations and pressure",
      buttonText: "View Pressure Stats"
    },
    {
      id: 14,
      title: "Batting Partnerships",
      category: "PART",
      image: "https://images.unsplash.com/photo-1552667466-07770ae11039?w=600&auto=format&fit=crop&q=60",
      mainTitle: "Partnership Analysis",
      description: "Analyze your batting partnerships and running between wickets",
      buttonText: "Check Partnerships"
    },
    {
      id: 15,
      title: "Career Progression",
      category: "CAREER",
      image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&auto=format&fit=crop&q=60",
      mainTitle: "Career Timeline",
      description: "Track your batting progress and milestones over your career",
      buttonText: "View Career"
    }
  ];
  return (
    <View style={styles.container}>
      <FlatList
        data={battingData}
        ListHeaderComponent={() => (
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Overall
            </Text>
            <View style={{flexDirection:"row",alignItems:"center",gap:s(5),backgroundColor:colors.cyan,
              paddingStart:s(10),
              paddingVertical:s(5),
              borderTopLeftRadius:s(40),
              borderBottomLeftRadius:s(40)
            }}>
              <GroupIcon width={s(20)} height={s(20)} fill={colors.white} />
              <Text style={{fontSize:s(12),fontWeight:'600',color:colors.white,paddingRight:s(5)}}>Compare</Text>
            </View>
          </View>
        )}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.headerContainer}>
              <Text style={styles.title}>{item.title}</Text>
              <View style={{ flexDirection: "row", alignItems: "center", gap: s(7) }}>
                <Text style={{ color: colors.cyan }}>{item.category} </Text>
                <ListIcon width={s(18)} height={s(18)} fill={THEME.light.gray[600]} />
              </View>
            </View>
            <ImageBackground
              style={{ flex: 1 }}
              resizeMode='cover'
              source={{ uri: item.image }}>
              <View style={styles.subContainer}>
                <LockIcon width={s(50)} height={s(50)} fill={colors.gray[500]} />
                <Text style={styles.Title}>{item.mainTitle}</Text>
                <Text style={styles.subtitle}>{item.description}</Text>
                <TouchableOpacity style={styles.btn}>
                  <Text style={styles.btnText}>{item.buttonText}</Text>
                </TouchableOpacity>
              </View>
            </ImageBackground>
          </View>
        )}
      />
    </View>
  )
}

export default Batting

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.light.bg,
  },
  card: {
    width: "100%",
    height: vs(300),
    backgroundColor:THEME.light.border,
    marginBottom: s(10)
  },
  headerContainer: {
    backgroundColor: THEME.light.bg,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: s(10),
    paddingVertical: s(10)
  },
  title: {
    fontSize: s(14),
    fontWeight: '700'
  },
  subContainer: {
    backgroundColor: '#00000073',
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: s(20)
  },
  btn: {
    backgroundColor: THEME.light.cyan,
    paddingHorizontal: s(20),
    paddingVertical: s(8),
    borderRadius: s(3),
    marginTop: s(10)
  },
  btnText: {
    color: THEME.light.white
  },
  Title: {
    color: THEME.light.white,
    fontSize: s(16),
    marginTop: s(10)
  },
  subtitle: {
    color: THEME.light.white,
    textAlign: "center",
    fontSize: s(14),
    marginTop: s(10)
  },
  footer: {
    paddingVertical:s(5),
    // alignItems: 'center',
  
    flexDirection:'row',
    justifyContent:"space-between",
    paddingStart:s(10),
    backgroundColor: THEME.light.bg,
  },
  footerText: {
    fontSize: s(16),
    fontWeight: '600',
    color: THEME.light.text
  }
})