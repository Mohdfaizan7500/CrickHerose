import { StatusBar, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native'
import React, { useState, useRef } from 'react'
import THEME from '../../Constants/color'
import { s, vs } from 'react-native-size-matters'
import Video from 'react-native-video'

const StartMatch = ({ buttonsName = [] }) => {
    const [showLanguageModal, setShowLanguageModal] = useState(false)
    const [selectedLanguage, setSelectedLanguage] = useState('English')
    const [isLoading, setIsLoading] = useState(true)
    const videoRef = useRef(null)

    const languages = [
        { id: 1, name: 'English' },
        { id: 2, name: 'Hindi' },
        { id: 3, name: 'Odia' }
    ]

    const demoVideoUrl = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'

    const handleLanguageSelect = (language) => {
        setSelectedLanguage(language)
        setShowLanguageModal(false)
    }

    const handleVideoLoad = () => setIsLoading(false)
    const handleVideoLoadStart = () => setIsLoading(true)
    const handleVideoError = () => setIsLoading(false)
    const handleVideoBuffer = ({ isBuffering }) => setIsLoading(isBuffering)

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor={THEME.light.primary} barStyle={'light-content'} />

            <View style={styles.content}>
                {/* Language Selector */}
                <View style={styles.languageRow}>
                    <Text style={styles.audioText}>Audio Language:</Text>
                    <TouchableOpacity
                        style={styles.dropdown}
                        onPress={() => setShowLanguageModal(!showLanguageModal)}
                    >
                        <Text style={styles.selectedText}>{selectedLanguage}</Text>
                        <Text style={styles.icon}>▼</Text>
                    </TouchableOpacity>

                    {showLanguageModal && (
                        <View style={styles.modal}>
                            {languages.map((language) => (
                                <TouchableOpacity
                                    key={language.id}
                                    style={[
                                        styles.option,
                                        selectedLanguage === language.name && styles.selectedOption
                                    ]}
                                    onPress={() => handleLanguageSelect(language.name)}
                                >
                                    <Text style={[
                                        styles.optionText,
                                        selectedLanguage === language.name && styles.selectedOptionText
                                    ]}>
                                        {language.name}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}
                </View>

                {/* Video Player */}
                <View style={styles.videoContainer}>
                    <Video
                        ref={videoRef}
                        source={{ uri: demoVideoUrl }}
                        style={styles.video}
                        paused={false}
                        resizeMode="cover"
                        repeat={true}
                        controls={false}
                        muted={true}
                        playWhenInactive={true}
                        playInBackground={false}
                        ignoreSilentSwitch={"ignore"}
                        onLoad={handleVideoLoad}
                        onLoadStart={handleVideoLoadStart}
                        onError={handleVideoError}
                        onBuffer={handleVideoBuffer}
                    />

                    {isLoading && (
                        <View style={styles.loader}>
                            <ActivityIndicator size="large" color={THEME.light.cyan} />
                            <Text style={styles.loaderText}>Loading video...</Text>
                        </View>
                    )}
                </View>

                {/* Suggestion Text */}
                <Text style={styles.suggestion}>
                    Hey, you have not played any matches yet. Why don't you start one with your rival team ?
                </Text>

                {/* Dynamic Buttons */}
                <View style={styles.buttons}>
                    {buttonsName.length > 0 ? (
                        buttonsName.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                style={[
                                    styles.btn,
                                    index === 0 ? styles.primaryBtn : styles.secondaryBtn
                                ]}
                            >
                                <Text style={[
                                    styles.btnText,
                                    index === 0 ? styles.primaryBtnText : styles.secondaryBtnText
                                ]}>
                                    {item}
                                </Text>
                            </TouchableOpacity>
                        ))
                    ) : (
                        // Default buttons if no buttonsName provided
                        <>
                            <TouchableOpacity style={styles.primaryBtn}>
                                <Text style={styles.primaryBtnText}>Start a Match</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.secondaryBtn}>
                                <Text style={styles.secondaryBtnText}>View All Matches</Text>
                            </TouchableOpacity>
                        </>
                    )}
                </View>
            </View>
        </View>
    )
}

export default StartMatch

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: "center",
        justifyContent: "center"
    },
    content: {
        width: "100%",
        alignItems: "center",
        paddingHorizontal: s(15)
    },
    languageRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        paddingHorizontal: s(15),
        position: 'relative'
    },
    audioText: {
        fontSize: s(12),
        color: THEME.light.text
    },
    dropdown: {
        flexDirection: "row",
        width: s(120),
        borderBottomWidth: s(1),
        borderBottomColor: THEME.light.gray[400],
        justifyContent: "space-between",
        paddingHorizontal: s(5),
        paddingVertical: s(6),
        marginLeft: s(5),
        alignItems: "center"
    },
    selectedText: {
        fontSize: s(12),
        color: THEME.light.text
    },
    icon: {
        fontSize: s(10),
        color: THEME.light.gray[400]
    },
    modal: {
        width: s(120),
        backgroundColor: THEME.light.white,
        position: "absolute",
        zIndex: 1,
        elevation: 5,
        top: s(35),
        right: s(15),
        borderRadius: s(6),
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    option: {
        paddingHorizontal: s(12),
        paddingVertical: s(10),
        borderBottomWidth: s(1),
        borderBottomColor: THEME.light.gray[200]
    },
    selectedOption: {
        backgroundColor: THEME.light.cyan + '20'
    },
    optionText: {
        fontSize: s(12),
        color: THEME.light.text
    },
    selectedOptionText: {
        color: THEME.light.cyan,
        fontWeight: '600'
    },
    videoContainer: {
        width: '100%',
        height: vs(200),
        backgroundColor: "#000",
        marginTop: s(8),
        borderRadius: s(10),
        overflow: 'hidden',
        position: 'relative'
    },
    video: {
        width: '100%',
        height: '100%',
    },
    loader: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },
    loaderText: {
        color: THEME.light.white,
        marginTop: s(8),
        fontSize: s(11),
        textAlign: 'center'
    },
    suggestion: {
        color: THEME.light.gray[400],
        textAlign: "center",
        marginTop: s(15),
        fontSize: s(12),
        lineHeight: s(18)
    },
    buttons: {
        width: '100%',
        marginTop: s(8),
        flexDirection: "row",
        gap: s(4)
    },
    btn: {
        paddingVertical: s(10),
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
        borderRadius: s(4),
        borderWidth: s(2),
        borderColor: THEME.light.cyan
    },
    primaryBtn: {
        backgroundColor: THEME.light.cyan,
    },
    secondaryBtn: {
        backgroundColor: THEME.light.white,
    },
    btnText: {
        fontSize: s(12),
        fontWeight: "500",
    },
    primaryBtnText: {
        color: THEME.light.white,
    },
    secondaryBtnText: {
        color: THEME.light.cyan,
    }
})