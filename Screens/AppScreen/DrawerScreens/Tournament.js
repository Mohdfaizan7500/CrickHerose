import { Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState, useCallback, useEffect } from 'react'
import THEME from '../../../Constants/color';
import HeaderView from '../../../Components/CommonComponents/HeaderView';
import { CameranIcon, DownloadIcon, PhotosIcon } from '../../../Assets/Icons/SVGIcons';
import { s, vs } from 'react-native-size-matters';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import { useSelector, useDispatch } from 'react-redux';
import { set_banner_pic, set_logo_pic } from '../../../store/slices/userSlice';
import ImagePicker from 'react-native-image-crop-picker';
import { useNavigation } from '@react-navigation/native';

const Tournament = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  // Get banner and logo from Redux store
  const { banner_pic, logo_pic } = useSelector(state => state.user);
  console.log('Redux banner:', banner_pic);
  console.log('Redux logo:', logo_pic);

  const Theme = false;
  const colors = Theme ? THEME.dark : THEME.light;

  // State management
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState(''); // 'banner' or 'logo'

  // Sync local state with Redux on component mount
  useEffect(() => {
    console.log('Component mounted with Redux state:', { banner_pic, logo_pic });
  }, [banner_pic, logo_pic]);

  // Memoized image picker function for banner (with 16:9 cropping)
  const pickBannerImage = useCallback(async (sourceType) => {
    try {
      let result;

      if (sourceType === 'camera') {
        // For camera, use react-native-image-picker and then crop
        const cameraResult = await launchCamera({
          mediaType: "photo",
          quality: 0.7,
          includeBase64: false,
        });

        if (!cameraResult.didCancel && cameraResult.assets?.length > 0) {
          // Open cropper after taking photo
          result = await ImagePicker.openCropper({
            path: cameraResult.assets[0].uri,
            width: 1600,
            height: 900,
            cropping: true,
            cropperCircleOverlay: false,
            aspectRatio: [16, 9],
            includeBase64: false,
          });
        }
      } else {
        // For gallery, use react-native-image-crop-picker directly with cropping
        result = await ImagePicker.openPicker({
          width: 1600,
          height: 900,
          cropping: true,
          cropperCircleOverlay: false,
          aspectRatio: [16, 9],
          mediaType: 'photo',
          includeBase64: false,
        });
      }

      if (result) {
        const uri = result.path;
        dispatch(set_banner_pic(uri));
        console.log('Banner set in Redux (16:9):', uri);
        setModalVisible(false);
      }
    } catch (error) {
      console.log('Banner image picker error:', error);
      // Fallback to regular image picker if cropping fails
      if (error.code !== 'E_PICKER_CANCELLED') {
        const options = {
          mediaType: "photo",
          quality: 0.7,
          includeBase64: false,
        };

        const fallbackResult = sourceType === 'camera'
          ? await launchCamera(options)
          : await launchImageLibrary(options);

        if (!fallbackResult.didCancel && fallbackResult.assets?.length > 0) {
          const uri = fallbackResult.assets[0].uri;
          dispatch(set_banner_pic(uri));
          console.log('Banner set in Redux (fallback):', uri);
          setModalVisible(false);
        }
      }
    }
  }, [dispatch]);

  // Memoized image picker function for logo (no cropping or circular cropping)
  const pickLogoImage = useCallback(async (sourceType) => {
    try {
      let result;

      if (sourceType === 'camera') {
        // For camera, use react-native-image-picker
        const cameraResult = await launchCamera({
          mediaType: "photo",
          quality: 0.7,
          includeBase64: false,
        });

        if (!cameraResult.didCancel && cameraResult.assets?.length > 0) {
          // Optional: Crop logo to square/circle
          result = await ImagePicker.openCropper({
            path: cameraResult.assets[0].uri,
            width: 400,
            height: 400,
            cropping: true,
            cropperCircleOverlay: true, // Circular crop for logos
            aspectRatio: [1, 1],
            includeBase64: false,
          });
        }
      } else {
        // For gallery, use react-native-image-crop-picker with circular crop
        result = await ImagePicker.openPicker({
          width: 400,
          height: 400,
          cropping: true,
          cropperCircleOverlay: true, // Circular crop for logos
          aspectRatio: [1, 1],
          mediaType: 'photo',
          includeBase64: false,
        });
      }

      if (result) {
        const uri = result.path;
        dispatch(set_logo_pic(uri));
        console.log('Logo set in Redux:', uri);
        setModalVisible(false);
      }
    } catch (error) {
      console.log('Logo image picker error:', error);
      // Fallback to regular image picker if cropping fails
      if (error.code !== 'E_PICKER_CANCELLED') {
        const options = {
          mediaType: "photo",
          quality: 0.7,
          includeBase64: false,
        };

        const fallbackResult = sourceType === 'camera'
          ? await launchCamera(options)
          : await launchImageLibrary(options);

        if (!fallbackResult.didCancel && fallbackResult.assets?.length > 0) {
          const uri = fallbackResult.assets[0].uri;
          dispatch(set_logo_pic(uri));
          console.log('Logo set in Redux (fallback):', uri);
          setModalVisible(false);
        }
      }
    }
  }, [dispatch]);

  // Combined image picker function
  const pickImage = useCallback(async (sourceType) => {
    if (modalType === "banner") {
      await pickBannerImage(sourceType);
    } else if (modalType === "logo") {
      await pickLogoImage(sourceType);
    }
  }, [modalType, pickBannerImage, pickLogoImage]);

  // Modal handlers
  const openBannerModal = useCallback(() => {
    setModalType('banner');
    setModalVisible(true);
  }, []);

  const openLogoModal = useCallback(() => {
    setModalType('logo');
    setModalVisible(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalVisible(false);
    setModalType('');
  }, []);

  // Render banner section - now using Redux state
  const renderBanner = useCallback(() => {
    if (banner_pic) {
      return (
        <TouchableOpacity style={styles.imageContainer} onPress={openBannerModal}>
          <Image source={{ uri: banner_pic }} style={styles.bannerImage} resizeMode="cover" />
          <View style={styles.cameraCircle}>
            <CameranIcon width={s(12)} height={s(12)} fill={THEME.light.white} />
          </View>
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity style={styles.bannernotAvail} onPress={openBannerModal}>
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
        <Text style={styles.addText}>Add Banner</Text>
      </TouchableOpacity>
    );
  }, [banner_pic, openBannerModal]);

  // Render logo section - now using Redux state
  const renderLogo = useCallback(() => (
    <View style={styles.addlogoContainer}>
      <TouchableOpacity style={styles.logoContainer} onPress={openLogoModal}>
        {logo_pic ? (
          <Image source={{ uri: logo_pic }} style={styles.logoImage} resizeMode='cover' />
        ) : (
          <Image
            source={require('../../../Assets/images/logo.png')}
            style={styles.logoImage}
            resizeMode='cover'
          />
        )}
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.cameraCircle, { right: s(0), top: s(40) }]}
        onPress={openLogoModal}
      >
        <CameranIcon width={s(12)} height={s(12)} fill={THEME.light.white} />
      </TouchableOpacity>
      <Text style={styles.addText}>Add Logo</Text>
    </View>
  ), [logo_pic, openLogoModal]);

  // Render modal content
  const renderModal = useCallback(() => (
    <Modal
      visible={modalVisible}
      transparent={true}
      animationType="fade"
      onRequestClose={closeModal}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={closeModal}
      >
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>
            Add {modalType === 'banner' ? 'Banner' : 'Logo'}
          </Text>

          

          <View style={styles.modalOptions}>
            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => pickImage('library')}
            >
              <View style={styles.iconCircle}>
                <DownloadIcon width={s(24)} height={s(24)} stroke={THEME.light.white} />
              </View>
              <Text style={styles.modalOptionText}>Upload from your device</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => {
                closeModal()
                navigation.navigate('BannerScreen',{modalType})}}
            >
              <View style={styles.iconCircle}>
                <PhotosIcon width={s(24)} height={s(24)} fill={THEME.light.white} />
              </View>
              <Text style={styles.modalOptionText}>Upload from our Gallery</Text>
            </TouchableOpacity>
          </View>


        </View>
      </TouchableOpacity>
    </Modal>
  ), [modalVisible, modalType, closeModal, pickImage]);

  return (
    <View style={styles.conatiner}>
      <HeaderView title={'Add a Tournament/Series'} />

      <View style={styles.banner}>
        {renderBanner()}
        {renderLogo()}
      </View>

      {renderModal()}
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
    height: vs(180),
    borderBottomWidth: s(1),
    borderBottomColor: THEME.light.border,
    position: 'relative'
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
  },
  logoContainer: {
    width: s(60),
    height: s(60),
    backgroundColor: THEME.light.white,
    borderRadius: s(100),
    borderWidth: s(2),
    borderColor: THEME.light.border,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden"
  },
  logoImage: {
    width: "100%",
    height: "100%"
  },
  addlogoContainer: {
    alignItems: "center",
    position: "absolute",
    bottom: vs(-50),
    left: s(15)
  },
  addText: {
    fontSize: s(12),
    color: THEME.light.gray[500],
    marginTop: s(5)
  },
  
  aspectRatioInfo: {
    fontSize: s(12),
    color: THEME.light.gray[500],
    textAlign: 'center',
    marginBottom: s(15),
    fontStyle: 'italic'
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: s(20)
  },
  modalContent: {
    width: '100%',
    backgroundColor: THEME.light.white,
    borderRadius: s(16),
    padding: s(20),
    alignItems: 'center'
  },
  modalTitle: {
    fontSize: s(18),
    fontWeight: '600',
    color: THEME.light.primary,
    marginBottom: s(10)
  },
  modalOptions: {
    flexDirection: "row",
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: s(20)
  },
  modalOption: {
    alignItems: "center",
    flex: 1,
    marginHorizontal: s(10)
  },
  iconCircle: {
    width: s(60),
    height: s(60),
    borderRadius: s(100),
    backgroundColor: '#000000b4',
    justifyContent: "center",
    alignItems: "center",
    marginBottom: s(8)
  },
  modalOptionText: {
    fontSize: s(12),
    color: THEME.light.gray[500],
    textAlign: 'center',
    lineHeight: s(16)
  },

});