import { StatusBar, StyleSheet, Text, TouchableOpacity, View, Animated, FlatList } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import THEME from '../../Constants/color'
import { CrossIcon, PlusIcon, ProfileIcon } from '../../Assets/Icons/SVGIcons';
import { s } from 'react-native-size-matters';

const Looking = () => {
  const Theme = false;
  const colors = Theme ? THEME.dark : THEME.light;

  const [currentWord, setCurrentWord] = useState('Tournaments');
  const words = ['Tournaments ?', 'opponents', 'Ground?', 'Team to join ? ', 'Umpaire?', 'Player ?', 'Team for tournament ?'];
  const [wordIndex, setWordIndex] = useState(0);

  // Tabs data with Moradabad at 0th index (no "All" tab)
  const [tabs, setTabs] = useState([
    { id: '0', name: 'Moradabad', isCity: true },
    { id: '2', name: 'Opponent', isCity: false },
    { id: '3', name: 'team to Join', isCity: false },
    { id: '4', name: 'Player', isCity: false },
    { id: '5', name: 'Teams for tournaments', isCity: false },
    { id: '6', name: 'Ground', isCity: false },
    { id: '7', name: 'Umpire', isCity: false },
    { id: '8', name: 'scorer', isCity: false },
    { id: '9', name: 'commentator', isCity: false }

  ]);

  const [selectedTabs, setSelectedTabs] = useState([]); // Start with no tabs selected

  const slideAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  const animateWord = () => {
    // Reset animations
    slideAnim.setValue(30);
    opacityAnim.setValue(0);

    // Slide up and fade in
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();

    // Hold for 5 seconds, then slide up and fade out
    setTimeout(() => {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -30,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start(() => {
        // Change to next word after animation completes
        const nextIndex = (wordIndex + 1) % words.length;
        setWordIndex(nextIndex);
        setCurrentWord(words[nextIndex]);
      });
    }, 5000);
  };

  useEffect(() => {
    animateWord();
  }, [wordIndex]);

  // Calculate selected count
  const getSelectedCount = () => {
    return selectedTabs.length;
  };

  // Handle tab selection/deselection (only for non-city tabs)
  const handleTabPress = (tabId, isCity) => {
    if (isCity) return; // Don't handle city tab clicks
    
    setSelectedTabs(prevSelected => {
      return prevSelected.includes(tabId)
        ? prevSelected.filter(id => id !== tabId) // Deselect
        : [...prevSelected, tabId]; // Select
    });
  };

  // Check if tab is selected (only for non-city tabs)
  const isTabSelected = (tabId, isCity) => {
    if (isCity) return false; // City tab is never selected
    return selectedTabs.includes(tabId);
  };

  // Render each tab item
  const renderTabItem = ({ item, index }) => (
    <View style={styles.tabItemContainer}>
      <TouchableOpacity
        style={[
          styles.tabItem,
          item.isCity && styles.cityTabItem,
          !item.isCity && isTabSelected(item.id, item.isCity) && styles.activeTabItem
        ]}
        onPress={() => handleTabPress(item.id, item.isCity)}
        disabled={item.isCity} // Disable press for city tab
      >
        <Text style={[
          styles.tabText,
          item.isCity && styles.cityTabText,
          !item.isCity && isTabSelected(item.id, item.isCity) && styles.activeTabText
        ]}>
          {item.isCity ? `Moradabad${getSelectedCount() > 0 ? `+${getSelectedCount()}more` : ''}` : item.name}
        </Text>
        {!item.isCity && isTabSelected(item.id, item.isCity) && (
          <CrossIcon width={s(12)} height={s(12)} fill={THEME.light.white} style={styles.crossIcon} />
        )}
      </TouchableOpacity>
      
      {/* Separator after Moradabad */}
      {item.isCity && (
        <View style={styles.separator} />
      )}
    </View>
  );

  return (
    <View style={styles.conatiner}>
      <StatusBar barStyle={colors.bg} />
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={[styles.headerTitle]} ellipsizeMode='tail'>Looking for </Text>
          <View style={styles.animatedWordContainer}>
            <Animated.Text
              style={[
                styles.animatedText,
                {
                  transform: [{ translateY: slideAnim }],
                  opacity: opacityAnim,
                }
              ]}
              ellipsizeMode={'tail'}
            >
              {currentWord}
            </Animated.Text>
          </View>
        </View>
        <View style={styles.btncontainer}>
          <TouchableOpacity style={styles.btn}>
            <View style={styles.plusIconCircle}>
              <PlusIcon width={s(14)} height={s(14)} stroke={THEME.light.white} />
            </View>
            <Text style={styles.btntext}>Post</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btn}>
            <ProfileIcon width={s(18)} height={s(18)} fill={THEME.light.white} />
            <Text style={styles.btntext}>You</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Horizontal Tabs FlatList */}
      <View style={styles.tabsContainer}>
        <FlatList
          data={tabs}
          renderItem={renderTabItem}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContentContainer}
        />
      </View>
    </View>
  )
}

export default Looking

const styles = StyleSheet.create({
  conatiner: {
    flex: 1,
    backgroundColor: THEME.light.bg
  },
  plusIconCircle: {
    borderWidth: 1,
    width: s(16),
    height: s(16),
    borderRadius: s(30),
    justifyContent: "center",
    alignItems: "center",
    borderColor: THEME.light.white
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.light.cyan,
    paddingHorizontal: s(10),
    paddingVertical: s(7),
    borderRadius: s(100),
    gap: s(5)
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: s(7),
    paddingVertical: s(5),
    minHeight: s(40),
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  animatedWordContainer: {
    height: s(30),
    justifyContent: "center",
    overflow: 'hidden',
  },
  animatedText: {
    color: THEME.light.cyan,
    fontSize: s(13),
    fontWeight: '500',
  },
  btntext: {
    fontSize: s(12),
    color: THEME.light.white,
    fontWeight: '700'
  },
  btncontainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(5)
  },
  headerTitle: {
    fontSize: s(13),
    fontWeight: '500'
  },
  // Tabs Styles
  tabsContainer: {
    paddingVertical: s(8),
    borderBottomWidth: 1,
    borderTopWidth: 1,
    borderColor: '#f0f0f0',

  },
  tabsContentContainer: {
    paddingHorizontal: s(7),
    gap: s(2),
  },
  tabItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabItem: {
    flexDirection: "row",
    backgroundColor: THEME.light.white,
    borderWidth: 1.5,
    borderColor: THEME.light.cyan,
    borderRadius: s(20),
    paddingHorizontal: s(15),
    paddingVertical: s(3),
    alignItems: 'center',
    justifyContent: 'center',
    gap: s(4),
  },
  cityTabItem: {
    borderWidth: 0, // No border for city
    backgroundColor: THEME.light.white, // Same background but no border
  },
  activeTabItem: {
    backgroundColor: THEME.light.cyan,
  },
  tabText: {
    fontSize: s(10),
    color: THEME.light.cyan,
    fontWeight: '400',
  },
  cityTabText: {
    color: THEME.light.cyan,
    fontWeight: '600',
    fontSize: s(12), // Increased font size
    textDecorationLine: 'underline', // Added underline
  },
  activeTabText: {
    color: THEME.light.white,
  },
  crossIcon: {
    marginLeft: s(2),
  },
  separator: {
    width: s(1),
    height: s(20),
    backgroundColor: THEME.light.cyan, // Changed to cyan color
    marginLeft: s(8),
  }
})