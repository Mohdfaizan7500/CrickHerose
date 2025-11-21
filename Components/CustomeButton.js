import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import THEME from '../Constants/color'
import { s } from 'react-native-size-matters'

const CustomeButton = ({ onPress, title ,ph,pv,mt}) => {
    return (
        <TouchableOpacity style={[styles.buttonContainer,{paddingHorizontal:ph, paddingVertical:pv,
            marginTop:s(mt) || 0
        }]} onPress={onPress}>
            <Text style={styles.buttontext}>{title}

            </Text>
        </TouchableOpacity>
    )
}

export default CustomeButton

const styles = StyleSheet.create({
    buttonContainer: {
        backgroundColor: THEME.light.cyan,
        paddingHorizontal:s(26),
        paddingVertical: s(10),
        borderRadius: s(2),
    },
    buttontext: {
        fontSize: s(14),
        color: THEME.light.white
    }
})