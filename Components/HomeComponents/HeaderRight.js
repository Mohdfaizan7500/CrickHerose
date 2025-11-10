import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { BellIcon, MessageIcon, SearchIcon } from '../../Assets/Icons/SVGIcons'
import { s } from 'react-native-size-matters'
import THEME from '../../Constants/color'
import { useNavigation } from '@react-navigation/native'

const HeaderRight = () => {

    const navigation = useNavigation();
    return (

        <View style={styles.conatiner}>
            <TouchableOpacity onPress={()=>{}}>
                <SearchIcon width={s(24)} height={s(24)} stroke={THEME.light.white} />
            </TouchableOpacity>
            <TouchableOpacity onPress={()=>{}}>
                <MessageIcon width={s(24)} height={s(24)} stroke={THEME.light.white} />
            </TouchableOpacity>
            <TouchableOpacity onPress={()=>{}}>
                <BellIcon width={s(24)} height={s(24)} stroke={THEME.light.white} />
            </TouchableOpacity>
        </View>
    )
}

export default HeaderRight

const styles = StyleSheet.create({
    conatiner: {
        flexDirection: 'row',
        gap: s(15),
        marginRight: s(15)
    }
})