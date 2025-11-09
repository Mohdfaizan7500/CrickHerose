// CustomDrawer.js
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View, Modal, ScrollView, Dimensions } from 'react-native'
import React, { useState } from 'react'
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { s, vs } from 'react-native-size-matters';
import { CoinsIcon, LogOutIcon, ShareIcon } from '../Assets/svg/icon'; // Replace with your actual icons
import { useSelector } from 'react-redux';
import FastImage from 'react-native-fast-image';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { logoutUser } from '../store/slices/userSlice'; // Update path as needed
import { useNavigation } from '@react-navigation/native';
import Share from 'react-native-share';

const { width: screenWidth } = Dimensions.get('window');

const CustomDrawer = (props) => {
    const { t } = useTranslation();
    const [shareModalVisible, setShareModalVisible] = useState(false);

    // Fetch user data from Redux (adjust according to your store structure)
    const { userName, user, imagePath, userMobile } = useSelector((state) => state.user);

    const dispatch = useDispatch();
    const navigation = useNavigation();

    const capitalizeFirstLetter = (str) => {
        if (!str || typeof str !== 'string') return '';
        return str.charAt(0).toUpperCase() + str.slice(1);
    };

    // Fallback logic for userName
    let displayName = userName;
    if (!displayName || displayName === 'null') {
        if (user && user.data && user.data.user && user.data.user.name) {
            displayName = user.data.user.name;
        }
    }
    let userMobileNum = userMobile;
    if (!userMobileNum || userMobileNum === 'null') {
        if (user && user.data && user.data.user && user.data.user.mobile) {
            userMobileNum = user.data.user.mobile;
        }
    }

    // Get userId for logout
    let userId = null;
    if (user) {
        if (user.data && user.data.user && user.data.user._id) {
            userId = user.data.user._id;
        } else if (user._id) {
            userId = user._id;
        }
    }

    const logouthandle = async () => {
        const goToLogin = () => navigation.navigate("Login");
        if (!userId) {
            setTimeout(goToLogin, 300);
            return;
        }
        try {
            const result = await dispatch(logoutUser(userId));
            if (result.payload === true) {
                navigation.navigate("Login");
            }
        } catch (e) {
            setTimeout(goToLogin, 300);
        }
    }

    // Share app data
    const shareApps = [
        {
            id: 1,
            name: t('WhatsApp') || 'WhatsApp',
            icon: require('../Assets/images/whatsapp-icon.png'),
            packageName: 'com.whatsapp',
            color: '#3DEB5E'
        },
        {
            id: 2,
            name: t('facebook') || 'Facebook',
            icon: require('../Assets/images/facebook-icon.png'),
            packageName: 'com.facebook.katana',
            color: '#fff'
        },
        {
            id: 3,
            name: t('instagram') || 'Instagram',
            icon: require('../Assets/images/insta.jpg'),
            packageName: 'com.instagram.android',
            color: '#E4405F'
        },
        {
            id: 4,
            name: t('telegram') || 'Telegram',
            icon: require('../Assets/images/telegram-icon.png'),
            packageName: 'org.telegram.messenger',
            color: '#3FA9F5'
        },
        {
            id: 5,
            name: t('twitter') || 'Twitter',
            icon: require('../Assets/images/twitter-icon.png'),
            packageName: 'com.twitter.android',
            width: s(40),
            height: s(40),
            color: '#50ABF1'
        },
        {
            id: 6,
            name: t('messages') || 'Messages',
            icon: require('../Assets/images/messages-icon.png'),
            packageName: 'com.android.mms',
            width: s(40),
            height: s(40),
            color: '#fff'
        },
        {
            id: 7,
            name: t('gmail') || 'Gmail',
            icon: require('../Assets/images/gmail-icon.png'),
            packageName: 'com.google.android.gm',
            width: s(40),
            height: s(40),
            color: '#fff'
        },
        {
            id: 8,
            name: t('more') || 'More',
            icon: require('../Assets/images/more-icon.png'),
            packageName: 'more',
            width: s(40),
            height: s(40),
            color: '#fff'
        }
    ];

    // Share content configuration
    const shareContent = {
        title: 'Cricket Heroes App',
        message: 'Check out this amazing cricket app! Download now to access great cricket content.',
        url: 'https://yourappdownloadlink.com', // Replace with your app download link
        subject: 'Cricket Heroes App Recommendation'
    };

    const handleShare = async (app) => {
        if (app.packageName === 'more') {
            // Open generic share sheet
            try {
                await Share.open(shareContent);
            } catch (error) {
                console.log('Share error:', error);
            }
            setShareModalVisible(false);
            return;
        }

        try {
            const shareOptions = {
                title: shareContent.title,
                message: shareContent.message,
                url: shareContent.url,
                social: Share.Social[app.name.toUpperCase()] || Share.Social.WHATSAPP,
            };

            await Share.shareSingle(shareOptions);
        } catch (error) {
            console.log('Share error:', error);
            // Fallback to generic share
            try {
                await Share.open(shareContent);
            } catch (fallbackError) {
                console.log('Fallback share error:', fallbackError);
            }
        }
        setShareModalVisible(false);
    };

    const ShareModal = () => (
        <Modal
            animationType="slide"
            transparent={true}
            visible={shareModalVisible}
            onRequestClose={() => setShareModalVisible(false)}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContainer}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>{t('shareApp') || 'Share App'}</Text>
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => setShareModalVisible(false)}
                        >
                            <Text style={styles.closeButtonText}>×</Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.modalSubtitle}>
                        {t('shareWithFriends') || 'Share with your friends'}
                    </Text>

                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.appsScrollContainer}
                    >
                        {shareApps.map((app) => (
                            <TouchableOpacity
                                key={app.id}
                                style={styles.appItem}
                                onPress={() => handleShare(app)}
                            >
                                <View style={[styles.appIconContainer, { backgroundColor: app.color }]}>
                                    <Image
                                        source={app.icon}
                                        style={[styles.appIcon, { width: app?.width || s(60), height: app?.height || s(60) }]}
                                        resizeMode='cover'
                                    />
                                </View>
                                <Text style={styles.appName}>{app.name}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    <View style={styles.modalFooter}>
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={() => setShareModalVisible(false)}
                        >
                            <Text style={styles.cancelButtonText}>
                                {t('cancel') || 'Cancel'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );

    return (
        <View style={{ flex: 1 }}>
            <View style={{ flex: 1 }}>
                <View style={{ backgroundColor: '#1E40AF', height: vs(160), borderTopLeftRadius: s(14), overflow: "hidden" }}>
                    <View style={{
                        alignItems: 'flex-start', alignSelf: 'flex-start', marginLeft: s(20), zIndex: 1, height: "100%",
                        justifyContent: 'center', gap: s(0),
                    }}>
                        <Image
                            source={imagePath ? { uri: imagePath } : require('../Assets/images/avatar2.png')}
                            style={{ height: s(70), width: s(70), borderRadius: s(40), marginBottom: s(10), borderWidth: s(3), borderColor: '#FFFFFF' }}
                        />
                        <Text style={[styles.title, { zIndex: 1 }]}>
                            {displayName ? capitalizeFirstLetter(displayName) : '[No user data]'}
                        </Text>
                        {userMobileNum ? (
                            <Text style={[styles.title, { fontSize: s(12), color: '#fff', marginTop: 2 }]}>+91 {userMobileNum}</Text>
                        ) : null}

                        <View style={{ flexDirection: "row", alignItems: "center", gap: s(5), marginTop: s(5), }}>
                            <CoinsIcon />
                            <Text style={[styles.title, { fontSize: s(12) }]}> 280 {t('coins') || 'Coins'}</Text>
                        </View>
                    </View>
                    <FastImage source={require('../Assets/images/cricket-bg.gif')} // Replace with your cricket background
                        style={{ width: "100%", height: "100%", position: "absolute", zIndex: 0, }}
                        resizeMode='stretch'
                    />
                </View>

                <View style={{ flex: 1, backgroundColor: '#FFFFFF', paddingTop: s(20), paddingHorizontal: s(10) }}>
                    <DrawerItemList {...props} />
                </View>
            </View>

            <View style={{ paddingHorizontal: s(20), height: vs(100), justifyContent: 'space-evenly', borderTopWidth: s(1), borderColor: '#ccc' }}>
                <TouchableOpacity
                    onPress={() => setShareModalVisible(true)}
                    style={{ flexDirection: "row", alignItems: "center", gap: s(20) }}
                >
                    <ShareIcon width={s(24)} fill={'#6B7280'} height={s(24)} />
                    <Text style={styles.ButtonText}>{t('share') || 'Share'}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {
                    Alert.alert(t("alert") || "Alert", t('doyouwant') || 'Do you want to logout?', [
                        { text: t('cancel') || 'Cancel', style: "cancel" },
                        { text: t("ok") || 'OK', onPress: () => logouthandle() }
                    ]);
                }} style={{ flexDirection: "row", alignItems: "center", gap: s(20) }}>
                    <LogOutIcon width={s(24)} fill={'#6B7280'} height={s(24)} />
                    <Text style={styles.ButtonText}>{t('logout') || 'Logout'}</Text>
                </TouchableOpacity>
            </View>

            <ShareModal />
        </View>
    )
}

export default CustomDrawer

const styles = StyleSheet.create({
    title: {
        fontSize: s(16),
        color: '#FFFFFF',
        fontFamily: "Fredoka-Regular"
    },
    ButtonText: {
        fontSize: s(12),
        fontFamily: "Roboto-Medium",
        color: '#6B7280'
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'transparent',
        justifyContent: 'flex-end',
    },
    modalContainer: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: s(20),
        borderTopRightRadius: s(20),
        paddingHorizontal: s(20),
        paddingTop: s(20),
        elevation: 5,
        paddingBottom: s(30),
        maxHeight: '60%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: s(10),
    },
    modalTitle: {
        fontSize: s(18),
        fontFamily: "Roboto-Bold",
        color: '#1E40AF',
    },
    closeButton: {
        padding: s(5),
    },
    closeButtonText: {
        fontSize: s(24),
        color: '#6B7280',
        fontWeight: 'bold',
    },
    modalSubtitle: {
        fontSize: s(14),
        fontFamily: "Roboto-Regular",
        color: '#6B7280',
        marginBottom: s(20),
        textAlign: 'center',
    },
    appsScrollContainer: {
        paddingHorizontal: s(10),
        paddingVertical: s(10),
    },
    appItem: {
        alignItems: 'center',
        marginHorizontal: s(12),
        width: s(70),
    },
    appIconContainer: {
        width: s(60),
        height: s(60),
        borderRadius: s(15),
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: s(8),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        overflow: "hidden"
    },
    appIcon: {
        width: "100%",
        height: "100%"
    },
    appName: {
        fontSize: s(12),
        fontFamily: "Roboto-Medium",
        color: '#1F2937',
        textAlign: 'center',
    },
    modalFooter: {
        marginTop: s(20),
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        paddingTop: s(15),
    },
    cancelButton: {
        backgroundColor: '#f8f9fa',
        paddingVertical: s(12),
        borderRadius: s(10),
        alignItems: 'center',
    },
    cancelButtonText: {
        fontSize: s(14),
        fontFamily: "Roboto-Medium",
        color: '#6B7280',
    },
})