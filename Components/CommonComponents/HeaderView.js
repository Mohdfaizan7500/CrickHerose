import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import THEME from '../../Constants/color'
import { BackArrowIcon } from '../../Assets/Icons/SVGIcons'
import { s } from 'react-native-size-matters'
import { useNavigation } from '@react-navigation/native'

const HeaderView = ({ title }) => {
    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
                <BackArrowIcon width={s(20)} height={s(20)} fill={'#fff'} />
            </TouchableOpacity>
            <Text style={styles.HeaderTitle}>{title || `Header title`}</Text>
        </View>
    )
}

export default HeaderView

const styles = StyleSheet.create({
    container: {
        width: "100%",
        // height:70,
        paddingVertical: s(10),
        paddingHorizontal: s(15),
        backgroundColor: THEME.light.primary,
        flexDirection: "row",
        alignItems: "center"
    },
    HeaderTitle: {
        fontSize: s(18),
        fontWeight: '700',
        color: THEME.light.white,
        marginLeft: s(20)
    },
    button: {
        // backgroundColor: "red",
        padding: s(5)
    }
})