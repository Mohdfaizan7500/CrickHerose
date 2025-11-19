import { StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Test = () => {
    const insets = useSafeAreaInsets();
    console.log("StatusBar Height:", insets);
    return (
        <View style={{ flex: 1, backgroundColor: "#fff", paddingTop: insets.top, paddingBottom: insets.bottom }}>
            <StatusBar backgroundColor={'red'} barStyle={'dark-content'} />
            <View style={{ flex: 1, backgroundColor: "red" }}>
                <Text>tfty</Text>
            </View>
        </View>
    )
}

export default Test

const styles = StyleSheet.create({})