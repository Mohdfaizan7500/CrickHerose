import { StyleSheet, Text, View } from 'react-native'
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
import { HomeIcon } from '../Assets/Icons/SVGIcons';
import { s, vs } from 'react-native-size-matters';
import CustomDrawer from '../Components/DrawerComponent/CustomDrawer';
const DrawerTabs = createDrawerNavigator();
const Drawer = () => {
    return (
        <DrawerTabs.Navigator
            drawerContent={props => <CustomDrawer {...props} />}
             screenOptions={{
                drawerActiveBackgroundColor: '#fff',
                drawerActiveTintColor: '#dd2424ff',
                drawerInactiveTintColor: '#6d7075ff',
                headerShown: true,
                drawerPosition: 'left',
                drawerLabelStyle: {
                    marginLeft: s(0),
                    // fontFamily: "Roboto-Medium",
                    fontSize: s(12)
                },
                drawerStyle: {
                    width: "80%",
                    // Add any additional styles for the drawer here
                },
                headerStyle: {
                    // backgroundColor: "red",
                    height: vs(45)
                },
                // headerRight: () => HeaderRightContainer()
            }}
        >
            <DrawerTabs.Screen
                name='BottomTabs'
                component={BottomTabs}
                options={{
                    title: 'Home',
                    drawerIcon: ({ color, size }) => (
                        <HomeIcon stroke={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
            <DrawerTabs.Screen
                name='Tournament'
                component={Tournament}
                options={{
                    title: 'Tournament',
                    drawerIcon: ({ color, size }) => (
                        <HomeIcon stroke={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
            <DrawerTabs.Screen
                name='StartAMatch'
                component={StartAMatch}
                options={{
                    title: 'Start A Match',
                    drawerIcon: ({ color, size }) => (
                        <HomeIcon stroke={color} width={size} height={size} />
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
                        <HomeIcon stroke={color} width={size} height={size} />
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
                        <HomeIcon stroke={color} width={size} height={size} />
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
                        <HomeIcon stroke={color} width={size} height={size} />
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
                        <HomeIcon stroke={color} width={size} height={size} />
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
                        <HomeIcon stroke={color} width={size} height={size} />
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
                        <HomeIcon stroke={color} width={size} height={size} />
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
                        <HomeIcon stroke={color} width={size} height={size} />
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
                        <HomeIcon stroke={color} width={size} height={size} />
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
                        <HomeIcon stroke={color} width={size} height={size} />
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
                        <HomeIcon stroke={color} width={size} height={size} />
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
                        <HomeIcon stroke={color} width={size} height={size} />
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
                        <HomeIcon stroke={color} width={size} height={size} />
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
                        <HomeIcon stroke={color} width={size} height={size} />
                    ),
                    headerShown: true
                }}
            />
        </DrawerTabs.Navigator>
    )
}

export default Drawer

const styles = StyleSheet.create({})