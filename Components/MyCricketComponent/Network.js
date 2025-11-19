import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import THEME from '../../Constants/color'
import { s, vs } from 'react-native-size-matters'
import { BarIcon, PlusIcon } from '../../Assets/Icons/SVGIcons'

const Network = ({ screenName }) => {
    // Static match data for Completed matches (15 matches)
    const completedMatchData = [
        {
            id: 1,
            userName: "Rajesh Kumar",
            team1: "2 In 1 Club",
            team2: "Shakir 4bd",
            score1: "233/3",
            score2: "202/6",
            overs: "25.0 Ov",
            date: "08-Jun-25",
            venue: "Moradabad, Baba Cricket Academy ",
            result: "2 In 1 Club won by 31 runs"
        },
        {
            id: 2,
            userName: "Priya Sharma",
            team1: "Royal Strikers",
            team2: "Thunder Bolts",
            score1: "189/5",
            score2: "156/8",
            overs: "20.0 Ov",
            date: "07-Jun-25",
            venue: "Delhi Sports Complex",
            result: "Royal Strikers won by 33 runs"
        },
        {
            id: 3,
            userName: "Amit Patel",
            team1: "Super Kings",
            team2: "Mighty Warriors",
            score1: "215/4",
            score2: "218/6",
            overs: "25.0 Ov",
            date: "06-Jun-25",
            venue: "Mumbai Cricket Ground",
            result: "Mighty Warriors won by 4 wickets"
        },
        {
            id: 4,
            userName: "Sneha Gupta",
            team1: "Blue Tigers",
            team2: "Red Lions",
            score1: "175/7",
            score2: "172/9",
            overs: "20.0 Ov",
            date: "05-Jun-25",
            venue: "Chennai MA Stadium",
            result: "Blue Tigers won by 3 runs"
        },
        {
            id: 5,
            userName: "Vikram Singh",
            team1: "Phoenix XI",
            team2: "Dynamos CC",
            score1: "198/3",
            score2: "195/5",
            overs: "25.0 Ov",
            date: "04-Jun-25",
            venue: "Kolkata Eden Gardens",
            result: "Phoenix XI won by 3 runs"
        },
        {
            id: 6,
            userName: "Anjali Reddy",
            team1: "Stellar Performers",
            team2: "Night Riders",
            score1: "165/8",
            score2: "169/4",
            overs: "20.0 Ov",
            date: "03-Jun-25",
            venue: "Bangalore Chinnaswamy",
            result: "Night Riders won by 6 wickets"
        },
        {
            id: 7,
            userName: "Rahul Verma",
            team1: "Victory XI",
            team2: "Challengers",
            score1: "221/5",
            score2: "225/3",
            overs: "25.0 Ov",
            date: "02-Jun-25",
            venue: "Hyderabad Stadium",
            result: "Challengers won by 7 wickets"
        },
        {
            id: 8,
            userName: "Neha Joshi",
            team1: "Titans",
            team2: "Gladiators",
            score1: "188/6",
            score2: "184/9",
            overs: "20.0 Ov",
            date: "01-Jun-25",
            venue: "Pune Cricket Club",
            result: "Titans won by 4 runs"
        },
        {
            id: 9,
            userName: "Sanjay Mehta",
            team1: "Storm Breakers",
            team2: "Fire Hawks",
            score1: "205/2",
            score2: "201/7",
            overs: "25.0 Ov",
            date: "31-May-25",
            venue: "Jaipur Sports Academy",
            result: "Storm Breakers won by 4 runs"
        },
        {
            id: 10,
            userName: "Pooja Desai",
            team1: "United CC",
            team2: "Rising Stars",
            score1: "192/4",
            score2: "193/5",
            overs: "20.0 Ov",
            date: "30-May-25",
            venue: "Ahmedabad Stadium",
            result: "Rising Stars won by 5 wickets"
        },
        {
            id: 11,
            userName: "Arun Malhotra",
            team1: "Thunder XI",
            team2: "Lightning CC",
            score1: "178/5",
            score2: "175/8",
            overs: "20.0 Ov",
            date: "29-May-25",
            venue: "Lucknow Stadium",
            result: "Thunder XI won by 3 runs"
        },
        {
            id: 12,
            userName: "Kavita Nair",
            team1: "Warriors United",
            team2: "Knights Club",
            score1: "210/4",
            score2: "208/7",
            overs: "25.0 Ov",
            date: "28-May-25",
            venue: "Chandigarh Ground",
            result: "Warriors United won by 2 runs"
        },
        {
            id: 13,
            userName: "Deepak Choudhary",
            team1: "Super Giants",
            team2: "Mega Stars",
            score1: "195/6",
            score2: "194/9",
            overs: "20.0 Ov",
            date: "27-May-25",
            venue: "Indore Academy",
            result: "Super Giants won by 1 run"
        },
        {
            id: 14,
            userName: "Meera Iyer",
            team1: "Blaze Riders",
            team2: "Fury XI",
            score1: "185/3",
            score2: "182/5",
            overs: "20.0 Ov",
            date: "26-May-25",
            venue: "Nagpur Stadium",
            result: "Blaze Riders won by 3 runs"
        },
        {
            id: 15,
            userName: "Rohan Kapoor",
            team1: "Ace Strikers",
            team2: "Prime Warriors",
            score1: "225/2",
            score2: "224/4",
            overs: "25.0 Ov",
            date: "25-May-25",
            venue: "Guwahati Ground",
            result: "Ace Strikers won by 1 run"
        }
    ];

    // Static match data for Live matches (10 matches)
    const liveMatchData = [
        {
            id: 1,
            userName: "Rohit Sharma",
            team1: "Mumbai Indians",
            team2: "Chennai Super Kings",
            score1: "145/3",
            score2: "128/5",
            currentOver: "15.2",
            target: "187",
            overs: "20.0 Ov",
            date: "Today",
            venue: "Wankhede Stadium, Mumbai",
            status: "MI needs 42 runs in 28 balls",
            runRate: "8.45",
            requiredRate: "9.00"
        },
        {
            id: 2,
            userName: "Virat Kohli",
            team1: "Royal Challengers",
            team2: "Delhi Capitals",
            score1: "89/2",
            score2: "Yet to bat",
            currentOver: "10.3",
            target: "-",
            overs: "20.0 Ov",
            date: "Today",
            venue: "Chinnaswamy, Bangalore",
            status: "RCB batting - Powerplay",
            runRate: "8.54",
            requiredRate: "-"
        },
        {
            id: 3,
            userName: "MS Dhoni",
            team1: "Punjab Kings",
            team2: "Rajasthan Royals",
            score1: "167/4",
            score2: "89/1",
            currentOver: "9.5",
            target: "168",
            overs: "20.0 Ov",
            date: "Today",
            venue: "Mohali Stadium",
            status: "RR needs 79 runs in 61 balls",
            runRate: "9.05",
            requiredRate: "7.77"
        },
        {
            id: 4,
            userName: "KL Rahul",
            team1: "Sunrisers Hyderabad",
            team2: "Gujarat Titans",
            score1: "203/6",
            score2: "156/3",
            currentOver: "14.1",
            target: "204",
            overs: "20.0 Ov",
            date: "Today",
            venue: "Hyderabad Stadium",
            status: "GT needs 48 runs in 35 balls",
            runRate: "11.02",
            requiredRate: "8.23"
        },
        {
            id: 5,
            userName: "Hardik Pandya",
            team1: "Lucknow Super Giants",
            team2: "Kolkata Knight Riders",
            score1: "132/5",
            score2: "45/0",
            currentOver: "5.2",
            target: "133",
            overs: "20.0 Ov",
            date: "Today",
            venue: "Ekana Stadium, Lucknow",
            status: "KKR needs 88 runs in 88 balls",
            runRate: "8.57",
            requiredRate: "6.00"
        },
        {
            id: 6,
            userName: "Jasprit Bumrah",
            team1: "Ahmedabad Rockets",
            team2: "Pune Warriors",
            score1: "78/1",
            score2: "Yet to bat",
            currentOver: "8.3",
            target: "-",
            overs: "25.0 Ov",
            date: "Today",
            venue: "Narendra Modi Stadium",
            status: "AR batting - Good start",
            runRate: "9.17",
            requiredRate: "-"
        },
        {
            id: 7,
            userName: "Rishabh Pant",
            team1: "Bangalore Blasters",
            team2: "Hyderabad Hurricanes",
            score1: "45/3",
            score2: "Yet to bat",
            currentOver: "6.5",
            target: "-",
            overs: "15.0 Ov",
            date: "Today",
            venue: "KSCA Ground, Bangalore",
            status: "BB struggling early",
            runRate: "6.61",
            requiredRate: "-"
        },
        {
            id: 8,
            userName: "Ravindra Jadeja",
            team1: "Chennai Lions",
            team2: "Mumbai Tigers",
            score1: "112/2",
            score2: "98/4",
            currentOver: "12.4",
            target: "113",
            overs: "18.0 Ov",
            date: "Today",
            venue: "Chepauk, Chennai",
            status: "MT needs 15 runs in 32 balls",
            runRate: "7.82",
            requiredRate: "2.81"
        },
        {
            id: 9,
            userName: "Shikhar Dhawan",
            team1: "Delhi Dynamos",
            team2: "Punjab Panthers",
            score1: "156/8",
            score2: "120/6",
            currentOver: "16.2",
            target: "157",
            overs: "20.0 Ov",
            date: "Today",
            venue: "Arun Jaitley Stadium",
            status: "PP needs 37 runs in 22 balls",
            runRate: "7.36",
            requiredRate: "10.09"
        },
        {
            id: 10,
            userName: "Suryakumar Yadav",
            team1: "Kolkata Royals",
            team2: "Rajasthan Riders",
            score1: "189/5",
            score2: "67/0",
            currentOver: "6.1",
            target: "190",
            overs: "20.0 Ov",
            date: "Today",
            venue: "Eden Gardens, Kolkata",
            status: "RR needs 123 runs in 83 balls",
            runRate: "10.90",
            requiredRate: "8.89"
        }
    ];

    // Use appropriate data based on screenName
    const data = screenName === 'Network' ? completedMatchData : liveMatchData;

    const renderMatchCard = ({ item }) => (
        <View style={styles.card}>
            {
                screenName === 'Network' &&
                <View style={styles.header}>
                    <Text style={styles.userName} numberOfLines={1} ellipsizeMode='tail'>{item.userName}</Text>
                </View>
            }

            <View style={styles.content}>
                <View style={styles.topRow}>
                    <Text style={styles.matchType} numberOfLines={1} ellipsizeMode='tail'>
                        {screenName === 'Network' ? 'Individual Match' : 'Live Match'}
                    </Text>
                    <Text style={[styles.statusBadge, screenName !== 'Network' && styles.liveBadge]}>
                        {screenName === 'Network' ? 'Result' : 'Live'}
                    </Text>
                </View>
                <View style={styles.matchInfo}>
                    <Text style={styles.matchDetails} numberOfLines={1} ellipsizeMode='tail'>
                        {item.date} | {item.overs} | {item.venue}
                    </Text>
                </View>
                <View style={styles.divider} />

                {/* Team 1 */}
                <View style={styles.teamRow}>
                    <Text style={styles.teamName} numberOfLines={1} ellipsizeMode='tail'>{item.team1}</Text>
                    <Text style={styles.score}>
                        {item.score1}
                        {screenName !== 'Network' && item.currentOver && ` (${item.currentOver})`}
                    </Text>
                </View>

                {/* Team 2 */}
                <View style={styles.teamRow}>
                    <Text style={[styles.teamName, styles.losingTeam]} numberOfLines={1} ellipsizeMode='tail'>{item.team2}</Text>
                    <Text style={[styles.score, styles.losingTeam]}>
                        {item.score2}
                        {screenName !== 'Network' && item.target !== '-' && ` | Target: ${item.target}`}
                    </Text>
                </View>

                <View style={styles.divider} />

                {/* Result or Live Status */}
                <Text style={[styles.resultText, screenName !== 'Network' && styles.liveStatus]} numberOfLines={1} ellipsizeMode='tail'>
                    {screenName === 'Network' ? item.result : item.status}
                </Text>

                {/* Additional Live Match Info */}
                {screenName !== 'Network' && (
                    <View style={styles.liveInfo}>
                        <Text style={styles.liveStats}>
                            {item.runRate && `RR: ${item.runRate}`}
                            {item.requiredRate && item.requiredRate !== '-' && ` | RRR: ${item.requiredRate}`}
                        </Text>
                    </View>
                )}

                <View style={styles.actions}>
                    <TouchableOpacity style={styles.actionButton}>
                        <Text style={styles.actionText}>Insights</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <Text style={styles.actionText}>Squads</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={data}
                // data={[]}
                style={styles.flatlistStyle}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderMatchCard}
                ListEmptyComponent={() => (
                    <View style={styles.emptyCard}>
                        <View style={styles.emptyCardContent}>
                            <View style={styles.emptyUserInfo}>
                                <View style={styles.emptyAvatar}></View>
                                <View style={styles.emptyUserDetails}>
                                    <Text style={styles.emptyUserName}>Shail Sheth</Text>
                                    <Text style={styles.emptyUserLocation}>Ahmedabad • 177 Views</Text>
                                    <Text style={styles.emptyUserDescription}>Middle-order batter, LHB, Right-arm medium</Text>
                                </View>
                            </View>
                            <View style={styles.emptyActions}>
                                <View style={styles.followButton}>
                                    <PlusIcon width={s(18)} height={s(18)} stroke={THEME.light.cyan} />
                                    <Text style={styles.followButtonText}>FOLLOW</Text>
                                </View>
                                <View style={styles.insightsButton}>
                                    <BarIcon width={s(16)} height={s(16)} fill={THEME.light.border} />
                                    <Text style={styles.insightsButtonText}>INSIGHTS</Text>
                                </View>
                            </View>
                        </View>
                        <Text style={styles.emptyMessage}>You are not following any cricketer yet. Click on the Follow button to remain updated automatically.</Text>
                        <TouchableOpacity style={styles.findCricketersButton}>
                            <Text style={styles.findCricketersText}>Find Cricketers</Text>
                        </TouchableOpacity>
                    </View>
                )}
                showsVerticalScrollIndicator={false}
            />
        </View>
    )
}

export default Network

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: THEME.light.gray[100]
    },
    card: {
        height: vs(180), // Slightly increased for live matches
        width: '95%',
        backgroundColor: THEME.light.white,
        marginBottom: s(8),
        alignSelf: "center",
        borderRadius: s(10),
        borderWidth: s(1),
        borderColor: THEME.light.gray[200],
        overflow: "hidden"
    },
    flatlistStyle: {
        flex: 1,
        paddingTop: vs(10),
        backgroundColor: THEME.light.bg,
        paddingBottom: vs(10),
    },
    header: {
        width: "100%",
        backgroundColor: THEME.light.gray[100],
        paddingVertical: s(3),
        paddingStart: s(15)
    },
    userName: {
        width: '70%',
        fontSize: s(11),
        color: THEME.light.gray[600],
        fontWeight: '500'
    },
    content: {
        paddingHorizontal: s(8),
        flex: 1,
        justifyContent: "space-between",
        paddingVertical: s(6)
    },
    topRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: 'center'
    },
    matchType: {
        fontSize: s(10),
        color: THEME.light.gray[400],
        width: "80%"
    },
    statusBadge: {
        backgroundColor: "#000",
        color: THEME.light.white,
        fontSize: s(8),
        paddingVertical: s(1),
        borderRadius: s(12),
        paddingHorizontal: s(8)
    },
    liveBadge: {
        backgroundColor: "red",
    },
    matchInfo: {
        marginTop: s(2)
    },
    matchDetails: {
        fontSize: s(9),
        color: THEME.light.gray[400],
        width: "90%"
    },
    divider: {
        backgroundColor: THEME.light.border,
        height: s(0.8),
        marginVertical: s(4)
    },
    teamRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginVertical: s(1)
    },
    teamName: {
        fontSize: s(12),
        fontWeight: '500',
        width: "65%"
    },
    score: {
        fontSize: s(11),
        fontWeight: '500'
    },
    losingTeam: {
        color: THEME.light.gray[400]
    },
    resultText: {
        fontSize: s(11),
        fontWeight: '400',
        width: "90%",
        marginVertical: s(2)
    },
    liveStatus: {
        color: 'red',
        fontWeight: '600'
    },
    liveInfo: {
        marginBottom: s(2)
    },
    liveStats: {
        fontSize: s(9),
        color: THEME.light.gray[500],
        fontWeight: '500'
    },
    actions: {
        flexDirection: "row",
        justifyContent: "flex-end",
        marginTop: s(2)
    },
    actionButton: {
        backgroundColor: THEME.light.bg,
        paddingVertical: s(2),
        paddingHorizontal: s(8),
        marginLeft: s(6),
        borderRadius: s(4)
    },
    actionText: {
        fontSize: s(9),
        color: THEME.light.cyan,
        fontWeight: '500'
    },
    emptyCard: {
        width: '100%',
        paddingHorizontal: s(20),
        backgroundColor: THEME.light.bg,
        alignSelf: "center",
        justifyContent: "center",
        alignItems: "center"
    },
    emptyCardContent: {
        width: s(230)
    },
    emptyUserInfo: {
        flexDirection: "row", 
        alignItems: "center", 
        width: 310, 
        height: s(100)
    },
    emptyAvatar: {
        width: s(50), 
        height: s(50), 
        backgroundColor: THEME.light.border, 
        borderRadius: s(100), 
        marginRight: s(15)
    },
    emptyUserDetails: {
        width: 200
    },
    emptyUserName: {
        fontSize: s(12), 
        fontWeight: '700', 
        color: THEME.light.gray[400]
    },
    emptyUserLocation: {
        fontSize: s(10), 
        fontWeight: '400', 
        color: THEME.light.gray[400], 
        fontStyle: "italic"
    },
    emptyUserDescription: {
        fontSize: s(10), 
        fontWeight: '400', 
        color: THEME.light.gray[400]
    },
    emptyActions: {
        flexDirection: "row", 
        gap: s(20)
    },
    followButton: {
        flexDirection: "row", 
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "center",
        flex: 1,
        backgroundColor: THEME.light.border,
        gap: s(10),
        paddingVertical: s(3),
        borderColor: THEME.light.border,
        borderWidth: s(1),
    },
    followButtonText: {
        color: THEME.light.cyan, 
        fontWeight: '700', 
        fontSize: s(9)
    },
    insightsButton: {
        flex: 1,
        flexDirection: "row", 
        alignItems: "center",
        backgroundColor: THEME.light.white,
        paddingVertical: s(3),
        justifyContent: "center",
        alignSelf: "center",
        gap: s(10),
        borderColor: THEME.light.border,
        borderWidth: s(1),
    },
    insightsButtonText: {
        color: THEME.light.border, 
        fontWeight: '700', 
        fontSize: s(9)
    },
    emptyMessage: {
        fontSize: s(14),
        fontWeight: '300',
        marginTop: s(30),
        textAlign: "center"
    },
    findCricketersButton: {
        backgroundColor: THEME.light.cyan,
        paddingHorizontal: s(20),
        paddingVertical: s(5),
        borderRadius: s(4),
        marginTop: s(20)
    },
    findCricketersText: {
        fontSize: s(16), 
        color: THEME.light.white
    }
})