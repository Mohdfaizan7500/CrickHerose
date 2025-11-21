import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import THEME from '../../Constants/color';
import { s } from 'react-native-size-matters';
import CustomeButton from '../CustomeButton';
const Highlights = () => {

    const Theme = false;
    const colors = Theme ? THEME.dark : THEME.light;
    return (
        <View style={[styles.container, { backgroundColor: colors.bg }]}>
            <View style={{alignItems:"center",paddingHorizontal:s(25)}}>
                <Image source={require('../../Assets/images/golive.png')} style={styles.image}/>
                <Text style={[styles.text,{color:colors.gray[500]}]}>Sorry, you don't have any Highlights. it is available for select cities onlyt right now.</Text>
                <CustomeButton title={'Go Live'} ph={s(26)} pv={s(10)} mt={s(15)}/>
            </View>
        </View>
    )
}

export default Highlights

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    image:{
        width:s(80),
        height:s(80)
    },
    text:{
        fontSize:s(12),
        textAlign:"center"
        
    }
})