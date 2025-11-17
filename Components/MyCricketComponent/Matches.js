import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState, useRef } from 'react'
import { s, vs } from 'react-native-size-matters'
import THEME from '../../Constants/color'

const Matches = ({ onScrollToTab, tabsname, outerTabName, outerTabIndex, totalOuterTabs }) => {
    const tabs = tabsname || ['My Matches', 'Played', 'Network', 'All']
    const [activeTab, setActiveTab] = useState(0)
    const scrollViewRef = useRef(null)
    const isScrolling = useRef(false)
    const startOffsetX = useRef(0)
    const hasSwitchedTabs = useRef(false)

    // Array of different colors for each screen
    const screenColors = [
        '#FF6B6B', // Red
        '#4ECDC4', // Teal
        '#45B7D1', // Blue
        '#96CEB4', // Green
        '#F7DC6F', // Yellow
        '#BB8FCE', // Purple
    ]

    // Handle tab press
    const handleTabPress = (index) => {
        setActiveTab(index)
        scrollViewRef.current?.scrollTo({
            x: Dimensions.get('window').width * index,
            animated: true
        })
        hasSwitchedTabs.current = false
    }

    // Handle scroll begin to track start position
    const handleScrollBegin = (event) => {
        isScrolling.current = true
        startOffsetX.current = event.nativeEvent.contentOffset.x
        hasSwitchedTabs.current = false
    }

    // Handle scroll event to update active tab
    const handleScroll = (event) => {
        if (!isScrolling.current) return

        const contentOffsetX = event.nativeEvent.contentOffset.x
        const screenWidth = Dimensions.get('window').width
        const currentIndex = Math.round(contentOffsetX / screenWidth)
        
        if (currentIndex !== activeTab) {
            setActiveTab(currentIndex)
        }
    }

    // Handle scroll end to detect edge scrolling - FIXED LOGIC
    const handleScrollEnd = (event) => {
        if (!isScrolling.current) return
        
        isScrolling.current = false
        const contentOffsetX = event.nativeEvent.contentOffset.x
        const screenWidth = Dimensions.get('window').width
        const maxScrollX = screenWidth * (tabs.length - 1)
        
        // Calculate scroll direction and distance
        const scrollDistance = contentOffsetX - startOffsetX.current
        
        console.log('Scroll ended:', {
            contentOffsetX,
            maxScrollX,
            scrollDistance,
            activeTab,
            startOffset: startOffsetX.current,
            hasSwitched: hasSwitchedTabs.current
        })
        
        // Only process edge detection if we haven't already switched tabs in this gesture
        if (!hasSwitchedTabs.current) {
            // FIXED: If user scrolled beyond the last tab to the RIGHT (positive scrollDistance)
            if (activeTab === tabs.length - 1 && scrollDistance < -50) {
                console.log('Scrolling beyond last tab to the RIGHT - going to next outer tab')
                hasSwitchedTabs.current = true
                onScrollToTab?.('right')
            }
            
            // FIXED: If user scrolled beyond the first tab to the LEFT (negative scrollDistance)
            if (activeTab === 0 && scrollDistance > 50) {
                console.log('Scrolling beyond first tab to the LEFT - going to previous outer tab')
                hasSwitchedTabs.current = true
                onScrollToTab?.('left')
            }
        }
    }

    // Reset the switch flag when the component mounts or outer tab changes
    React.useEffect(() => {
        hasSwitchedTabs.current = false
        // Reset inner tab to first when outer tab changes
        setActiveTab(0)
        scrollViewRef.current?.scrollTo({ x: 0, animated: false })
    }, [outerTabIndex])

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

            {/* Inner Tabs ScrollView */}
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
                bounces={true}
                overScrollMode="always"
                decelerationRate="normal"
            >
                {tabs.map((tab, index) => (
                    <View
                        key={index}
                        style={[
                            styles.screen,
                            { backgroundColor: screenColors[index % screenColors.length] }
                        ]}
                    >
                        <Text style={styles.screenTitle}>{outerTabName}</Text>
                        <Text style={styles.screenText}>Inner Tab: {tab}</Text>
                        <Text style={styles.screenText}>{index + 1} of {tabs.length}</Text>
                        
                        {/* Dynamic hints */}
                        <View style={styles.hintContainer}>
                            {index === tabs.length - 1 ? (
                                <>
                                    <Text style={styles.hintText}>🎯 Last inner tab</Text>
                                    <Text style={styles.hintText}>➡️ Swipe right for next outer tab</Text>
                                </>
                            ) : index === 0 ? (
                                <>
                                    <Text style={styles.hintText}>🎯 First inner tab</Text>
                                    <Text style={styles.hintText}>⬅️ Swipe left for previous outer tab</Text>
                                </>
                            ) : (
                                <>
                                    <Text style={styles.hintText}>🔄 Swipe left/right</Text>
                                    <Text style={styles.hintText}>or tap tabs above</Text>
                                </>
                            )}
                        </View>

                        {/* Progress indicator */}
                        <View style={styles.progressContainer}>
                            <View style={styles.progressBar}>
                                <View 
                                    style={[
                                        styles.progressFill,
                                        { width: `${((index + 1) / tabs.length) * 100}%` }
                                    ]} 
                                />
                            </View>
                            <Text style={styles.progressText}>
                                {index + 1}/{tabs.length}
                            </Text>
                        </View>

                        {/* Status indicator */}
                        <View style={styles.statusContainer}>
                            <Text style={styles.statusText}>
                                {index === tabs.length - 1 ? '📍 At last tab - Swipe RIGHT for next' : 
                                 index === 0 ? '📍 At first tab - Swipe LEFT for previous' : '📍 Middle tab'}
                            </Text>
                        </View>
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
    screenTitle: {
        fontSize: s(24),
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: s(15),
        textAlign: 'center'
    },
    scrollviewStyle: {
        flexGrow: 1,
    },
    screenText: {
        fontSize: s(18),
        fontWeight: '600',
        color: '#fff',
        marginBottom: s(8),
        textAlign: 'center'
    },
    hintContainer: {
        marginTop: s(25),
        padding: s(15),
        backgroundColor: 'rgba(0,0,0,0.4)',
        borderRadius: s(12),
        alignItems: 'center',
        width: '90%',
    },
    hintText: {
        fontSize: s(14),
        color: '#fff',
        textAlign: 'center',
        fontWeight: '500',
        marginBottom: s(4),
    },
    progressContainer: {
        marginTop: s(20),
        width: '80%',
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    progressText: {
        fontSize: s(14),
        color: '#fff',
        fontWeight: '600',
        marginLeft: s(10),
    },
    progressBar: {
        flex: 1,
        height: s(6),
        backgroundColor: 'rgba(255,255,255,0.3)',
        borderRadius: s(3),
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#fff',
        borderRadius: s(3),
    },
    statusContainer: {
        marginTop: s(15),
        padding: s(10),
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: s(8),
    },
    statusText: {
        fontSize: s(12),
        color: '#fff',
        fontWeight: '500',
        textAlign: 'center',
    }
})