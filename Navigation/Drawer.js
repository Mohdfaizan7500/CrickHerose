import { StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Home from '../Screens/AppScreen/Home'
import { createDrawerNavigator } from '@react-navigation/drawer';
import BottomTabs from './BottomTabs';
import TryProFree from '../Screens/AppScreen/DrawerScreens/TryProFree';
import Tournament from '../Screens/AppScreen/DrawerScreens/Tournament';
import StartAMatch from '../Screens/AppScreen/DrawerScreens/StartAMatch';
import GoLive from '../Screens/AppScreen/DrawerScreens/GoLive';
import MyCricketDrawer from '../Screens/AppScreen/DrawerScreens/MyCricketDrawer';
import CrickeHeroesStore from '../Screens/AppScreen/DrawerScreens/CrickeHeroesStore';
import PlayerLeaderboard from '../Screens/AppScreen/DrawerScreens/PlayerLeaderboard';
import TeamLeaderboard from '../Screens/AppScreen/DrawerScreens/TeamLeaderboard';
import CeickHerosesAwards from '../Screens/AppScreen/DrawerScreens/CeickHerosesAwards';
import Associations from '../Screens/AppScreen/DrawerScreens/Associations';
import Clubs from '../Screens/AppScreen/DrawerScreens/Clubs';
import Contact from '../Screens/AppScreen/DrawerScreens/Contact';
import SharetheApp from '../Screens/AppScreen/DrawerScreens/SharetheApp';
import RateUs from '../Screens/AppScreen/DrawerScreens/RateUs';
import AppCode from '../Screens/AppScreen/DrawerScreens/AppCode';
import MyPerformance from '../Screens/AppScreen/DrawerScreens/MyPerformance';
import { AppCodeIcon, AssociationIcon, BagIcon, ClubIcon, ContectIcon, CrickAwardsIcon, CricketIcon, HomeIcon, LiveIcon, PlayerLeaderboardIcon, RateUsIcon, ShareIcon, StartMatchIcon, TeamLeaderBoardIcon, TrophyIcon, TryIcon } from '../Assets/Icons/SVGIcons';
import { s, vs } from 'react-native-size-matters';
import CustomDrawer from '../Components/DrawerComponent/CustomDrawer';
import THEME from '../Constants/color';

import HeaderRight from '../Components/HomeComponents/HeaderRight';
import HeaderLeft from '../Components/HomeComponents/HeaderLeft';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const DrawerTabs = createDrawerNavigator();
const Drawer = () => {

    const instance = useSafeAreaInsets();
    return (
        // <View style={{flex:1,backgroundColor:"red"}}>
        <DrawerTabs.Navigator
            drawerContent={props => <CustomDrawer {...props} />}
            screenOptions={{
                drawerActiveBackgroundColor: '#fff',
                drawerActiveTintColor: '#dd2424ff',
                drawerInactiveTintColor: '#6d7075ff',
                headerShown: true,
                drawerPosition: 'left',
                drawerLabelStyle: { marginLeft: s(0), fontSize: s(12) },
                drawerStyle: {
                    width: "80%",
                    borderTopLeftRadius: 0,
                    borderTopRightRadius: 0,
                    borderBottomLeftRadius: 0,
                    borderBottomRightRadius: 0,
                },
                headerStyle: { height: vs(45), paddingTop: s(100) }
            }}
        >

            <DrawerTabs.Screen
                name='BottomTabs'
                component={BottomTabs}
                options={{


                    title: '',

                    drawerIcon: ({ color, size }) => (
                        <HomeIcon stroke={color} width={size} height={size} />
                    ),
                    headerShown: true,
                    headerRight: () => <HeaderRight />,
                    headerLeft: () => <HeaderLeft />,
                    headerStyle: {
                        height: vs(40),
                        marginTop: s(10),
                        backgroundColor: THEME.light.primary
                    },
                    drawerItemStyle: { display: 'none' },
                    // drawerLabel :()=>null
                    drawerLabel: '',
                }}
            />
            <DrawerTabs.Screen
                name='Tournament'
                component={Tournament}
                options={{
                    title: 'Tournament',
                    drawerIcon: ({ color, size }) => (
                        <TrophyIcon fill={color} width={size} height={size} />
                    ),
                    headerShown: false,
                    drawerLabel: 'Add a Tournament/Series'
                }}
            />
            <DrawerTabs.Screen
                name='StartAMatch'
                component={StartAMatch}
                options={{
                    title: 'Start A Match',
                    drawerIcon: ({ color, size }) => (
                        <StartMatchIcon fill={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
            <DrawerTabs.Screen
                name='GoLive'
                component={GoLive}
                options={{
                    title: 'Go Live',
                    drawerIcon: ({ color, size }) => (
                        <LiveIcon stroke={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
            <DrawerTabs.Screen
                name='MyCricketDrawer'
                component={MyCricketDrawer}
                options={{
                    title: 'My Cricket',
                    drawerIcon: ({ color, size }) => (
                        <CricketIcon stroke={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
            <DrawerTabs.Screen
                name='MyPerformance'
                component={MyPerformance}
                options={{
                    title: 'My Performance',
                    drawerIcon: ({ color, size }) => (
                        <TryIcon stroke={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
            <DrawerTabs.Screen
                name='CrickeHeroesStore'
                component={CrickeHeroesStore}
                options={{
                    title: 'Cricket Heroes Store',
                    drawerIcon: ({ color, size }) => (
                        <BagIcon stroke={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
            <DrawerTabs.Screen
                name='PlayerLeaderboard'
                component={PlayerLeaderboard}
                options={{
                    title: 'Player Leaderboard',
                    drawerIcon: ({ color, size }) => (
                        <PlayerLeaderboardIcon stroke={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
            <DrawerTabs.Screen
                name='TeamLeaderboard'
                component={TeamLeaderboard}
                options={{
                    title: 'Team Leaderboard',
                    drawerIcon: ({ color, size }) => (
                        <TeamLeaderBoardIcon stroke={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
            <DrawerTabs.Screen
                name='CeickHerosesAwards'
                component={CeickHerosesAwards}
                options={{
                    title: 'Cricket Heroes Awards',
                    drawerIcon: ({ color, size }) => (
                        <CrickAwardsIcon fill={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
            <DrawerTabs.Screen
                name='Associations'
                component={Associations}
                options={{
                    title: 'Associations',
                    drawerIcon: ({ color, size }) => (
                        <AssociationIcon fill={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
            <DrawerTabs.Screen
                name='Clubs'
                component={Clubs}
                options={{
                    title: 'Clubs',
                    drawerIcon: ({ color, size }) => (
                        <ClubIcon stroke={color} fill={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
            <DrawerTabs.Screen
                name='Contact'
                component={Contact}
                options={{
                    title: 'Contact',
                    drawerIcon: ({ color, size }) => (
                        <ContectIcon stroke={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
            <DrawerTabs.Screen
                name='SharetheApp'
                component={SharetheApp}
                options={{
                    title: 'Share the App',
                    drawerIcon: ({ color, size }) => (
                        <ShareIcon stroke={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
            <DrawerTabs.Screen
                name='RateUs'
                component={RateUs}
                options={{
                    title: 'Rate Us',
                    drawerIcon: ({ color, size }) => (
                        <RateUsIcon stroke={color} fill={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
            <DrawerTabs.Screen
                name='AppCode'
                component={AppCode}
                options={{
                    title: 'App Code',
                    drawerIcon: ({ color, size }) => (
                        <AppCodeIcon stroke={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
        </DrawerTabs.Navigator>
        // </View>
    )
}

export default Drawer

const styles = StyleSheet.create({})