import { FlatList, Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import THEME from '../../Constants/color'
import { s, vs } from 'react-native-size-matters'
import { CrownIcon } from '../../Assets/Icons/SVGIcons'

const Following = () => {
    // Static tournament data
    const tournamentData = [
        {
            id: 1,
            title: "1st Infinity Cricket Cup",
            image: "https://cdn.britannica.com/63/211663-050-A674D74C/Jonny-Bairstow-batting-semifinal-match-England-Australia-2019.jpg",
            status: "Ongoing",
            date: "04 Oct, 2025 to 22 Nov, 2025",
            location: "Delhi",
            isPremium: true
        },
        {
            id: 2,
            title: "Mumbai Premier League",
            image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500",
            status: "Upcoming",
            date: "15 Nov, 2025 to 30 Dec, 2025",
            location: "Mumbai",
            isPremium: true
        },

    ];

    const renderTournamentCard = ({ item }) => (
        <View style={styles.card}>
            <ImageBackground
                style={styles.imageBackground}
                source={{ uri: item.image }}
                resizeMode='cover'
            >
                <View style={styles.imageOverlay}>
                    <View style={styles.headerRow}>
                        {item.isPremium && (
                            <View style={styles.crownContainer}>
                                <CrownIcon width={s(18)} height={s(18)} fill={THEME.light.white} />
                            </View>
                        )}
                        <Text style={[
                            styles.statusBadge,
                            item.status === 'Ongoing' && styles.ongoingBadge,
                            item.status === 'Upcoming' && styles.upcomingBadge,
                            item.status === 'Completed' && styles.completedBadge
                        ]}>
                            {item.status}
                        </Text>
                    </View>
                    <Text style={styles.tournamentTitle}>{item.title}</Text>
                </View>
            </ImageBackground>
            <View style={styles.cardFooter}>
                <View style={styles.tournamentInfo}>
                    <Text style={styles.infoText}>{item.date}</Text>
                    <Text style={styles.infoText}>{item.location}</Text>
                </View>
                <TouchableOpacity style={styles.followButton}>
                    <Text style={styles.followButtonText}>Follow</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                // data={tournamentData}
                data={[]} // Uncomment to test empty state
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderTournamentCard}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.flatlistContent}
                ListEmptyComponent={() => {
                    return (
                        <View style={styles.emptyContainer}>
                            <View style={styles.emptyContent}>
                                <View style={styles.imageContainer}>
                                    <Image
                                        source={require('../../Assets/images/turnament.png')}
                                        style={styles.emptyImage}
                                        resizeMode='contain'
                                    />
                                </View>
                                {/* <Text style={styles.followTitle}>Follow Tournament</Text> */}
                                <Text style={styles.subheading}>
                                    it's fun to keep a tab on your rivals especially when they are losing! The teams you are following will come here.
                                </Text>
                                <View style={{flexDirection:"row",gap:s(10)}}>
                                 <TouchableOpacity style={[styles.btn,{backgroundColor:THEME.light.bg}]}>
                                    <Text style={[styles.btnText,{color:THEME.light.cyan,}]}>Top Teams</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.btn}>
                                    <Text style={styles.btnText}>Teams around you</Text>
                                </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    )
                }}
            />
        </View>
    )
}

export default Following

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: THEME.light.bg
    },
    flatlistContent: {
        paddingTop: vs(10),
        paddingBottom: vs(10),
        flexGrow: 1, // This ensures the content can scroll
    },
    card: {
        width: "95%",
        height: vs(200),
        backgroundColor: THEME.light.white,
        marginBottom: s(10),
        alignSelf: "center",
        borderRadius: s(4),
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        overflow: "hidden"
    },
    imageBackground: {
        flex: 1,
    },
    imageOverlay: {
        backgroundColor: "#0000004f",
        flex: 1,
        justifyContent: "space-between",
        paddingVertical: s(12),
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: s(15),
    },
    crownContainer: {
        width: s(30),
        height: s(30),
        backgroundColor: THEME.light.primary,
        borderRadius: s(100),
        justifyContent: "center",
        alignItems: "center"
    },
    statusBadge: {
        color: THEME.light.white,
        borderRadius: s(30),
        paddingHorizontal: s(12),
        paddingVertical: s(4),
        fontSize: s(12),
        fontWeight: '600',
    },
    ongoingBadge: {
        backgroundColor: THEME.light.primary,
    },
    upcomingBadge: {
        backgroundColor: '#FFA500',
    },
    completedBadge: {
        backgroundColor: THEME.light.gray[500],
    },
    tournamentTitle: {
        color: THEME.light.white,
        fontSize: s(16),
        fontWeight: '700',
        paddingStart: s(15),
        paddingBottom: s(5),
    },
    cardFooter: {
        backgroundColor: THEME.light.white,
        width: '100%',
        paddingHorizontal: s(15),
        paddingVertical: s(12),
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    tournamentInfo: {
        flex: 1,
    },
    infoText: {
        color: THEME.light.gray[400],
        fontSize: s(12),
        marginBottom: s(2),
    },
    followButton: {
        paddingVertical: s(6),
        paddingHorizontal: s(15),
        borderRadius: s(6),
    },
    followButtonText: {
        color: THEME.light.cyan,
        fontSize: s(14),
        fontWeight: '600',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: s(20),
    },
    emptyContent: {
        alignItems: 'center',
        width: '100%',
    },
    imageContainer: {
        width: s(230),

        height: s(160),
        marginBottom: s(20),
    },
    emptyImage: {
        width: '100%',
        height: '100%',
    },
    followTitle: {
        fontSize: s(16),
        color: THEME.light.gray[400],
        fontWeight: '600',
        marginBottom: s(10),
    },
    subheading: {
        color: THEME.light.gray[400],
        textAlign: 'center',
        fontSize: s(12),
        lineHeight: s(20),
        marginBottom: s(20),
    },
    btn: {
        backgroundColor: THEME.light.cyan,
        paddingHorizontal: s(20),
        paddingVertical: s(10),
        borderRadius: s(4),
        borderWidth:s(1),
        borderColor:THEME.light.cyan
    },
    btnText: {
        fontSize: s(14),
        color: THEME.light.white,
        fontWeight: '600',
    }
})