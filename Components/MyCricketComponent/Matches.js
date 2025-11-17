import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState, useRef } from 'react'
import { s, vs } from 'react-native-size-matters'
import THEME from '../../Constants/color'
// import THEME from '../../../Constants/color'

const Matches = ({ onScrollToNext ,tabsname}) => {
    console.log('tabs:',tabsname)
  const tabs = tabsname ||  ['My Matches', 'Played', 'Network', 'All']
  const [activeTab, setActiveTab] = useState(0)
  const scrollViewRef = useRef(null)
  const isScrolling = useRef(false)

  // Array of different colors for each screen
  const screenColors = [
    '#FF6B6B', // Red
    '#4ECDC4', // Teal
    '#45B7D1', // Blue
    '#96CEB4', // Green
  ]

  // Handle tab press
  const handleTabPress = (index) => {
    setActiveTab(index)
    scrollViewRef.current?.scrollTo({
      x: Dimensions.get('window').width * index,
      animated: true
    })
  }

  // Handle scroll event to update active tab
  const handleScroll = (event) => {
    if (!isScrolling.current) return

    const contentOffsetX = event.nativeEvent.contentOffset.x
    const screenWidth = Dimensions.get('window').width
    const currentIndex = Math.round(contentOffsetX / screenWidth)
    setActiveTab(currentIndex)

    // Check if user is trying to scroll beyond the last tab
    const isAtLastTab = currentIndex === tabs.length - 1
    const scrollDistance = contentOffsetX - (screenWidth * currentIndex)

    // If at last tab and scrolling right with significant momentum
    if (isAtLastTab && scrollDistance > 100 && onScrollToNext) {
      onScrollToNext()
      isScrolling.current = false
    }
  }

  const handleScrollBegin = () => {
    isScrolling.current = true
  }

  const handleScrollEnd = (event) => {
    isScrolling.current = false
    const contentOffsetX = event.nativeEvent.contentOffset.x
    const screenWidth = Dimensions.get('window').width
    const currentIndex = Math.round(contentOffsetX / screenWidth)

    // If user ended scroll beyond the last tab
    if (currentIndex >= tabs.length - 1 && contentOffsetX > (screenWidth * (tabs.length - 1)) + 50) {
      onScrollToNext?.()
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollViewContent}
        >
          {tabs.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.tab}
              onPress={() => handleTabPress(index)}
            >
              <View style={[
                styles.tabContainer,
                activeTab === index
                  ? styles.activeTab
                  : styles.inactiveTab
              ]}>
                <Text style={[
                  styles.textTitle,
                  activeTab === index
                    ? styles.activeText
                    : styles.inactiveText
                ]}>
                  {item}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollviewStyle}
        onScroll={handleScroll}
        onScrollBeginDrag={handleScrollBegin}
        onMomentumScrollEnd={handleScrollEnd}
        scrollEventThrottle={16}
      >
        {tabs.map((tab, index) => (
          <View
            key={index}
            style={[
              styles.screen,
              { backgroundColor: screenColors[index] }
            ]}
          >
            <Text style={styles.screenText}>Screen: {index + 1}</Text>
            <Text style={styles.screenText}>Tab: {tab}</Text>
            <Text style={styles.screenText}>Color: {screenColors[index]}</Text>
            {index === tabs.length - 1 && (
              <Text style={styles.hintText}>Swipe right to go to Tournaments →</Text>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  )
}

export default Matches

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e2dcd3ff'
  },
  header: {
    width: "100%",
    backgroundColor: THEME.light.bg,
    paddingVertical: s(10),
    alignItems: "center"
  },
  scrollViewContent: {
    alignItems: "center",
    paddingHorizontal: s(10),
  },
  tab: {
    alignItems: "center",
    justifyContent: "center",
  },
  tabContainer: {
    paddingHorizontal: s(14),
    paddingVertical: s(5),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: s(100),
    marginHorizontal: s(5)
  },
  activeTab: {
    backgroundColor: THEME.light.cyan,
  },
  inactiveTab: {
    backgroundColor: THEME.light.gray[200],
    borderRadius: s(100)
  },
  textTitle: {
    fontSize: s(10),
    fontWeight: '500',
  },
  activeText: {
    color: THEME.light.white,
    fontWeight: '700',
  },
  inactiveText: {
    color: THEME.light.text,
  },
  screen: {
    width: Dimensions.get('window').width,
    justifyContent: "center",
    alignItems: "center",
    padding: s(20)
  },
  scrollviewStyle: {
    flexGrow: 1,
  },
  screenText: {
    fontSize: s(18),
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: s(10),
    textAlign: 'center'
  },
  hintText: {
    fontSize: s(16),
    color: '#fff',
    fontStyle: 'italic',
    marginTop: s(30),
    textAlign: 'center',
    fontWeight: '600'
  }
})