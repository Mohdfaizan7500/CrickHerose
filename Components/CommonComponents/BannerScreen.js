import { Image, StyleSheet, Text, View, FlatList, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import THEME from "../../Constants/color";
import HeaderView from "./HeaderView";
import { s, vs } from "react-native-size-matters";
import { CheckIcon } from "../../Assets/Icons/SVGIcons";
import { useRoute, useNavigation } from "@react-navigation/native";
import { set_banner_pic, set_logo_pic } from "../../store/slices/userSlice"; // Import your Redux actions

const BannerScreen = () => {
    const dispatch = useDispatch();
    const { Theme } = useSelector((state) => state.auth);
    const colors = Theme === "light" ? THEME.light : THEME.dark;
    const navigation = useNavigation();

    const route = useRoute();
    const modalType = route?.params?.modalType;
    console.log("modalType:", modalType);

    const [selectedImage, setSelectedImage] = useState(null);

    const bannerData = [
        { id: "1", image: "https://img.freepik.com/free-photo/cartoon-character-playing-cricket-game-field_23-2151518983.jpg?semt=ais_hybrid&w=740&q=80" },
        { id: "2", image: "https://t3.ftcdn.net/jpg/06/22/49/36/360_F_622493661_6nSwrIsmMfMWM3QY4VwwBIEvYwnwt2nl.jpg" },
        { id: "3", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsBp92OEZTgx8Jkpf3q6ZQ83sxmL4XnKWW5mqrNpAL6pDCco1nvCuMb6xwHWLgLCwBxBQ&usqp=CAU" },
        { id: "4", image: "https://t4.ftcdn.net/jpg/07/67/65/69/360_F_767656917_7eO1pxxNZeZp9xC8j77axHXbeIT5rN6E.jpg" },
        { id: "5", image: "https://media.istockphoto.com/id/512279160/vector/batsman-playing-cricket-championship.jpg?s=612x612&w=0&k=20&c=TRIf8pSr_XQIH3doMlsvpj16eNzx3_b9ys4ie_B-4Z0=" },
    ];

    const logoData = [
        { id: "1", image: "https://marketplace.canva.com/EAF0H1avYvg/1/0/800w/canva-blue-and-red-illustrative-cricket-club-sports-logo-ua7qYmLI6XM.jpg" },
        { id: "2", image: "https://dynamic.brandcrowd.com/asset/logo/1a321ab2-9ccb-4cc1-9713-07175d3e8d26/logo-search-grid-2x?logoTemplateVersion=3&v=638953979517000000&layout=auto-1-1" },
        { id: "3", image: "https://media.istockphoto.com/id/1401271244/vector/badge-emblem-cricket-logo-cricket-team-sport-design-vector-on-dark-background.jpg?s=612x612&w=0&k=20&c=g8FrxVWcwecCBFRfhfjffn7ZP_hi0LVH-hu7SaaSMAg=" },
        { id: "4", image: "https://dynamic.brandcrowd.com/asset/logo/65c6a101-6f27-4c61-aab9-2555c64e2e47/logo-search-grid-2x?logoTemplateVersion=1&v=638909964034800000&layout=auto-1-1" },
        { id: "5", image: "https://marketplace.canva.com/EAGHJlnvnFA/1/0/1600w/canva-orange-and-yellow-illustrative-cricket-club-logo-Lhjv7tp-lNg.jpg" },
        { id: "6", image: "https://assets.designhill.com/design-blog/wp-content/uploads/2025/03/1-5.jpg" },
        { id: "7", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIoOr8tkUMa16Qv24WxWJszn4tbfQkeFSD7JIchlAMj9-sUoFMg0TeKyqtttZYYljwOOE&usqp=CAU" },
        { id: "8", image: "https://static-cse.canva.com/blob/2242383/1600w-8CIQQEwJHW4.jpg" },
    ];

    const handleDone = () => {
        if (selectedImage) {
            // Save to Redux based on modalType
            if (modalType === "banner") {
                dispatch(set_banner_pic(selectedImage));
                console.log('Banner saved to Redux:', selectedImage);
            } else if (modalType === "logo") {
                dispatch(set_logo_pic(selectedImage));
                console.log('Logo saved to Redux:', selectedImage);
            }
            
            // Navigate back to previous screen
            navigation.goBack();
        }
    };

    const renderBannerItem = ({ item }) => (
        <TouchableOpacity 
            onPress={() => setSelectedImage(item.image)}
            activeOpacity={0.7}
        >
            <View style={styles.bannerView}>
                <Image 
                    source={{ uri: item.image }} 
                    style={styles.bannerImage} 
                    resizeMode="cover" 
                />
                {selectedImage === item.image && (
                    <View style={styles.overlay}>
                        <CheckIcon stroke={THEME.light.white} width={s(30)} height={s(30)} />
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );

    const renderLogoItem = ({ item }) => (
        <TouchableOpacity 
            onPress={() => setSelectedImage(item.image)}
            activeOpacity={0.7}
            style={styles.logoItem}
        >
            <View style={styles.logoBox}>
                <Image
                    source={{ uri: item.image }}
                    style={styles.logoImage}
                    resizeMode="cover"
                />
                {selectedImage === item.image && (
                    <View style={styles.overlay}>
                        <CheckIcon stroke="#fff" width={s(24)} height={s(24)} />
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: colors.bg }]}>
            <HeaderView title={`CricHeroes Gallery`} />

            {modalType === "banner" ? (
                <FlatList
                    data={bannerData}
                    renderItem={renderBannerItem}
                    keyExtractor={(item) => item.id}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.bannerContent}
                />
            ) : (
                <FlatList
                    data={logoData}
                    renderItem={renderLogoItem}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.logoContent}
                    columnWrapperStyle={styles.columnWrapper}
                />
            )}

            {selectedImage && (
                <TouchableOpacity 
                    style={styles.doneButton}
                    onPress={handleDone}
                    activeOpacity={0.8}
                >
                    <Text style={styles.doneButtonText}>Done</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

export default BannerScreen;

const styles = StyleSheet.create({
    container: { 
        flex: 1 
    },
    bannerContent: { 
        paddingBottom: vs(90),
        paddingTop: vs(10)
    },
    logoContent: { 
        paddingBottom: vs(90),
        paddingTop: vs(10),
        paddingHorizontal: s(10)
    },
    columnWrapper: {
        justifyContent: 'space-between',
        marginBottom: vs(10)
    },
    bannerView: {
        width: "95%",
        height: vs(130),
        alignSelf: "center",
        borderRadius: s(6),
        overflow: "hidden",
        backgroundColor: "#f0f0f0",
        marginBottom: vs(10),
    },
    bannerImage: { 
        width: "100%", 
        height: "100%" 
    },
    logoItem: {
        flex: 1,
        marginHorizontal: s(5),
    },
    logoBox: {
        width: "100%",
        height: vs(120),
        borderRadius: s(6),
        overflow: "hidden",
        backgroundColor: "#f0f0f0",
        justifyContent: "center",
        alignItems: "center",
    },
    logoImage: { 
        width: "100%", 
        height: "100%" 
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(61, 218, 210, 0.7)",
        justifyContent: "center",
        alignItems: "center",
    },
    doneButton: {
        width: "90%",
        height: vs(45),
        backgroundColor: THEME.light.cyan,
        alignSelf: "center",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: s(6),
        position: "absolute",
        bottom: vs(15),
    },
    doneButtonText: { 
        color: "white", 
        fontSize: s(16), 
        fontWeight: "bold" 
    },
});