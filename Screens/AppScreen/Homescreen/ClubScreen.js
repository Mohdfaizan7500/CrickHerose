import { 
    StyleSheet, 
    Text, 
    TouchableOpacity, 
    View, 
    Image, 
    ScrollView, 
    Animated, 
    ActivityIndicator,
    RefreshControl 
} from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import THEME from '../../../Constants/color'
import { TextInput } from 'react-native-gesture-handler'
import { CommantIcon, FillTumbIcon, Filtericon, LikeIcon, ShareIcon } from '../../../Assets/Icons/SVGIcons'
import { s } from 'react-native-size-matters'

// Fallback icon components in case imports fail
const FallbackIcon = ({ size = 16 }) => (
  <View style={{ width: size, height: size, backgroundColor: THEME.light.muted, borderRadius: 2 }} />
);

const ThumbIcon = ({ width = 16, height = 16, stroke = THEME.light.muted }) => (
  <View style={{ width, height, borderWidth: 1, borderColor: stroke, borderRadius: 2 }} />
);

const FillThumbIcon = ({ width = 16, height = 16, fill = THEME.light.cyan }) => (
  <View style={{ width, height, backgroundColor: fill, borderRadius: 2 }} />
);

const ClubScreen = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      username: "Shai Raj",
      time: "1 hour ago",
      text: "my favourite player md.lmtiyaz.",
      views: "245 views",
      hasImage: false,
      userAvatar: "https://picsum.photos/100/100?random=1",
      isLiked: false,
      likes: 15
    },
    {
      id: 2,
      username: "Pomit Sinha",
      time: "1 hour ago",
      text: "",
      hasImage: true,
      imageUrl: "https://picsum.photos/300/200?random=2",
      views: "189 views",
      userAvatar: "https://picsum.photos/100/100?random=3",
      isLiked: true,
      likes: 8
    },
    {
      id: 3,
      username: "Football Fan",
      time: "2 hours ago",
      text: "What a fantastic match yesterday! The team played exceptionally well and showed great teamwork throughout the game.",
      views: "512 views",
      hasImage: false,
      userAvatar: "https://picsum.photos/100/100?random=4",
      isLiked: false,
      likes: 42
    }
  ]);

  const [filteredPosts, setFilteredPosts] = useState(posts);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMyPostsOnly, setShowMyPostsOnly] = useState(false);
  const [currentUser] = useState("Shai Raj");
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasMorePosts, setHasMorePosts] = useState(true);
  const [page, setPage] = useState(1);

  // Animation refs for each post
  const likeAnimations = useRef({});

  // Simulate loading more posts
  const loadMorePosts = async () => {
    if (isLoadingMore || !hasMorePosts || searchQuery !== '' || showMyPostsOnly) return;

    setIsLoadingMore(true);

    // Simulate API call delay
    setTimeout(() => {
      const newPosts = [
        {
          id: posts.length + 1,
          username: "Sports Lover",
          time: "3 hours ago",
          text: "Just joined this amazing club! Can't wait to share my experiences with everyone here.",
          views: "89 views",
          hasImage: false,
          userAvatar: "https://picsum.photos/100/100?random=5",
          isLiked: false,
          likes: 7
        },
        {
          id: posts.length + 2,
          username: "Team Player",
          time: "4 hours ago",
          text: "Great practice session today! Everyone showed amazing improvement.",
          views: "156 views",
          hasImage: true,
          imageUrl: "https://picsum.photos/300/200?random=6",
          userAvatar: "https://picsum.photos/100/100?random=7",
          isLiked: true,
          likes: 23
        },
        {
          id: posts.length + 3,
          username: "Game Analyst",
          time: "5 hours ago",
          text: "Breaking down the latest match strategies and what we can learn from them.",
          views: "321 views",
          hasImage: false,
          userAvatar: "https://picsum.photos/100/100?random=8",
          isLiked: false,
          likes: 18
        }
      ];

      setPosts(prevPosts => [...prevPosts, ...newPosts]);
      setPage(prevPage => prevPage + 1);
      setIsLoadingMore(false);

      // Simulate no more posts after 3 pages
      if (page >= 2) {
        setHasMorePosts(false);
      }
    }, 1500);
  };

  // Handle pull to refresh
  const handleRefresh = async () => {
    if (isRefreshing) return;

    setIsRefreshing(true);
    
    // Simulate API call delay
    setTimeout(() => {
      // Reset to initial posts
      const refreshedPosts = [
        {
          id: 1,
          username: "Shai Raj",
          time: "Just now",
          text: "my favourite player md.lmtiyaz. Refreshed!",
          views: "1 view",
          hasImage: false,
          userAvatar: "https://picsum.photos/100/100?random=1",
          isLiked: false,
          likes: 0
        },
        {
          id: 2,
          username: "Pomit Sinha",
          time: "Just now",
          text: "",
          hasImage: true,
          imageUrl: "https://picsum.photos/300/200?random=2",
          views: "1 view",
          userAvatar: "https://picsum.photos/100/100?random=3",
          isLiked: false,
          likes: 0
        }
      ];

      setPosts(refreshedPosts);
      setPage(1);
      setHasMorePosts(true);
      setIsRefreshing(false);
    }, 1000);
  };

  // Handle like functionality with animation
  const handleLike = (postId) => {
    // Initialize animation if not exists
    if (!likeAnimations.current[postId]) {
      likeAnimations.current[postId] = new Animated.Value(1);
    }

    // Scale animation
    Animated.sequence([
      Animated.timing(likeAnimations.current[postId], {
        toValue: 1.3,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(likeAnimations.current[postId], {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();

    setPosts(prevPosts => 
      prevPosts.map(post => 
        post.id === postId 
          ? { 
              ...post, 
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1
            } 
          : post
      )
    );
  };

  // Handle filter toggle
  const handleFilterToggle = () => {
    setShowMyPostsOnly(prev => !prev);
  };

  // Handle search with debounce
  const handleSearch = (query) => {
    setSearchQuery(query);
    setIsSearching(true);
  };

  // Filter posts based on search query and filter toggle
  useEffect(() => {
    let result = posts;

    // Filter by current user's posts if filter is enabled
    if (showMyPostsOnly) {
      result = result.filter(post => post.username === currentUser);
    }

    // Filter by search query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(post => 
        post.text.toLowerCase().includes(query) || 
        post.username.toLowerCase().includes(query)
      );
    }

    // Simulate API delay for skeleton loader
    const timer = setTimeout(() => {
      setFilteredPosts(result);
      setIsSearching(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [posts, searchQuery, showMyPostsOnly, currentUser]);

  // Check if we're near the end of the list to load more
  const handleScroll = (event) => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
    const paddingToBottom = 20;
    
    if (layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom) {
      loadMorePosts();
    }
  };

  // Skeleton Loader Component
  const SkeletonLoader = () => (
    <View style={styles.skeletonContainer}>
      {[1, 2, 3].map((item) => (
        <View key={item} style={styles.skeletonCard}>
          <View style={styles.skeletonHeader}>
            <View style={styles.skeletonAvatar} />
            <View style={styles.skeletonUserInfo}>
              <View style={styles.skeletonText} />
              <View style={[styles.skeletonText, { width: '40%' }]} />
            </View>
          </View>
          <View style={styles.skeletonContent}>
            <View style={[styles.skeletonText, { marginBottom: s(5) }]} />
            <View style={[styles.skeletonText, { width: '80%' }]} />
          </View>
          <View style={styles.skeletonActions}>
            <View style={styles.skeletonButton} />
            <View style={styles.skeletonButton} />
            <View style={styles.skeletonButton} />
          </View>
        </View>
      ))}
    </View>
  );

  // Loading More Indicator Component
  const LoadingMoreIndicator = () => (
    <View style={styles.loadingMoreContainer}>
      <ActivityIndicator size="small" color={THEME.light.cyan} />
      <Text style={styles.loadingMoreText}>Loading more posts...</Text>
    </View>
  );

  // No More Posts Component
  const NoMorePosts = () => (
    <View style={styles.noMorePostsContainer}>
      <Text style={styles.noMorePostsText}>No more posts to load</Text>
    </View>
  );

  const PostCard = ({ post }) => {
    // Initialize animation if not exists
    if (!likeAnimations.current[post.id]) {
      likeAnimations.current[post.id] = new Animated.Value(1);
    }

    // Safe icon rendering
    const renderLikeIcon = () => {
      try {
        return post.isLiked ? (
          <FillTumbIcon
            width={s(16)} 
            height={s(16)} 
            fill={THEME.light.cyan}
          />
        ) : (
          < LikeIcon
            width={s(16)} 
            height={s(16)} 
            stroke={THEME.light.muted}
          />
        );
      } catch (error) {
        return <FallbackIcon size={s(16)} />;
      }
    };

    const renderCommentIcon = () => {
      try {
        return <CommantIcon width={s(16)} height={s(16)} stroke={THEME.light.muted} />;
      } catch (error) {
        return <FallbackIcon size={s(16)} />;
      }
    };

    const renderShareIcon = () => {
      try {
        return <ShareIcon width={s(16)} height={s(16)} stroke={THEME.light.muted} />;
      } catch (error) {
        return <FallbackIcon size={s(16)} />;
      }
    };

    return (
      <View style={styles.card}>
        {/* User Info with Time on right */}
        <View style={styles.userInfoContainer}>
          <View style={styles.userInfo}>
            <Image 
              source={{ uri: post.userAvatar }} 
              style={styles.avatar}
              onError={(error) => console.log('Avatar loading error:', error.nativeEvent.error)}
            />
            <View style={styles.userDetails}>
              <Text style={styles.username}>{post.username}</Text>
              {post.username === currentUser && (
                <Text style={styles.youIndicator}>(You)</Text>
              )}
            </View>
          </View>
          <Text style={styles.time}>{post.time}</Text>
        </View>

        {/* Post Content */}
        {post.text ? <Text style={styles.postText}>{post.text}</Text> : null}

        {/* Post Image */}
        {post.hasImage && (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: post.imageUrl }}
              style={styles.postImage}
              resizeMode="cover"
              onError={(error) => console.log('Image loading error:', error.nativeEvent.error)}
            />
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => handleLike(post.id)}
          >
            <Animated.View style={{ 
              transform: [{ scale: likeAnimations.current[post.id] }] 
            }}>
              {renderLikeIcon()}
            </Animated.View>
            <Text style={[
              styles.likeCount,
              { color: post.isLiked ? THEME.light.cyan : THEME.light.muted }
            ]}>
              {post.likes}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>
            {renderCommentIcon()}
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>
            {renderShareIcon()}
          </TouchableOpacity>
        </View>

        {/* Post Stats */}
        <View style={styles.postStats}>
          <Text style={styles.views}>{post.views}</Text>
        </View>
      </View>
    );
  };

  // Safe filter icon rendering
  const renderFilterIcon = () => {
    try {
      return (
        <Filtericon 
          width={s(30)} 
          height={s(30)} 
          fill={showMyPostsOnly ? THEME.light.cyan :  THEME.light.muted}
          stroke={showMyPostsOnly ? THEME.light.cyan : THEME.light.muted}
        />
      );
    } catch (error) {
      return <FallbackIcon size={s(30)} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Search Bar */}
      <View style={styles.SearchConatiner}>
        <TextInput
          placeholder="Search posts or users..."
          placeholderTextColor={THEME.light.muted}
          style={styles.inputBox}
          value={searchQuery}
          onChangeText={handleSearch}
        />
        <TouchableOpacity 
          style={[
            styles.FilterButton,
            showMyPostsOnly && styles.FilterButtonActive
          ]}
          onPress={handleFilterToggle}
        >
          {renderFilterIcon()}
        </TouchableOpacity>
      </View>

      {/* Filter Status */}
      {showMyPostsOnly && (
        <View style={styles.filterStatus}>
          <Text style={styles.filterStatusText}>
            Showing only your posts
          </Text>
          <TouchableOpacity onPress={() => setShowMyPostsOnly(false)}>
            <Text style={styles.clearFilterText}>Clear</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Search Results Info */}
      {searchQuery !== '' && !isSearching && (
        <View style={styles.searchStatus}>
          <Text style={styles.searchStatusText}>
            Search results for "{searchQuery}" • {filteredPosts.length} posts found
          </Text>
        </View>
      )}

      {/* Posts List or Skeleton Loader */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          filteredPosts.length === 0 && !isSearching && styles.emptyScrollContent
        ]}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            colors={[THEME.light.cyan]}
            tintColor={THEME.light.cyan}
          />
        }
      >
        {isSearching ? (
          <SkeletonLoader />
        ) : filteredPosts.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              {showMyPostsOnly ? "You haven't posted anything yet" : "No posts found"}
            </Text>
            {searchQuery !== '' && (
              <Text style={styles.emptyStateSubText}>
                Try adjusting your search terms
              </Text>
            )}
          </View>
        ) : (
          <>
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
            
            {/* Load More Section */}
            {!showMyPostsOnly && searchQuery === '' && (
              <View style={styles.loadMoreSection}>
                {isLoadingMore && <LoadingMoreIndicator />}
                {!hasMorePosts && filteredPosts.length > 5 && <NoMorePosts />}
                {!isLoadingMore && hasMorePosts && filteredPosts.length > 0 && (
                  <TouchableOpacity 
                    style={styles.loadMoreButton}
                    onPress={loadMorePosts}
                  >
                    <Text style={styles.loadMoreButtonText}>Load More Posts</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </>
        )}
      </ScrollView>

      {/* Global Loading Indicator */}
      {(isRefreshing || isLoadingMore) && (
        <View style={styles.globalLoading}>
          <ActivityIndicator size="large" color={THEME.light.cyan} />
        </View>
      )}
    </SafeAreaView>
  )
}

export default ClubScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.light.bg,
  },
  SearchConatiner: {
    width: "100%",
    paddingHorizontal: s(10),
    paddingVertical: s(10),
    flexDirection: "row",
    backgroundColor: THEME.light.bg,
    alignItems: 'center',
  },
  inputBox: {
    flex: 1,
    paddingStart: s(25),
    fontSize: s(12),
    color: THEME.light.text,
    backgroundColor: THEME.light.white,
    borderWidth: s(1),
    borderColor: THEME.light.border,
    borderRadius: s(12),
    paddingVertical: s(8),
  },
  FilterButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: s(10),
    paddingVertical: s(8),
    borderRadius: s(8),
    marginLeft: s(5),
  },
  FilterButtonActive: {
    backgroundColor: THEME.light.cyan + '20',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: s(10),
    paddingBottom: s(20),
  },
  emptyScrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: THEME.light.white,
    borderRadius: s(12),
    padding: s(15),
    marginBottom: s(12),
    borderWidth: s(1),
    borderColor: THEME.light.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  userInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: s(10),
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: s(32),
    height: s(32),
    borderRadius: s(16),
    backgroundColor: THEME.light.muted,
    marginRight: s(10),
  },
  userDetails: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  username: {
    fontSize: s(14),
    fontWeight: 'bold',
    color: THEME.light.text,
  },
  youIndicator: {
    fontSize: s(11),
    color: THEME.light.cyan,
    marginLeft: s(5),
    fontStyle: 'italic',
  },
  time: {
    fontSize: s(11),
    color: THEME.light.muted,
    marginLeft: s(10),
  },
  postText: {
    fontSize: s(13),
    color: THEME.light.text,
    lineHeight: s(18),
    marginBottom: s(10),
  },
  imageContainer: {
    marginBottom: s(10),
    borderRadius: s(8),
    overflow: 'hidden',
  },
  postImage: {
    width: '100%',
    height: s(200),
    borderRadius: s(8),
  },
  actionButtons: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: s(8),
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: s(8),
    paddingHorizontal: s(15),
  },
  likeCount: {
    fontSize: s(12),
    marginLeft: s(5),
    fontWeight: '500',
  },
  postStats: {
    borderTopWidth: s(1),
    borderTopColor: THEME.light.border,
    paddingTop: s(8),
  },
  views: {
    fontSize: s(11),
    color: THEME.light.muted,
  },
  filterStatus: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: THEME.light.cyan + '15',
    paddingHorizontal: s(15),
    paddingVertical: s(8),
    marginHorizontal: s(10),
    borderRadius: s(8),
    marginBottom: s(5),
  },
  filterStatusText: {
    fontSize: s(12),
    color: THEME.light.cyan,
    fontWeight: '500',
  },
  clearFilterText: {
    fontSize: s(12),
    color: THEME.light.cyan,
    fontWeight: 'bold',
  },
  searchStatus: {
    backgroundColor: THEME.light.muted + '15',
    paddingHorizontal: s(15),
    paddingVertical: s(8),
    marginHorizontal: s(10),
    borderRadius: s(8),
    marginBottom: s(5),
  },
  searchStatusText: {
    fontSize: s(12),
    color: THEME.light.muted,
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: s(50),
    paddingHorizontal: s(20),
  },
  emptyStateText: {
    fontSize: s(16),
    color: THEME.light.muted,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: s(5),
  },
  emptyStateSubText: {
    fontSize: s(14),
    color: THEME.light.muted,
    textAlign: 'center',
  },
  // Skeleton Loader Styles
  skeletonContainer: {
    flex: 1,
  },
  skeletonCard: {
    backgroundColor: THEME.light.white,
    borderRadius: s(12),
    padding: s(15),
    marginBottom: s(12),
    borderWidth: s(1),
    borderColor: THEME.light.border,
  },
  skeletonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: s(15),
  },
  skeletonAvatar: {
    width: s(32),
    height: s(32),
    borderRadius: s(16),
    backgroundColor: THEME.light.muted + '40',
    marginRight: s(10),
  },
  skeletonUserInfo: {
    flex: 1,
  },
  skeletonContent: {
    marginBottom: s(15),
  },
  skeletonText: {
    height: s(12),
    backgroundColor: THEME.light.muted + '40',
    borderRadius: s(4),
    marginBottom: s(3),
    width: '70%',
  },
  skeletonActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  skeletonButton: {
    width: s(40),
    height: s(20),
    backgroundColor: THEME.light.muted + '40',
    borderRadius: s(4),
    marginRight: s(20),
  },
  // Load More Styles
  loadMoreSection: {
    alignItems: 'center',
    marginVertical: s(20),
  },
  loadingMoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: s(15),
  },
  loadingMoreText: {
    marginLeft: s(10),
    fontSize: s(14),
    color: THEME.light.cyan,
    fontWeight: '500',
  },
  noMorePostsContainer: {
    padding: s(15),
    alignItems: 'center',
  },
  noMorePostsText: {
    fontSize: s(14),
    color: THEME.light.muted,
    fontStyle: 'italic',
  },
  loadMoreButton: {
    backgroundColor: THEME.light.cyan,
    paddingHorizontal: s(20),
    paddingVertical: s(12),
    borderRadius: s(8),
    marginTop: s(10),
  },
  loadMoreButtonText: {
    color: THEME.light.white,
    fontSize: s(14),
    fontWeight: 'bold',
  },
  // Global Loading Indicator
  globalLoading: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
});