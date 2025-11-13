import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import THEME from '../../Constants/color'
import { s, vs } from 'react-native-size-matters'

const Report = ({ onPress }) => {
    return (
        <TouchableOpacity
            style={styles.ReportComponent}
            onPress={onPress}
        >
            <Text style={styles.reportText}>Report Comment</Text>
        </TouchableOpacity>
    )
}

export default Report

const styles = StyleSheet.create({
    ReportComponent: {
        zIndex:2,
        position: "absolute",
        backgroundColor: THEME.light.white,
        top: vs(32),
        right: s(30),
        paddingHorizontal: s(20),
        paddingVertical: s(20),
        elevation: s(5),
        borderRadius: s(5),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        zIndex: 4,
    },
    reportText: {
        fontSize: s(12),
        color: THEME.light.text,
        fontWeight: '500'
    }
})