import { FlatList, Image, Modal, Pressable, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import THEME from '../../../Constants/color'
import { s, vs } from 'react-native-size-matters'
import { CommantIcon, LikeIcon, ShareIcon } from '../../../Assets/Icons/SVGIcons'
import CommentScreen from '../Homescreen/CommentScreen';
import { useNavigation } from '@react-navigation/native'
import ShareModal from '../../../Components/HomeComponents/ShareModal';
const cricketPosts = [
  {
    id: 1,
    title: "Virat Kohli’s masterclass against Pakistan 🏏",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo7BCm8FMtXtfYW9CS_l0RVXZNekvP3VD0Yg&s",
  },
  {
    id: 2,
    title: "Rohit Sharma smashes another century 🔥",
    image: "https://www.aljazeera.com/wp-content/uploads/2025/01/GettyImages-2192315615-1737979117.jpg?resize=770%2C513&quality=80",
  },
  {
    id: 3,
    title: "Bumrah’s deadly yorkers seal the victory 💥",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_jyL89jXq_F816_9om5Sn1vjL4yA1Ixsl5g&s",
  },
  {
    id: 4,
    title: "MS Dhoni finishes it off in style! 🧠",
    image: "https://static.theprint.in/wp-content/uploads/2023/03/ANI-20230329154418.jpg?compress=true&quality=80&w=376&dpr=2.6",
  },
  {
    id: 5,
    title: "India wins another thrilling ODI series 🇮🇳",
    image: "https://cloudfront-us-east-2.images.arcpublishing.com/reuters/DJFTCU26YNOWZBHQYUKYP537N4.jpg",
  },
  {
    id: 6,
    title: "Hardik Pandya’s all-round performance 🌟",
    image: "https://www.aljazeera.com/wp-content/uploads/2023/12/2023-11-19T163342Z_566944987_UP1EJBJ1A04UI_RTRMADP_3_CRICKET-WORLDCUP-IND-AUS-1-1701850850.jpg?resize=770%2C513&quality=80",
  },
  {
    id: 7,
    title: "Jadeja shines with bat and ball 💚",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc7v1W3GWl13It9g2I0Vx-CZ1K1XLzFmPaZg&s",
  },
  {
    id: 8,
    title: "Shubman Gill continues his dream run ✨",
    image: "https://bsmedia.business-standard.com/_media/bs/img/article/2025-10/08/full/1759908498-3325.jpg?im=FeatureCrop,size=(826,465)",
  },
  {
    id: 9,
    title: "India lifts the Asia Cup trophy once again 🏆",
    image: "https://i.ytimg.com/vi/sHegfGAa04M/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCjF-DjyZSLgpV6Ac-cWQp33FJRpg",
  },
  {
    id: 10,
    title: "IPL final drama – last ball thriller! 🎉",
    image: "https://static.ffx.io/images/$zoom_0.1552%2C$multiply_0.5855%2C$ratio_1.777778%2C$width_1059%2C$x_0%2C$y_0/t_crop_custom/q_86%2Cf_auto/da53dc0ffc55eacc0e5c5050ce99455e0e982735",
  },
];

const ForYouScreen = () => {
  const [ShareModalView, setShareModalView] = useState(false);
  const navigation = useNavigation();
  const handleCloseModal = () => {
        setShareModalView(false);
    };
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={THEME.light.primary} barStyle={'light-content'} />
      <FlatList
        data={cricketPosts}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.PostCard}>
            <View style={styles.TitleContainer}>
              <Text style={styles.title}>{item.title}</Text>
            </View>
            <View style={styles.ImageContainer}>
              <Image
                source={{ uri: item.image }}
                style={styles.postImage}
                resizeMode='cover'
              />
            </View>

            <View style={[styles.postcontrol, { paddingHorizontal: s(10), paddingVertical: s(5) }]}>
              <Text style={styles.reactText}>09-11-2025 06:00 PM </Text>
              <Text style={styles.reactText}>39 comments</Text>

            </View>
            <View style={[styles.postcontrol, { paddingBottom: s(4), justifyContent: "flex-start", gap: s(7), paddingHorizontal: s(5) }]}>
              <View style={styles.reactImageContainer}>
                <View style={styles.ReactImage}>
                  <Image
                    source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPTB_IUCZkFqWZeFW13i1BaE-b4LwJlA8mXw&s' }}
                    style={{ width: "100%", height: "100%" }}
                    resizeMode='cover'

                  />
                </View>
                <View style={[styles.ReactImage, { position: "absolute", left: s(8), backgroundColor: "blue" }]}>
                  <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1762526212509-e8fff5e86c33?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxM3x8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=500' }}
                    style={{ width: "100%", height: "100%" }}
                    resizeMode='cover'

                  />
                </View>
                <View style={styles.ReactImage}>
                  <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1615109398623-88346a601842?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFufGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500' }}
                    style={{ width: "100%", height: "100%" }}
                    resizeMode='cover'
                  />
                </View>
              </View>
              <Text style={styles.reactText}>395 reacts</Text>
            </View>
            <View style={[styles.postcontrol, { borderTopWidth: s(1), borderBottomWidth: s(1), borderColor: THEME.light.border }]}>
              <TouchableOpacity style={styles.reactCompnent} >
                <LikeIcon width={s(16)} height={s(16)} fill={THEME.light.gray[500]} />
                <Text style={styles.reactText}>React</Text>

              </TouchableOpacity>
              <TouchableOpacity style={styles.reactCompnent} onPress={() => navigation.navigate('CommentScreen')}>
                <CommantIcon width={s(16)} height={s(16)} stroke={THEME.light.gray[500]} />
                <Text style={styles.reactText}>Comment</Text>

              </TouchableOpacity>
              <TouchableOpacity style={styles.reactCompnent} onPress={() => setShareModalView(true)}>
                <ShareIcon width={s(16)} height={s(16)} stroke={THEME.light.gray[500]} />
                <Text style={styles.reactText}>Share</Text>

              </TouchableOpacity>

            </View>
            <View style={styles.CommantContaine}>
              <View style={styles.AvtarContainer}>
                <Image
                  source={{ uri: 'https://images.unsplash.com/photo-1615109398623-88346a601842?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFufGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500' }}
                  style={{ width: "100%", height: "100%" }}
                  resizeMode='cover'
                />

              </View>
              <Pressable style={styles.CommentBox} onPress={() => navigation.navigate('CommentScreen')}>
                <Text style={styles.commentUser}>Faizan Khan </Text>
                <Text style={{ fontSize: s(10), color: THEME.light.gray[500] }}>you rae playing well .</Text>

              </Pressable>

            </View>
          </View>
        )}
      />
      {

        ShareModalView && <ShareModal onPress={handleCloseModal} />
      }

    </SafeAreaView>
  )
}

export default ForYouScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5f5f5'
  },
  PostCard: {
    width: "100%",
    height: s(400),
    backgroundColor: THEME.light.gray[200],
    marginVertical: s(5),
    // borderRadius: s(10),
    overflow: 'hidden',
  },
  postcontrol: {
    width: "100%",
    backgroundColor: THEME.light.white,
    // height: s(40),
    // paddingVertical: s(5),
    flexDirection: "row",
    // paddingHorizontal: s(25),
    justifyContent: "space-between",
    alignItems: 'center',
  },
  ImageContainer: {
    flex: 1,
  },
  postImage: {
    width: '100%',
    height: '100%',
  },
  TitleContainer: {
    backgroundColor: THEME.light.white,
    paddingHorizontal: s(20),
    paddingVertical: s(6),
  },
  title: {
    fontSize: s(15),
    fontWeight: '600',
    color: THEME.light.text,
  },
  reactText: {
    fontSize: s(10),
    color: THEME.light.muted
  },
  ReactImage: {
    overflow: "hidden",
    width: s(15),
    height: s(15),
    backgroundColor: "red",
    // position:"absolute",
    borderRadius: s(10)
  },
  reactImageContainer: {
    flexDirection: "row"
  },
  CommantContaine: {
    width: "100%",
    height: s(50),
    backgroundColor: THEME.light.white,
    flexDirection: "row",
    paddingHorizontal: s(10),
    paddingVertical: vs(5),
    gap: s(6)

  },
  AvtarContainer: {
    width: s(25),
    height: s(25),
    backgroundColor: THEME.light.gray[300],
    borderRadius: s(100),
    overflow: "hidden"
  },
  CommentBox: {
    flex: 1,
    // padding:s(10),
    backgroundColor: THEME.light.gray[200],
    borderRadius: s(8),
    paddingHorizontal: s(10)
  },
  commentUser: {
    fontSize: s(12),
    color: THEME.light.muted
  },
  reactCompnent: {
    // backgroundColor: "red",
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: s(10)
  }

})
