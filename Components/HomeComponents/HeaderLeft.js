import { Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { DrawerBarIcon } from '../../Assets/Icons/SVGIcons'
import { s } from 'react-native-size-matters'
import THEME from '../../Constants/color'
import { useNavigation } from '@react-navigation/native'

const HeaderLeft = () => {
    const navigation = useNavigation();
    return (
        <View style={{ flexDirection: "row", alignItems: "center", marginLeft: s(15), gap: s(25) }}>
            <View style={{ padding: s(10) }}>
                <Pressable onPress={() => { navigation.openDrawer() }}>
                    <DrawerBarIcon width={s(18)} height={s(18)} fill={THEME.light.white} />
                </Pressable>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: s(5) }}>
                <Image source={require('../../Assets/images/ceicheroicon.png')}
                    style={{ width: s(28), height: s(28), tintColor: THEME.light.white }}
                />
                <View style={styles.TryContainer}>
                    <Text style={{ color: THEME.light.white, fontSize: s(12) }}>Try Pro Free</Text>
                </View>
            </View>
        </View>
    )
}

export default HeaderLeft

const styles = StyleSheet.create({
    TryContainer: {
        borderWidth: s(1),
        paddingHorizontal: s(8),
        paddingVertical: s(2),
        borderColor: THEME.light.white,
        borderRadius: s(4)
    }
})