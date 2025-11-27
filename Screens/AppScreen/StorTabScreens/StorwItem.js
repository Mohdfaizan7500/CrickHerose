import { FlatList, Image, StatusBar, StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native'
import React, { useState } from 'react'
import THEME from '../../../Constants/color'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { AppCodeIcon, BackArrowIcon, BagIcon, ShareIcon } from '../../../Assets/Icons/SVGIcons'
import { s } from 'react-native-size-matters'
import LoadingScreen from '../../../Components/LoadingScreen';

const StorwItem = () => {
  const instance = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('All');


  if(false){
    return(
      <LoadingScreen/>
    )
  }

  // Sample data for the FlatList with internet URLs
const productData = [
    {
      id: '1',
      name: 'Classic T-Shirt',
      price: '$29.99',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      category: 'T-Shirts'
    },
    {
      id: '2',
      name: 'Sport Track Pants',
      price: '$49.99',
      image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5b?w=400&h=400&fit=crop',
      category: 'Track Pants'
    },
    {
      id: '3',
      name: 'Compression Top',
      price: '$39.99',
      image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop',
      category: 'Compression'
    },
    {
      id: '4',
      name: 'Premium T-Shirt',
      price: '$34.99',
      image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=400&h=400&fit=crop',
      category: 'T-Shirts'
    },
    {
      id: '5',
      name: 'Running Pants',
      price: '$54.99',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
      category: 'Track Pants'
    },
    {
      id: '6',
      name: 'Compression Shorts',
      price: '$32.99',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop',
      category: 'Compression'
    },
    {
      id: '7',
      name: 'Cotton Polo Shirt',
      price: '$35.99',
      image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop',
      category: 'T-Shirts'
    },
    {
      id: '8',
      name: 'Yoga Track Pants',
      price: '$42.99',
      image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5b?w=400&h=400&fit=crop',
      category: 'Track Pants'
    },
    {
      id: '9',
      name: 'Performance Compression',
      price: '$45.99',
      image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop',
      category: 'Compression'
    },
    {
      id: '10',
      name: 'V-Neck T-Shirt',
      price: '$27.99',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      category: 'T-Shirts'
    },
    {
      id: '11',
      name: 'Athletic Shorts',
      price: '$28.99',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop',
      category: 'Compression'
    },
    {
      id: '12',
      name: 'Jogger Pants',
      price: '$52.99',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
      category: 'Track Pants'
    },
    {
      id: '13',
      name: 'Graphic T-Shirt',
      price: '$31.99',
      image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=400&h=400&fit=crop',
      category: 'T-Shirts'
    },
    {
      id: '14',
      name: 'Training Compression',
      price: '$38.99',
      image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop',
      category: 'Compression'
    },
    {
      id: '15',
      name: 'Slim Fit Pants',
      price: '$59.99',
      image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5b?w=400&h=400&fit=crop',
      category: 'Track Pants'
    },
    {
      id: '16',
      name: 'Oversized T-Shirt',
      price: '$33.99',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      category: 'T-Shirts'
    },
    {
      id: '17',
      name: 'Recovery Compression',
      price: '$49.99',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop',
      category: 'Compression'
    },
    {
      id: '18',
      name: 'Cargo Track Pants',
      price: '$47.99',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
      category: 'Track Pants'
    },
    {
      id: '19',
      name: 'Long Sleeve T-Shirt',
      price: '$36.99',
      image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=400&h=400&fit=crop',
      category: 'T-Shirts'
    },
    {
      id: '20',
      name: 'Elite Compression',
      price: '$55.99',
      image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop',
      category: 'Compression'
    },
    {
      id: '21',
      name: 'Warm-up Pants',
      price: '$44.99',
      image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5b?w=400&h=400&fit=crop',
      category: 'Track Pants'
    },
    {
      id: '22',
      name: 'Basic White T-Shirt',
      price: '$24.99',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      category: 'T-Shirts'
    },
    {
      id: '23',
      name: 'Sports Compression',
      price: '$41.99',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop',
      category: 'Compression'
    },
    {
      id: '24',
      name: 'Flex Track Pants',
      price: '$51.99',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
      category: 'Track Pants'
    },
    {
      id: '25',
      name: 'Ringer T-Shirt',
      price: '$29.99',
      image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=400&h=400&fit=crop',
      category: 'T-Shirts'
    },
    {
      id: '26',
      name: 'Ultra Compression',
      price: '$58.99',
      image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop',
      category: 'Compression'
    }
  ];
  // Tab data
  const tabs = [
    'Menu',
    'T-Shirts',
    'Track Pants',
    'Compression wear ',
    'Battng',
    'Bowling',
    'caps',
    'Toss Cpin',
    'Sleevs',
    'Wristbands',
    'Hat',
    'Socks',
    'Sunscreen',
    'Bottle',
    'Uppers'
  ];

  // Render each product card
  const renderProductCard = ({ item }) => (
    <TouchableOpacity style={styles.productCard}>
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productCategory}>{item.category}</Text>
        <Text style={styles.productPrice}>{item.price}</Text>
      </View>
      <TouchableOpacity style={styles.addToCartButton}>
        <BagIcon width={s(18)} height={s(18)} stroke={THEME.light.white} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderTab = (tab) => (
    <TouchableOpacity
      key={tab}
      style={[
        styles.tabItem,
        activeTab === tab && styles.activeTabItem
      ]}
      onPress={() => setActiveTab(tab)}
    >
      <Text style={[
        styles.tabText,
        activeTab === tab && styles.activeTabText
      ]}>
        {tab}
      </Text>
    </TouchableOpacity>
  );

  return (
    // <View style={{ flex: 1, backgroundColor: 'red',paddingTop:instance.top }}>

    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={'transparent'} translucent barStyle={'light-content'} />


      {/* header */}
      <View style={[styles.header, {}]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.backButton}>
            <BackArrowIcon width={s(20)} height={s(20)} fill={THEME.light.white} />
          </TouchableOpacity>
          <Image
            source={require('../../../Assets/images/ceicheroicon.png')}
            style={styles.logo}
          />
          <Text style={styles.title}>Store</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton}>
            <ShareIcon width={s(24)} height={s(24)} stroke={THEME.light.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.bagButton}>
            <BagIcon width={s(24)} height={s(24)} stroke={THEME.light.white} />
            <View style={styles.badgeCountContainer}>
              <Text style={styles.badgeText}>5</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Horizontal Tabs */}
      <View style={styles.tabsContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsScrollContent}
        >
          {tabs.map(renderTab)}
        </ScrollView>
      </View>

      {/* Vertical FlatList */}
      <View>
        <FlatList
          data={productData}
          renderItem={renderProductCard}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.flatListContent}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
        />
      </View>
    </SafeAreaView>
    // </View>
  )
}

export default StorwItem

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.light.primary,
  },
  header: {
    width: "100%",
    backgroundColor: THEME.light.primary,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: s(10),
    paddingVertical: s(5)
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center"
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(10),
    marginRight: s(5)
  },
  backButton: {
    padding: 10
  },
  logo: {
    width: s(28),
    height: s(28),
    tintColor: THEME.light.white,
    marginLeft: s(10)
  },
  title: {
    fontSize: s(18),
    fontWeight: '700',
    color: THEME.light.white,
    marginLeft: s(5)
  },
  iconButton: {
    padding: s(5)
  },
  bagButton: {
    padding: s(5)
  },
  badgeCountContainer: {
    width: s(15),
    height: s(15),
    backgroundColor: THEME.light.cyan,
    borderRadius: s(40),
    position: "absolute",
    top: s(4),
    right: s(2),
    justifyContent: "center",
    alignItems: "center"
  },
  badgeText: {
    fontSize: s(10),
    fontWeight: "900",
    color: THEME.light.white
  },
  tabsContainer: {
    backgroundColor: THEME.light.white,
    // borderBottomWidth: 1,
    // borderTopWidth: 1,
    // borderColor: THEME.light.black,
  },
  tabsScrollContent: {
    paddingHorizontal: s(10),
    paddingVertical: s(8),
  },
  tabItem: {
    paddingHorizontal: s(15),
    paddingVertical: s(8),
    marginRight: s(10),
    backgroundColor: THEME.light.white,
    borderWidth: 0.8,
    borderColor: THEME.light.black,
    borderRadius: s(12),
  },
  activeTabItem: {
    backgroundColor: THEME.light.cyan,
    borderColor: THEME.light.cyan,
  },
  tabText: {
    fontSize: s(12),
    fontWeight: '400',
    color: THEME.light.black,
  },
  activeTabText: {
    color: THEME.light.white,
  },
  flatListContent: {
    padding: s(10),
    backgroundColor:THEME.light.bg
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: s(10),
  },
  productCard: {
    width: '48%',
    backgroundColor: THEME.light.white,
    borderRadius: s(12),
    padding: s(10),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  productImage: {
    width: '100%',
    height: s(120),
    borderRadius: s(8),
    resizeMode: 'cover',
    marginBottom: s(8),
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: s(14),
    fontWeight: '600',
    color: THEME.light.black,
    marginBottom: s(4),
  },
  productCategory: {
    fontSize: s(12),
    color: THEME.light.gray,
    marginBottom: s(4),
  },
  productPrice: {
    fontSize: s(14),
    fontWeight: '700',
    color: THEME.light.primary,
  },
  addToCartButton: {
    position: 'absolute',
    bottom: s(10),
    right: s(10),
    backgroundColor: THEME.light.primary,
    width: s(30),
    height: s(30),
    borderRadius: s(15),
    justifyContent: 'center',
    alignItems: 'center',
  },
})