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

  // Handle scroll to next tab from Matches component
  const handleScrollToNext = useCallback(() => {
    console.log('Scrolling to next tab from Matches');
    const nextTab = 1; // Jump to Tournaments
    setSelectedTab(nextTab);
    screenRef.current?.scrollToIndex({ index: nextTab, animated: true });
    tabRef.current?.scrollToIndex({ index: nextTab, animated: true, viewPosition: 0.5 });
  }, []);

  const screens = [
    { 
      id: 1, 
      screen: <Matches onScrollToNext={handleScrollToNext} /> 
    },
    { id: 2, screen: <Tournaments /> },
    { id: 3, screen: <Teams /> },
    { id: 4, screen: <Stats /> },
    { id: 5, screen: <Highlights /> },
  ];

  const headerData = [
    { heading: 'Want to start a match?', button: 'Start', color: THEME.light.cyan },
    { heading: 'Want to host a tournament?', button: 'Register', color: THEME.light.cyan },
    { heading: 'Want to create a new team?', button: 'Create', color: THEME.light.cyan },
    { heading: 'Want to improve your stats?', button: 'Analyze', color: THEME.light.cyan },
    { heading: 'Want to live stream your match?', button: 'Go Live', color: THEME.light.cyan },
  ];

  const onTabPress = useCallback((index) => {
    setSelectedTab(index);
    screenRef.current?.scrollToIndex({ index, animated: true });
    tabRef.current?.scrollToIndex({ index, animated: true, viewPosition: 0.5 });
  }, []);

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

  const currentHeader = headerData[selectedTab];

  return (
    <SafeAreaView style={styles.container}>
      {/* Horizontal Scrollable Tab Bar */}
      <View>
        <FlatList
          ref={tabRef}
          horizontal
          data={tabs}
          renderItem={renderTab}
          keyExtractor={(item, index) => index.toString()}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabContainer}
        />
      </View>

      {/* Dynamic Header Section */}
      <View style={styles.HeadingWithButton}>
        <Text style={styles.heading}>{currentHeader.heading}</Text>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: currentHeader.color }]}
        >
          <Text style={styles.buttonText}>{currentHeader.button}</Text>
        </TouchableOpacity>
      </View>

      {/* Screen Carousel - Enable scrolling for all tabs */}
      <FlatList
        ref={screenRef}
        scrollEnabled={true} // Enable scrolling for all tabs
        horizontal
        pagingEnabled
        data={screens}
        renderItem={renderScreen}
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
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
    paddingHorizontal: s(10),
  },
  tab: {
    paddingHorizontal: s(20),
    paddingVertical: s(12),
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: s(4),
  },
  tabTitle: {
    fontSize: s(12),
    fontWeight: '500',
  },
  screen: {
    width: SCREEN_WIDTH,
    flex: 1,
  },
  HeadingWithButton: {
    width: '100%',
    paddingVertical: s(10),
    flexDirection: 'row',
    paddingHorizontal: s(20),
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: THEME.light.bg,
  },
  buttonText: {
    fontSize: s(12),
    color: THEME.light.white,
    fontWeight: '600',
  },
  button: {
    paddingHorizontal: s(15),
    paddingVertical: s(6),
    borderRadius: s(50),
  },
  heading: {
    fontSize: s(14),
    fontWeight: '600',
    color: THEME.light.text,
  },
});