import { Dimensions, FlatList, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState, useCallback, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import THEME from '../../Constants/color';
import { s, vs } from 'react-native-size-matters';
import Matches from '../../Components/MyCricketComponent/Matches';
import StartMatch from '../../Components/MyCricketComponent/StartMatch';
import Network from '../../Components/MyCricketComponent/Network';
import Participate from '../../Components/MyCricketComponent/Participate';
import Following from '../../Components/MyCricketComponent/Following';
import Batting from '../../Components/MyCricketComponent/Batting';
const SCREEN_WIDTH = Dimensions.get('window').width;

const MyCricket = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const screenRef = useRef(null);
  const tabRef = useRef(null);

  const tabs = ['Match', 'Tournaments', 'Teams', 'Stats', 'Highlights'];

  // Handle scroll to next/previous tab
  const handleScrollToTab = useCallback((direction) => {
    let newTab;
    if (direction === 'right') {
      newTab = (selectedTab + 1) % tabs.length;
    } else if (direction === 'left') {
      newTab = selectedTab === 0 ? tabs.length - 1 : selectedTab - 1;
    }

    setSelectedTab(newTab);
    screenRef.current?.scrollToIndex({ index: newTab, animated: true });
    tabRef.current?.scrollToIndex({ index: newTab, animated: true, viewPosition: 0.5 });
  }, [selectedTab, tabs.length]);

  // Simplified screen components
  const SimpleScreen = ({ title, subtitle }) => (
    <View style={innerScreenStyles.container}>
      <Text style={innerScreenStyles.title}>{title}</Text>
      <Text style={innerScreenStyles.subtitle}>{subtitle}</Text>
    </View>
  );

  const screens = [
    {
      id: 1,
      screen: <Matches
        tabsname={['My', 'Played', 'Network', 'All']}
        screen={[
          <StartMatch buttonsName={['Start A Matches', 'View All Matches']} />,
          <StartMatch buttonsName={['Start A Matches', 'View All Matches']} />,
          <Network screenName={'Network'} />,
          <Network screenName={'All'} />,

        ]}
        onScrollToTab={handleScrollToTab}
        outerTabName="Match"
        outerTabIndex={0}
        totalOuterTabs={tabs.length}
      />
    },
    {
      id: 2,
      screen: <Matches
        tabsname={['My', 'Participating', 'Network', 'All']}
        screen={[
          <StartMatch buttonsName={['Register', 'View All Tournaments']} />,
          <Participate screenName={'Participating'} />,
          <Participate screenName={'Network'} />,
          <Participate screenName={'All'} />,
        ]}
        onScrollToTab={handleScrollToTab}
        outerTabName="Tournaments"
        outerTabIndex={1}
        totalOuterTabs={tabs.length}
      />
    },
    {
      id: 3,
      screen: <Matches
        tabsname={['My Team ', 'Opponents', 'Following']}
        screen={[
          <StartMatch buttonsName={['Create Your Team']} />,
          <StartMatch buttonsName={['Start A Match']} />,
          <Following title="Following" subtitle="Teams you follow" />,
        ]}
        onScrollToTab={handleScrollToTab}
        outerTabName="Teams"
        outerTabIndex={2}
        totalOuterTabs={tabs.length}
      />
    },
    {
      id: 4,
      screen: <Matches
        tabsname={['Batting', 'Bowling', 'Fielding', 'Captaincy']}
        screen={[
          <Batting />,
          <SimpleScreen title="Bowling Stats" subtitle="Your bowling performance" />,
          <SimpleScreen title="Fielding Stats" subtitle="Your fielding performance" />,
          <SimpleScreen title="Captaincy Stats" subtitle="Your leadership stats" />
        ]}
        onScrollToTab={handleScrollToTab}
        outerTabName="Stats"
        outerTabIndex={3}
        totalOuterTabs={tabs.length}
      />
    },
    {
      id: 5,
      screen: <Matches
        tabsname={['My Highlights', ' My Downloads']}
        screen={[
          <SimpleScreen title="My Highlights" subtitle="Your personal highlights" />,
          <SimpleScreen title="Downloads" subtitle="Downloaded highlights" />,
        ]}
        onScrollToTab={handleScrollToTab}
        outerTabName="Highlights"
        outerTabIndex={4}
        totalOuterTabs={tabs.length}
      />
    },
  ];

  const headerData = [
    { heading: 'Want to start a match?', button: 'Start', color: THEME.light.cyan },
    { heading: 'Want to host a tournament?', button: 'Register', color: THEME.light.cyan },
    { heading: 'Want to create a new team?', button: 'Create', color: THEME.light.cyan },
    { heading: 'Want to improve your stats?', button: 'Analyze', color: THEME.light.cyan },
    { heading: 'Want to live stream?', button: 'Go Live', color: THEME.light.cyan },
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
            isActive && styles.activeTab
          ]}
          onPress={() => onTabPress(index)}
        >
          <Text style={[
            styles.tabTitle,
            isActive ? styles.activeTabText : styles.inactiveTabText
          ]}>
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

  // ListEmptyComponent for when data is empty
  const EmptyListComponent = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>No Content Available</Text>
      <Text style={styles.emptySubtitle}>
        {selectedTab === 0 && "No matches found. Start a new match to see it here!"}
        {selectedTab === 1 && "No tournaments available. Register for a tournament!"}
        {selectedTab === 2 && "No teams found. Create your first team!"}
        {selectedTab === 3 && "No stats available. Play some matches to see your stats!"}
        {selectedTab === 4 && "No highlights available. Create or download highlights!"}
      </Text>
      <TouchableOpacity style={[styles.emptyButton, { backgroundColor: headerData[selectedTab]?.color || THEME.light.cyan }]}>
        <Text style={styles.emptyButtonText}>
          {headerData[selectedTab]?.button || 'Get Started'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  const currentHeader = headerData[selectedTab];

  return (
    <SafeAreaView style={styles.container}>
      {/* Tab Bar */}
      <View>
        <FlatList
          ref={tabRef}
          horizontal
          data={tabs}
          renderItem={renderTab}
          keyExtractor={(_, index) => index.toString()}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabContainer}
        />
      </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.heading}>{currentHeader.heading}</Text>
        <TouchableOpacity style={[styles.button, { backgroundColor: currentHeader.color }]}>
          <Text style={styles.buttonText}>{currentHeader.button}</Text>
        </TouchableOpacity>
      </View>

      {/* Screens */}
      <FlatList
        ref={screenRef}
        scrollEnabled={true}
        horizontal
        pagingEnabled
        data={screens} // Fixed: Now passing the actual screens data
        ListEmptyComponent={EmptyListComponent} // Fixed: Proper ListEmptyComponent
        renderItem={renderScreen}
        keyExtractor={(item) => item.id.toString()}
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewConfigRef.current}
        getItemLayout={(_, index) => ({
          length: SCREEN_WIDTH,
          offset: SCREEN_WIDTH * index,
          index,
        })}
        bounces={true}
        overScrollMode="always"
      />
    </SafeAreaView>
  );
};

// Styles
const innerScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e2dcd3ff',
    padding: s(15),
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: s(20),
    fontWeight: 'bold',
    color: THEME.light.text,
    marginBottom: s(8),
  },
  subtitle: {
    fontSize: s(14),
    color: THEME.light.gray[500],
    textAlign: 'center',
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.light.bg,
  },
  tabContainer: {
    backgroundColor: THEME.light.bg,
    paddingHorizontal: s(8),
  },
  tab: {
    paddingHorizontal: s(16),
    paddingVertical: s(10),
    marginHorizontal: s(3),
  },
  activeTab: {
    borderBottomColor: THEME.light.primary,
    borderBottomWidth: s(2),
  },
  tabTitle: {
    fontSize: s(11),
    fontWeight: '500',
  },
  activeTabText: {
    color: THEME.light.primary,
  },
  inactiveTabText: {
    color: THEME.light.gray[500],
  },
  screen: {
    width: SCREEN_WIDTH,
    flex: 1,
  },
  header: {
    width: '100%',
    paddingVertical: s(8),
    flexDirection: 'row',
    paddingHorizontal: s(15),
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: THEME.light.bg,
  },
  buttonText: {
    fontSize: s(11),
    color: THEME.light.white,
    fontWeight: '600',
  },
  button: {
    paddingHorizontal: s(12),
    paddingVertical: s(5),
    borderRadius: s(50),
  },
  heading: {
    fontSize: s(13),
    fontWeight: '600',
    color: THEME.light.text,
  },
  emptyContainer: {
    width: SCREEN_WIDTH,
    flex: 1,
    backgroundColor: THEME.light.bg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(20),
  },
  emptyTitle: {
    fontSize: s(18),
    fontWeight: 'bold',
    color: THEME.light.text,
    marginBottom: s(10),
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: s(14),
    color: THEME.light.gray[500],
    textAlign: 'center',
    marginBottom: s(20),
    lineHeight: s(20),
  },
  emptyButton: {
    paddingHorizontal: s(20),
    paddingVertical: s(10),
    borderRadius: s(25),
  },
  emptyButtonText: {
    fontSize: s(14),
    color: THEME.light.white,
    fontWeight: '600',
  },
});

export default MyCricket;