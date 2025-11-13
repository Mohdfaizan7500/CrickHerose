import { Dimensions, FlatList, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState, useCallback, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import THEME from '../../Constants/color';
import { s, vs } from 'react-native-size-matters';
import Matches from '../AppScreen/MyCricketScreens/Matches';
import Tournaments from '../AppScreen/MyCricketScreens/Tournaments';
import Teams from '../AppScreen/MyCricketScreens/Teams';
import Stats from '../AppScreen/MyCricketScreens/Stats';
import Highlights from '../AppScreen/MyCricketScreens/Highlights';

const SCREEN_WIDTH = Dimensions.get('window').width;

const MyCricket = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const screenRef = useRef(null);
  const tabRef = useRef(null);

  const tabs = ['Match', 'Tournaments', 'Teams', 'Stats', 'Highlights'];

  const screens = [
    { id: 1, screen: <Matches /> },
    { id: 2, screen: <Tournaments /> },
    { id: 3, screen: <Teams /> },
    { id: 4, screen: <Stats /> },
    { id: 5, screen: <Highlights /> },
  ];

  /** 🔹 Heading & Button text based on selectedTab */
  const headerData = [
    { heading: 'Want to start a match?', button: 'Start', color: THEME.light.cyan },
    { heading: 'Want to host a tournament?', button: 'Register', color: THEME.light.cyan },
    { heading: 'Want to create a new team?', button: 'Create', color: THEME.light.cyan },
    { heading: 'Want to improve your stats?', button: 'Analyze', color: THEME.light.cyan },
    { heading: 'Want to live stream your match?', button: 'Go Live', color: THEME.light.cyan },
  ];

  /** 🔹 When tab is pressed, scroll FlatList horizontally */
  const onTabPress = useCallback((index) => {
    setSelectedTab(index);
    screenRef.current?.scrollToIndex({ index, animated: true });
    tabRef.current?.scrollToIndex({ index, animated: true, viewPosition: 0.5 }); // center active tab
  }, []);

  /** 🔹 When user swipes screen, update active tab and scroll tab bar */
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      const currentIndex = viewableItems[0].index;
      setSelectedTab(currentIndex);
      tabRef.current?.scrollToIndex({ index: currentIndex, animated: true, viewPosition: 0.5 });
    }
  }).current;

  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });

  const renderTab = useCallback(
    ({ item, index }) => {
      const isActive = selectedTab === index;
      return (
        <Pressable
          style={[
            styles.tab,
            isActive && {
              borderBottomColor: THEME.light.primary,
              borderBottomWidth: s(2),
            },
          ]}
          onPress={() => onTabPress(index)}
        >
          <Text
            style={[
              styles.tabTitle,
              { color: isActive ? THEME.light.primary : THEME.light.gray[500] },
            ]}
          >
            {item}
          </Text>
        </Pressable>
      );
    },
    [selectedTab, onTabPress]
  );

  const renderScreen = useCallback(({ item }) => {
    return <View style={styles.screen}>{item.screen}</View>;
  }, []);

  /** 🔹 Current header + button info */
  const currentHeader = headerData[selectedTab];

  return (
    <SafeAreaView style={styles.container}>
      {/* 🔹 Horizontal Scrollable Tab Bar */}
      <View>
        <FlatList
          ref={tabRef}
          horizontal
          data={tabs}
          renderItem={renderTab}
          keyExtractor={(item, index) => index.toString()}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabContainer}
          getItemLayout={(_, index) => ({
            length: s(108),
            offset: s(108) * index,
            index,
          })}
        />
      </View>

      {/* 🔹 Dynamic Header Section */}
      <View style={styles.HeadingWithButton}>
        <Text style={styles.heading}>{currentHeader.heading}</Text>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: currentHeader.color }]}
        >
          <Text style={styles.buttonText}>{currentHeader.button}</Text>
        </TouchableOpacity>
      </View>

      {/* 🔹 Screen Carousel */}
      <FlatList
        ref={screenRef}
        horizontal
        pagingEnabled
        data={screens}
        renderItem={renderScreen}
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.screenCarousel}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewConfigRef.current}
        getItemLayout={(_, index) => ({
          length: SCREEN_WIDTH,
          offset: SCREEN_WIDTH * index,
          index,
        })}
      />
    </SafeAreaView>
  );
};

export default MyCricket;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.light.bg,
  },
  tabContainer: {
    backgroundColor: THEME.light.bg,
  },
  tab: {
    paddingHorizontal: s(30),
    paddingVertical: s(10),
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: s(4),
  },
  tabTitle: {
    fontSize: s(12),
    fontWeight: '500',
  },
  screenCarousel: {},
  screen: {
    width: SCREEN_WIDTH,
    backgroundColor: THEME.light.bg,
  },
  screenText: {
    fontSize: s(16),
    fontWeight: '700',
    color: THEME.light.text,
  },
  HeadingWithButton: {
    width: '100%',
    paddingVertical: s(5),
    flexDirection: 'row',
    paddingHorizontal: s(10),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: s(12),
    color: THEME.light.white,
    fontWeight: '600',
  },
  button: {
    paddingHorizontal: s(10),
    paddingVertical: s(4),
    borderRadius: s(50),
  },
  heading: {
    fontSize: s(14),
    fontWeight: '600',
    color: THEME.light.text,
  },
});
