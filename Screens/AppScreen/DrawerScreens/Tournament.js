import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import THEME from '../../../Constants/color';
import HeaderView from '../../../Components/CommonComponents/HeaderView';
import { CameranIcon } from '../../../Assets/Icons/SVGIcons';
import { s } from 'react-native-size-matters';
import { launchImageLibrary } from 'react-native-image-picker';

const Tournament = () => {
  const Theme = false;
  const colors = Theme ? THEME.dark : THEME.light
  const [banner, setBanner] = useState(null);

  const pickImage = async () => {
    const result = await launchImageLibrary({
      mediaType: "photo",
      quality: 0.7
    });

    if (!result.didCancel && result.assets && result.assets.length > 0) {
      setBanner(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.conatiner}>
      <HeaderView title={'Add a Tournament/Series'} />

      <View style={styles.banner}>

        {banner ? (
          <TouchableOpacity style={styles.imageContainer} onPress={pickImage}>
            <Image
              source={{ uri: banner }}
              style={styles.bannerImage}
              resizeMode="cover"
            />
            <View style={styles.cameraCircle}>
              <CameranIcon width={s(12)} height={s(12)} fill={THEME.light.white} />
            </View>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.bannernotAvail} onPress={pickImage}>
            <View style={{ width: s(60), height: s(60) }}>
              <Image
                source={require('../../../Assets/images/bannerskeleton.png')}
                style={styles.bannerImage}
                resizeMode="cover"
              />
              <View style={[styles.cameraCircle, { right: s(-5), bottom: s(-5) }]}>
                <CameranIcon width={s(12)} height={s(12)} fill={THEME.light.white} />
              </View>
            </View>
            <Text>Add Banner</Text>
          </TouchableOpacity>
        )}

      </View>
    </View>
  )
}

export default Tournament;

const styles = StyleSheet.create({
  conatiner: {
    flex: 1,
    backgroundColor: THEME.light.bg
  },
  banner: {
    width: "100%",
    height: "25%",
    // backgroundColor: "#f5f5f5",
    borderBottomWidth:s(1),
    borderBottomColor:THEME.light.border
  },
  imageContainer: {
    width: "100%",
    height: "100%",
  },
  bannerImage: {
    width: "100%",
    height: "100%",
  },
  cameraCircle: {
    width: s(20),
    height: s(20),
    backgroundColor: THEME.light.primary,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: s(40),
    position: "absolute",
    right: s(10),
    bottom: s(10)
  },
  bannernotAvail: {
    justifyContent: "center",
    alignItems: 'center',
    flex: 1
  }
});
