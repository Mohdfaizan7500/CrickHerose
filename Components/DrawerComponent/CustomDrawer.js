import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState, useRef } from 'react'
import { DrawerItemList } from '@react-navigation/drawer'
import { AboutUsIcon, BlogIcon, FaceBookIcon, HelpIcon, HomeIcon, IntagramIcon, LanguageIcon, MoreIcon, PaidServicesIcon, PolicyIcon, RightArrowIcon, ServicesIcon, TwriterIcon, WhatsIcon, YouTubeIcon } from '../../Assets/Icons/SVGIcons'
import { s } from 'react-native-size-matters'
import { useNavigation } from '@react-navigation/native'
import { THEME } from '../../Constants/color';
const CustomDrawer = (props) => {
    const navigation = useNavigation();
    const [showMore, setShowMore] = useState(false);
    const scrollRef = useRef(null);

    const handleToggleMore = () => {
        setShowMore(prev => !prev);

        // Scroll to bottom after layout updates
        setTimeout(() => {
            scrollRef.current?.scrollToEnd({ animated: true });
        }, 100);


    }


    const iconSize = s(22)

    return (
        <View style={{ flex: 1 }}>
            <ScrollView
                ref={scrollRef}
                contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}
                showsVerticalScrollIndicator={false}
            >

                {/* Top Section */}
                <View>
                    {/* Header */}
                    <View style={{
                        height: 130,
                        backgroundColor: '#1f1b18ff',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexDirection: "row",
                        paddingHorizontal: s(10)
                    }}>
                        <View style={{ flexDirection: "row", alignItems: 'center', }} >
                            <View style={{ height: 80, width: 80, borderRadius: 40, marginBottom: 10, backgroundColor: "red" }} >
                                <Image source={require('../../Assets/images/user.jpg')}
                                    style={{ width: "100%", height: "100%", borderRadius: 40 }}
                                />
                            </View>
                            <View style={{ gap: s(4), marginLeft: s(15) }}>
                                <Text style={{ color: '#fff', fontSize: s(16) }}>Faizan Khan </Text>
                                <Text style={{ color: '#fff', fontSize: s(12) }}>7078254220</Text>
                                <View style={{
                                    borderWidth: s(1), paddingVertical: s(2),
                                    borderColor: '#fff', width: s(70),
                                    alignItems: "center", justifyContent: "center", borderRadius: s(100)
                                }}>
                                    <Text style={{ color: '#fff', fontSize: s(8) }}>Free User</Text>
                                </View>
                            </View>
                        </View>
                        <View style={{ height: 130, paddingVertical: s(10), }}>
                            <TouchableOpacity
                                style={{
                                    padding: s(5),
                                    borderWidth: s(1),
                                    borderColor: '#fff',
                                    borderRadius: s(100),
                                    justifyContent: "center",
                                    alignItems: "center"
                                }}
                                onPress={() => props.navigation.closeDrawer()}
                            >
                                <RightArrowIcon width={20} height={20} stroke={'#fff'} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Drawer Items */}
                    <DrawerItemList {...props} />
                </View>

                {/* Bottom "More Options" Section */}
                <View>
                    <TouchableOpacity
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            padding: s(10),
                            backgroundColor: '#fff',
                            justifyContent: 'space-between'
                        }}
                        onPress={handleToggleMore}
                    >
                        <View style={{ flexDirection: 'row', alignItems: 'center', paddingLeft: s(5), gap: s(10) }}>
                            <MoreIcon width={25} height={25} fill={'#6d7075ff'}  />
                            <Text style={{ fontSize: s(12), color: '#6d7075ff' }}>More Options</Text>
                        </View>
                        <RightArrowIcon
                            width={20}
                            height={20}
                            stroke={'#6d7075ff'}
                            style={{ transform: [{ rotate: showMore ? '90deg' : '0deg' }] }}
                        />
                    </TouchableOpacity>

                    {showMore && (
                        <View style={{ paddingLeft: s(50), paddingVertical: s(5) }}>
                            <TouchableOpacity style={style.tabcontainer}>
                                <WhatsIcon width={iconSize} height={iconSize} stroke={THEME.light.muted} />
                                <Text style={style.label}>what's New</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={style.tabcontainer}>

                                <LanguageIcon width={iconSize} height={iconSize} fill={THEME.light.muted} />

                                <Text style={style.label}>Change Language</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={style.tabcontainer}>

                                <IntagramIcon width={iconSize} height={iconSize} fill={THEME.light.muted} />

                                <Text style={style.label}>Instagram</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={style.tabcontainer}>

                                <YouTubeIcon width={iconSize} height={iconSize} fill={THEME.light.muted} />

                                <Text style={style.label}>YouTube</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={style.tabcontainer}>

                                <FaceBookIcon width={iconSize} height={iconSize} fill={THEME.light.muted} />

                                <Text style={style.label}>FaceBook</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={style.tabcontainer}>

                                <TwriterIcon width={iconSize} height={iconSize} stroke={THEME.light.muted} />

                                <Text style={style.label}>X</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={style.tabcontainer}>

                                <AboutUsIcon width={iconSize} height={iconSize} stroke={THEME.light.muted}  />

                                <Text style={style.label}>About Us</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={style.tabcontainer}>

                                <BlogIcon width={iconSize} height={iconSize} fill={THEME.light.muted} />

                                <Text style={style.label}>Blog</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={style.tabcontainer}>

                                <HelpIcon width={iconSize} height={iconSize} fill={THEME.light.muted} />

                                <Text style={style.label}>Help/FAQs</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={style.tabcontainer}>

                                <PolicyIcon width={iconSize} height={iconSize} fill={THEME.light.muted} />

                                <Text style={style.label}>Privacy Policey</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={style.tabcontainer}>

                                <ServicesIcon width={iconSize} height={iconSize} fill={THEME.light.muted} />

                                <Text style={style.label}>terms od Service</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={style.tabcontainer}>

                                <PaidServicesIcon width={iconSize} height={iconSize} stroke={THEME.light.muted} />

                                <Text style={style.label}>paid Service Terms</Text>
                            </TouchableOpacity>

                        </View>
                    )}
                </View>

            </ScrollView>
        </View>
    )
}

export default CustomDrawer

const style = StyleSheet.create({
    tabcontainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: s(12),
        gap: s(5),
    },
    label: {
        marginLeft: s(10),
        color: THEME.light.muted,
    }
})
