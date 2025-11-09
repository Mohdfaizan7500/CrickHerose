import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { DrawerItemList } from '@react-navigation/drawer'
import { HomeIcon } from '../../Assets/Icons/SVGIcons'
import { s } from 'react-native-size-matters'

const CustomDrawer = (props) => {
    return (
        <View style={{ flex: 1 }}>

            <View style={{
                height: 130, backgroundColor: '#1f1b18ff', alignItems: 'center', justifyContent: 'space-between', flexDirection: "row",
                paddingHorizontal: s(10)
            }}>
                <View style={{ flexDirection: "row", alignItems: 'center', }} >
                    <View style={{ height: 80, width: 80, borderRadius: 40, marginBottom: 10, backgroundColor: "red" }} >
                        <Image source={require('../../Assets/images/user.jpg')}
                            style={{ width: "100%", height: "100%", borderRadius: 40 }}
                        />

                    </View>
                    <View style={{ gap: s(4), marginLeft: s(15) }}>
                        <Text style={{ color: '#fff', fontSize: s(16) }}>Faizan Khan </Text>
                        <Text style={{ color: '#fff', fontSize: s(12) }}>7078254220</Text>
                        <View style={{
                            borderWidth: s(1), paddingVertical: s(2),
                            borderColor: '#fff', width: s(70),
                            alignItems: "center", justifyContent: "center", borderRadius: s(100)
                        }}>
                            <Text style={{ color: '#fff', fontSize: s(8) }}>Free User</Text>
                        </View>

                    </View>
                </View>
                <View>
                    <View>
                        <HomeIcon width={20} height={20} stroke={'#fff'} />
                    </View>

                </View>

            </View>
            <DrawerItemList {...props} />
        </View>
    )
}

export default CustomDrawer

const styles = StyleSheet.create({})