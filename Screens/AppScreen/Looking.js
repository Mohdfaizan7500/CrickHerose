
import { StatusBar, StyleSheet, Text, TouchableOpacity, View, Animated, FlatList, Image } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import THEME from '../../Constants/color'
import { CommantIcon, CrossIcon, LocationIcon, PlusIcon, ProfileIcon } from '../../Assets/Icons/SVGIcons';
import { s } from 'react-native-size-matters';

const Looking = () => {
  const Theme = false;
  const colors = Theme ? THEME.dark : THEME.light;

  const [currentWord, setCurrentWord] = useState('Tournaments');
  const words = ['Tournaments ?', 'opponents?', 'Ground?', 'Team to join ? ', 'Umpaire?', 'Player ?', 'Team for tournament?'];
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

  const [selectedTabs, setSelectedTabs] = useState([]);

  // Static data for 15 cards with categories
  const allCardsData = [
    {
      id: '1',
      content: "B.H.Niyazi's team (M.p.I CRICKET CLUB) is looking for an opponent to play a Match.",
      date: "Tue, Nov 25 2025 | 03:05 PM",
      ground: "Open Ground",
      timeAgo: "7 hour ago 🥎 🔴",
      distance: "-- Km",
      avatar: "https://plus.unsplash.com/premium_photo-1762548729781-cf15430fc131?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzN3x8fGVufDB8fHx8fA%3D%3D",
      category: "Opponent"
    },
    {
      id: '2',
      content: "Royal Challengers (BANGALORE CC) needs players for weekend tournament.",
      date: "Wed, Nov 26 2025 | 10:00 AM",
      ground: "Covered Ground",
      timeAgo: "5 hours ago ⚽ 🔵",
      distance: "2.5 Km",
      avatar: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y3JpY2tldHxlbnwwfHwwfHx8MA%3D%3D",
      category: "Player"
    },
    {
      id: '3',
      content: "Super Strikers (DELHI SPORTS) looking for practice match opponents.",
      date: "Thu, Nov 27 2025 | 04:30 PM",
      ground: "Open Ground",
      timeAgo: "3 hours ago 🏏 🟢",
      distance: "1.8 Km",
      avatar: "https://images.unsplash.com/photo-1592913406015-15d78fe7d0c2?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y3JpY2tldHxlbnwwfHwwfHx8MA%3D%3D",
      category: "Opponent"
    },
    {
      id: '4',
      content: "Thunder Bolts (MUMBAI CA) requires umpire for championship match.",
      date: "Fri, Nov 28 2025 | 09:15 AM",
      ground: "Indoor Stadium",
      timeAgo: "1 day ago 🥎 🔴",
      distance: "5.2 Km",
      avatar: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y3JpY2tldHxlbnwwfHwwfHx8MA%3D%3D",
      category: "Umpire"
    },
    {
      id: '5',
      content: "Blue Warriors (CHENNAI CC) seeking ground for practice sessions.",
      date: "Sat, Nov 29 2025 | 02:00 PM",
      ground: "Open Ground",
      timeAgo: "12 hours ago 🏏 🟡",
      distance: "3.1 Km",
      avatar: "https://images.unsplash.com/photo-1626224921950-2fe3e4611bcc?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y3JpY2tldHxlbnwwfHwwfHx8MA%3D%3D",
      category: "Ground"
    },
    {
      id: '6',
      content: "Green Giants (KOLKATA SC) needs scorer for league matches.",
      date: "Sun, Nov 30 2025 | 11:30 AM",
      ground: "Covered Ground",
      timeAgo: "2 days ago ⚽ 🔵",
      distance: "4.7 Km",
      avatar: "https://images.unsplash.com/photo-1636485739621-7f6cce11ede2?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y3JpY2tldHxlbnwwfHwwfHx8MA%3D%3D",
      category: "scorer"
    },
    {
      id: '7',
      content: "Red Riders (HYDERABAD ACADEMY) looking for commentator for live stream.",
      date: "Mon, Dec 01 2025 | 05:45 PM",
      ground: "Open Ground",
      timeAgo: "18 hours ago 🥎 🟠",
      distance: "6.3 Km",
      avatar: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNyaWNrZXR8ZW58MHx8MHx8fDA%3D",
      category: "commentator"
    },
    {
      id: '8',
      content: "Golden Eagles (PUNE CC) seeking team to join for tournament.",
      date: "Tue, Dec 02 2025 | 01:15 PM",
      ground: "Indoor Stadium",
      timeAgo: "6 hours ago 🏏 🔴",
      distance: "2.9 Km",
      avatar: "https://images.unsplash.com/photo-1592913406015-15d78fe7d0c2?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNyaWNrZXR8ZW58MHx8MHx8fDA%3D",
      category: "team to Join"
    },
    {
      id: '9',
      content: "Silver Sharks (JAIPUR SPORTS) needs teams for corporate tournament.",
      date: "Wed, Dec 03 2025 | 03:30 PM",
      ground: "Open Ground",
      timeAgo: "9 hours ago ⚽ 🟢",
      distance: "1.5 Km",
      avatar: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGNyaWNrZXR8ZW58MHx8MHx8fDA%3D",
      category: "Teams for tournaments"
    },
    {
      id: '10',
      content: "Black Panthers (LUCKNOW UNITED) looking for team to join practice.",
      date: "Thu, Dec 04 2025 | 10:45 AM",
      ground: "Covered Ground",
      timeAgo: "15 hours ago 🏏 🔵",
      distance: "3.8 Km",
      avatar: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGNyaWNrZXR8ZW58MHx8MHx8fDA%3D",
      category: "team to Join"
    },
    {
      id: '11',
      content: "White Tigers (AHMEDABAD CC) requires umpire for final match.",
      date: "Fri, Dec 05 2025 | 08:00 AM",
      ground: "Open Ground",
      timeAgo: "20 hours ago 🥎 🟡",
      distance: "4.2 Km",
      avatar: "https://images.unsplash.com/photo-1626224921950-2fe3e4611bcc?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGNyaWNrZXR8ZW58MHx8MHx8fDA%3D",
      category: "Umpire"
    },
    {
      id: '12',
      content: "Orange Lions (CHANDIGARH SPORTS) seeking ground for weekend games.",
      date: "Sat, Dec 06 2025 | 02:30 PM",
      ground: "Indoor Stadium",
      timeAgo: "4 hours ago ⚽ 🔴",
      distance: "5.6 Km",
      avatar: "https://images.unsplash.com/photo-1636485739621-7f6cce11ede2?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fGNyaWNrZXR8ZW58MHx8MHx8fDA%3D",
      category: "Ground"
    },
    {
      id: '13',
      content: "Purple Knights (INDORE ACADEMY) needs scorer for tournament.",
      date: "Sun, Dec 07 2025 | 11:00 AM",
      ground: "Open Ground",
      timeAgo: "8 hours ago 🏏 🟠",
      distance: "2.3 Km",
      avatar: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fGNyaWNrZXR8ZW58MHx8MHx8fDA%3D",
      category: "scorer"
    },
    {
      id: '14',
      content: "Brown Bears (NAGPUR CC) looking for commentator for live event.",
      date: "Mon, Dec 08 2025 | 04:15 PM",
      ground: "Covered Ground",
      timeAgo: "14 hours ago 🥎 🔵",
      distance: "3.4 Km",
      avatar: "https://images.unsplash.com/photo-1592913406015-15d78fe7d0c2?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fGNyaWNrZXR8ZW58MHx8MHx8fDA%3D",
      category: "commentator"
    },
    {
      id: '15',
      content: "Pink Panthers (GOA UNITED) seeking players for beach cricket.",
      date: "Tue, Dec 09 2025 | 09:30 AM",
      ground: "Open Ground",
      timeAgo: "10 hours ago ⚽ 🟢",
      distance: "7.1 Km",
      avatar: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fGNyaWNrZXR8ZW58MHx8MHx8fDA%3D",
      category: "Player"
    }
  ];

  const [filteredCards, setFilteredCards] = useState(allCardsData);

  const slideAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  // Filter cards based on selected tabs
  useEffect(() => {
    if (selectedTabs.length === 0) {
      setFilteredCards(allCardsData);
    } else {
      const filtered = allCardsData.filter(card => {
        // Get the category names of selected tabs
        const selectedCategories = selectedTabs.map(tabId => {
          const tab = tabs.find(t => t.id === tabId);
          return tab ? tab.name : '';
        });
        
        // Check if card's category matches any selected category
        return selectedCategories.includes(card.category);
      });
      setFilteredCards(filtered);
    }
  }, [selectedTabs]);

  const animateWord = () => {
    slideAnim.setValue(30);
    opacityAnim.setValue(0);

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
        const nextIndex = (wordIndex + 1) % words.length;
        setWordIndex(nextIndex);
        setCurrentWord(words[nextIndex]);
      });
    }, 5000);
  };

  useEffect(() => {
    animateWord();
  }, [wordIndex]);

  const getSelectedCount = () => {
    return selectedTabs.length;
  };

  const handleTabPress = (tabId, isCity) => {
    if (isCity) return;

    setSelectedTabs(prevSelected => {
      return prevSelected.includes(tabId)
        ? prevSelected.filter(id => id !== tabId)
        : [...prevSelected, tabId];
    });
  };

  const isTabSelected = (tabId, isCity) => {
    if (isCity) return false;
    return selectedTabs.includes(tabId);
  };

  const renderTabItem = ({ item, index }) => (
    <View style={styles.tabItemContainer}>
      <TouchableOpacity
        style={[
          styles.tabItem,
          item.isCity && styles.cityTabItem,
          !item.isCity && isTabSelected(item.id, item.isCity) && styles.activeTabItem
        ]}
        onPress={() => handleTabPress(item.id, item.isCity)}
        disabled={item.isCity}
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

      {item.isCity && (
        <View style={styles.separator} />
      )}
    </View>
  );

  const renderCardItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.contentView}>
        <View style={styles.avatarContainer}>
          <Image 
            source={{ uri: item.avatar }}
            style={styles.avatarImage}
            resizeMode='cover'
          />
        </View>
        <View style={styles.contentContainer}>
          <Text style={styles.contentText} numberOfLines={3} ellipsizeMode='tail'>
            {item.content}
          </Text>
          <Text style={styles.dateText} numberOfLines={1} ellipsizeMode='tail'>
            • {item.date}
          </Text>
          <Text style={styles.groundText} numberOfLines={1} ellipsizeMode='tail'>
            • {item.ground}
          </Text>
        </View>
        <View style={styles.vsIconContainer}>
          <Image 
            source={require('../../Assets/images/vs.png')}
            style={styles.vsIcon}
            resizeMode='cover'
          />
        </View>
      </View>

      <View style={styles.cardFooter}>
        <Text style={styles.timeAgoText}>{item.timeAgo}</Text>
        <View style={styles.locationContainer}>
          <LocationIcon width={s(16)} height={s(16)} fill={THEME.light.cyan} />
          <Text style={styles.distanceText}>{item.distance}</Text>
        </View>
        <TouchableOpacity style={styles.contactButton}>
          <CommantIcon width={s(14)} height={s(14)} stroke={THEME.light.cyan} />
          <Text style={styles.contactText}>Contact</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle={colors.bg} />
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.headerTitle} ellipsizeMode='tail'>Looking for </Text>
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
        <View style={styles.btnContainer}>
          <TouchableOpacity style={styles.btn}>
            <View style={styles.plusIconCircle}>
              <PlusIcon width={s(14)} height={s(14)} stroke={THEME.light.white} />
            </View>
            <Text style={styles.btnText}>Post</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btn}>
            <ProfileIcon width={s(18)} height={s(18)} fill={THEME.light.white} />
            <Text style={styles.btnText}>You</Text>
          </TouchableOpacity>
        </View>
      </View>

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

      <View style={styles.cardsContainer}>
        <FlatList
          data={filteredCards}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={renderCardItem}
          contentContainerStyle={styles.cardsContentContainer}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No matches found for selected filters</Text>
            </View>
          }
        />
      </View>
    </View>
  )
}

export default Looking

const styles = StyleSheet.create({
  container: {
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
  btnText: {
    fontSize: s(12),
    color: THEME.light.white,
    fontWeight: '700'
  },
  btnContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(5)
  },
  headerTitle: {
    fontSize: s(13),
    fontWeight: '500'
  },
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
    borderWidth: 0,
    backgroundColor: THEME.light.white,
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
    fontSize: s(12),
    textDecorationLine: 'underline',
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
    backgroundColor: THEME.light.cyan,
    marginLeft: s(8),
  },
  cardsContainer: {
    flex: 1,
    backgroundColor: THEME.light.bg,
    paddingHorizontal: s(7),
  },
  cardsContentContainer: {
    paddingVertical: s(10),
    gap: s(12),
  },
  card: {
    backgroundColor: THEME.light.white,
    borderRadius: s(12),
    paddingHorizontal: s(15),
    paddingVertical: s(12),
    borderWidth: 1,
    borderColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  contentView: {
    flexDirection: "row",
    gap: s(8),
    marginBottom: s(10)
  },
  avatarContainer: {
    width: s(35),
    height: s(35),
    borderRadius: s(100),
    overflow: "hidden"
  },
  avatarImage: {
    width: "100%",
    height: "100%"
  },
  contentContainer: {
    flex: 1
  },
  contentText: { 
    fontSize: s(13), 
    fontWeight: "400", 
    color: THEME.light.gray[500],
    lineHeight: s(16)
  },
  dateText: { 
    fontSize: s(11), 
    marginTop: s(5),
    color: THEME.light.gray[500]
  },
  groundText: { 
    fontSize: s(11), 
    marginVertical: s(5),
    color: THEME.light.gray[500]
  },
  vsIconContainer: {
    width: s(22), 
    height: s(22)
  },
  vsIcon: {
    width: "100%", 
    height: "100%", 
    tintColor: THEME.light.gray[600]
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeAgoText: {
    fontSize: s(10), 
    color: THEME.light.gray[400]
  },
  locationContainer: {
    flexDirection: "row", 
    alignItems: "center"
  },
  distanceText: {
    fontSize: s(10), 
    color: THEME.light.cyan
  },
  contactButton: {
    flexDirection: "row", 
    alignItems: "center", 
    gap: s(5)
  },
  contactText: {
    fontSize: s(10), 
    color: THEME.light.cyan
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: s(50),
  },
  emptyText: {
    fontSize: s(14),
    color: THEME.light.gray[400],
    textAlign: 'center',
  }
})