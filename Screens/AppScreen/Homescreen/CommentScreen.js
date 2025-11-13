import {
    Pressable,
    StyleSheet,
    Text,
    View,
    BackHandler,
    Alert,
    TextInput,
    TouchableOpacity,
    FlatList,
    Image,
    ActivityIndicator,
    Modal,
    Animated
} from 'react-native'
import React, { useEffect, useCallback, useState, useRef } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import THEME from '../../../Constants/color'
import { s, vs } from 'react-native-size-matters'
import { BackArrowIcon, FillTumbIcon, LikeIcon, SendIcon, VerticalDotIcon } from '../../../Assets/Icons/SVGIcons'
import { useNavigation } from '@react-navigation/native'
import Report from '../../../Components/HomeComponents/Report';

// Static data for comments - 30 total comments
const staticComments = [
    {
        id: '1',
        userName: 'John Doe',
        comment: 'This is an amazing post! Thanks for sharing.',
        time: '2h',
        likes: 5,
        userImage: 'https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Ym95fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '2',
        userName: 'Jane Smith',
        comment: 'I completely agree with your points here. Well articulated!',
        time: '1d',
        likes: 3,
        userImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29tYW58ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '3',
        userName: 'Mike Johnson',
        comment: 'Could you elaborate more on the second point? I found it interesting.',
        time: '3d',
        likes: 8,
        userImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFufGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '4',
        userName: 'Sarah Wilson',
        comment: 'Great insights! Looking forward to more content from you.',
        time: '1w',
        likes: 12,
        userImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29tYW4lMjBwb3J0cmFpdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '5',
        userName: 'Alex Thompson',
        comment: 'This changed my perspective completely. Thank you!',
        time: '2h',
        likes: 7,
        userImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '6',
        userName: 'Emily Davis',
        comment: 'Has anyone tried implementing this in their projects?',
        time: '4h',
        likes: 4,
        userImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d29tYW4lMjBwb3J0cmFpdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '7',
        userName: 'Chris Brown',
        comment: 'The examples provided were very helpful for understanding.',
        time: '6h',
        likes: 9,
        userImage: 'https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1hbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '8',
        userName: 'Jessica Miller',
        comment: 'I shared this with my team and they loved it too!',
        time: '8h',
        likes: 15,
        userImage: 'https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHdvbWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '9',
        userName: 'David Wilson',
        comment: 'Could you recommend any resources for further learning?',
        time: '1d',
        likes: 6,
        userImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fG1hbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '10',
        userName: 'Amanda Taylor',
        comment: 'This solution worked perfectly for my use case. Thanks!',
        time: '1d',
        likes: 11,
        userImage: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHdvbWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '11',
        userName: 'Robert Garcia',
        comment: 'I have a different approach to this problem. Would love to discuss.',
        time: '2d',
        likes: 3,
        userImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1hbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '12',
        userName: 'Lisa Anderson',
        comment: 'The step-by-step breakdown made it so easy to follow along.',
        time: '2d',
        likes: 8,
        userImage: 'https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHdvbWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '13',
        userName: 'Kevin Martinez',
        comment: 'This deserves more attention. Sharing it everywhere!',
        time: '3d',
        likes: 20,
        userImage: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fG1hbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '14',
        userName: 'Michelle Lee',
        comment: 'I encountered a similar issue last week. This would have saved me hours!',
        time: '3d',
        likes: 7,
        userImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHdvbWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '15',
        userName: 'Daniel White',
        comment: 'The performance improvements are noticeable. Great work!',
        time: '4d',
        likes: 14,
        userImage: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1hbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '16',
        userName: 'Rachel Green',
        comment: 'Can this be adapted for mobile applications as well?',
        time: '4d',
        likes: 5,
        userImage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fHdvbWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '17',
        userName: 'Thomas Clark',
        comment: 'I appreciate the clean code examples. Very readable!',
        time: '5d',
        likes: 9,
        userImage: 'https://images.unsplash.com/photo-1463453091185-61582044d556?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fG1hbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '18',
        userName: 'Olivia Harris',
        comment: 'The before and after comparison was eye-opening.',
        time: '5d',
        likes: 6,
        userImage: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fHdvbWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '19',
        userName: 'James King',
        comment: 'This is exactly what I was looking for. Perfect timing!',
        time: '6d',
        likes: 10,
        userImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fG1hbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '20',
        userName: 'Sophia Lewis',
        comment: 'The documentation links were very helpful. Thanks for including them.',
        time: '6d',
        likes: 4,
        userImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fHdvbWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '21',
        userName: 'Michael Walker',
        comment: 'I implemented this in my project and saw immediate results.',
        time: '1w',
        likes: 13,
        userImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fG1hbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '22',
        userName: 'Emma Hall',
        comment: 'The visual examples made complex concepts much easier to understand.',
        time: '1w',
        likes: 8,
        userImage: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fG1hbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '23',
        userName: 'William Young',
        comment: 'This approach scales well with larger datasets too.',
        time: '2w',
        likes: 11,
        userImage: 'https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fG1hbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '24',
        userName: 'Grace Allen',
        comment: 'Looking forward to the next part of this series!',
        time: '2w',
        likes: 7,
        userImage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fHdvbWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '25',
        userName: 'Lucas Martin',
        comment: 'This is exactly what I needed for my project. Thank you!',
        time: '3w',
        likes: 9,
        userImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFufGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '26',
        userName: 'Sophie Turner',
        comment: 'The code examples are very clean and easy to understand.',
        time: '3w',
        likes: 6,
        userImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29tYW58ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '27',
        userName: 'Ryan Cooper',
        comment: 'I shared this with my team and everyone found it useful.',
        time: '1m',
        likes: 15,
        userImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '28',
        userName: 'Mia Roberts',
        comment: 'The performance improvements are remarkable!',
        time: '1m',
        likes: 12,
        userImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d29tYW4lMjBwb3J0cmFpdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '29',
        userName: 'Ethan Parker',
        comment: 'This solution saved me hours of work. Much appreciated!',
        time: '1m',
        likes: 8,
        userImage: 'https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1hbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    },
    {
        id: '30',
        userName: 'Isabella Scott',
        comment: 'Great tutorial! Looking forward to more content like this.',
        time: '2m',
        likes: 10,
        userImage: 'https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHdvbWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
        userReacted: false
    }
];

// Suggested comments for horizontal FlatList - with unique IDs
const suggestedComments = [
    { id: 'suggest-1', text: "Great post! 👍" },
    { id: 'suggest-2', text: "Thanks for sharing!" },
    { id: 'suggest-3', text: "Very helpful information" },
    { id: 'suggest-4', text: "I completely agree" },
    { id: 'suggest-5', text: "This is amazing!" },
    { id: 'suggest-6', text: "Well explained 👏" },
    { id: 'suggest-7', text: "Looking forward to more" },
    { id: 'suggest-8', text: "Helpful insights" },
    { id: 'suggest-9', text: "Nice work!" },
    { id: 'suggest-10', text: "Thanks for the tips" }
];

const COMMENTS_PER_PAGE = 10;

const CommentScreen = ({ onPress }) => {
    const navigation = useNavigation();
    const flatListRef = useRef(null);
    const [selectedComment, setSelectedComment] = useState(null);
    const [allComments, setAllComments] = useState(staticComments.map(comment => ({
        ...comment,
        userReacted: false
    })));
    const [displayedComments, setDisplayedComments] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [hasMoreComments, setHasMoreComments] = useState(true);
    const [newComment, setNewComment] = useState('');
    const [characterCount, setCharacterCount] = useState(0);
    const [imageLoading, setImageLoading] = useState({});
    const [clickPosition, setClickPosition] = useState({ x: 0, y: 0 });
    const [animationValues, setAnimationValues] = useState({});
    const [showReportModal, setShowReportModal] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const maxCharacters = 250;

    // Initialize displayed comments and scroll to bottom
    useEffect(() => {
        loadInitialComments();
        // Initialize animation values for each comment
        const initialAnimations = {};
        allComments.forEach(comment => {
            initialAnimations[comment.id] = new Animated.Value(0);
        });
        setAnimationValues(initialAnimations);
        
        // Scroll to bottom after a short delay to ensure content is rendered
        setTimeout(() => {
            scrollToBottom();
        }, 100);
    }, []);

    // Scroll to bottom when new comments are added
    useEffect(() => {
        if (displayedComments.length > 0) {
            scrollToBottom();
        }
    }, [displayedComments.length]);

    const scrollToBottom = () => {
        if (flatListRef.current && displayedComments.length > 0) {
            flatListRef.current.scrollToEnd({ animated: true });
        }
    };

    const loadInitialComments = () => {
        const totalComments = allComments.length;
        const startIndex = Math.max(0, totalComments - COMMENTS_PER_PAGE);
        const initialComments = allComments.slice(startIndex);
        setDisplayedComments(initialComments);
        setCurrentPage(1);
        setHasMoreComments(totalComments > COMMENTS_PER_PAGE);
    };

    // Load more comments when "View Previous comments" is pressed
    const loadMoreComments = () => {
        const totalComments = allComments.length;
        const nextPage = currentPage + 1;
        const startIndex = Math.max(0, totalComments - (nextPage * COMMENTS_PER_PAGE));
        const endIndex = totalComments - (currentPage * COMMENTS_PER_PAGE);

        if (startIndex <= 0) {
            // Load all remaining comments
            const moreComments = allComments.slice(0, endIndex);
            setDisplayedComments(prev => [...moreComments, ...prev]);
            setHasMoreComments(false);
        } else {
            // Load next batch of comments
            const moreComments = allComments.slice(startIndex, endIndex);
            setDisplayedComments(prev => [...moreComments, ...prev]);
            setCurrentPage(nextPage);
            setHasMoreComments(startIndex > 0);
        }
    };

    // Handle back button press
    useEffect(() => {
        const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackPress);
        return () => backHandler.remove();
    }, []);

    const handleBackPress = () => {
        navigation.goBack();
        return true;
    };

    // Handle image loading states
    const handleImageLoadStart = (imageId) => {
        setImageLoading(prev => ({ ...prev, [imageId]: true }));
    };

    const handleImageLoadEnd = (imageId) => {
        setImageLoading(prev => ({ ...prev, [imageId]: false }));
    };

    const handleImageLoadError = (imageId) => {
        setImageLoading(prev => ({ ...prev, [imageId]: false }));
    };

    // Handle comment input change
    const handleCommentChange = (text) => {
        if (text.length <= maxCharacters) {
            setNewComment(text);
            setCharacterCount(text.length);
        }
    };

    // Handle posting a new comment
    const handlePostComment = () => {
        if (newComment.trim() === '') {
            return;
        }

        const newCommentObj = {
            id: `comment-${Date.now()}`,
            userName: 'Current User',
            comment: newComment.trim(),
            time: 'Just now',
            likes: 0,
            userImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dXNlciUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
            userReacted: false
        };

        // Add new comment to both allComments and displayedComments (at the end)
        setAllComments(prev => [...prev, newCommentObj]);
        setDisplayedComments(prev => [...prev, newCommentObj]);
        
        // Initialize animation for new comment
        setAnimationValues(prev => ({
            ...prev,
            [newCommentObj.id]: new Animated.Value(0)
        }));
        
        setNewComment('');
        setCharacterCount(0);
    };

    // Handle suggested comment press
    const handleSuggestedCommentPress = (suggestedComment) => {
        setNewComment(suggestedComment.text);
        setCharacterCount(suggestedComment.text.length);
    };

    // Handle three dot menu press with position tracking
    const handleThreeDotPress = (comment, event) => {
        // Get the position coordinates
        const { pageX, pageY, locationX, locationY } = event.nativeEvent;

        console.log('Three dots clicked at position:');
        console.log('Page coordinates - X:', pageX, 'Y:', pageY);
        console.log('Local coordinates - X:', locationX, 'Y:', locationY);
        console.log('Distance from top:', pageY);
        console.log('Distance from left:', pageX);

        // Store the position for potential use
        setClickPosition({
            x: pageX,
            y: pageY,
            localX: locationX,
            localY: locationY
        });

        // If clicking the same comment's three dots, close it
        if (selectedComment && selectedComment.id === comment.id) {
            setSelectedComment(null);
        } else {
            setSelectedComment(comment);
        }
    };

    // Handle report comment - show confirmation modal
    const handleReportComment = () => {
        console.log("Report function called");
        console.log("Selected comment:", selectedComment);
        if (selectedComment) {
            setShowReportModal(true);
        }
    };

    // Confirm report
    const handleConfirmReport = () => {
        setShowReportModal(false);
        setShowSuccessModal(true);
        setSelectedComment(null);
        
        // Auto hide success modal after 2 seconds
        setTimeout(() => {
            setShowSuccessModal(false);
        }, 2000);
    };

    // Cancel report
    const handleCancelReport = () => {
        setShowReportModal(false);
        setSelectedComment(null);
    };

    // Handle react to comment with animation
    const handleReactComment = (commentId) => {
        const isReacting = !allComments.find(comment => comment.id === commentId)?.userReacted;
        
        // Animation sequence
        if (animationValues[commentId]) {
            Animated.sequence([
                Animated.timing(animationValues[commentId], {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(animationValues[commentId], {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true,
                })
            ]).start();
        }

        // Update comment state
        setAllComments(prev => 
            prev.map(comment => 
                comment.id === commentId 
                    ? { 
                        ...comment, 
                        userReacted: !comment.userReacted,
                        likes: comment.userReacted ? comment.likes - 1 : comment.likes + 1
                    } 
                    : comment
            )
        );

        setDisplayedComments(prev => 
            prev.map(comment => 
                comment.id === commentId 
                    ? { 
                        ...comment, 
                        userReacted: !comment.userReacted,
                        likes: comment.userReacted ? comment.likes - 1 : comment.likes + 1
                    } 
                    : comment
            )
        );
    };

    // Close report component when clicking outside
    const handleCloseReport = () => {
        setSelectedComment(null);
    };

    // Render each comment item
    const renderCommentItem = ({ item }) => {
        const scaleAnim = animationValues[item.id]?.interpolate({
            inputRange: [0, 0.5, 1],
            outputRange: [1, 1.2, 1]
        });

        return (
            <View style={styles.commentCard}>
                <View style={styles.circle}>
                    {imageLoading[item.id] && (
                        <ActivityIndicator
                            size="small"
                            color={THEME.light.primary}
                            style={styles.loadingIndicator}
                        />
                    )}
                    <Image
                        source={{ uri: item.userImage }}
                        style={[
                            styles.userImage,
                            imageLoading[item.id] && styles.hiddenImage
                        ]}
                        resizeMode='cover'
                        onLoadStart={() => handleImageLoadStart(item.id)}
                        onLoadEnd={() => handleImageLoadEnd(item.id)}
                        onError={() => handleImageLoadError(item.id)}
                    />
                </View>
                <View style={styles.commentContent}>
                    <View style={styles.commentHeader}>
                        <View style={styles.commentTextContainer}>
                            <Text style={styles.username}>{item.userName}</Text>
                            <Text style={styles.comment}>{item.comment}</Text>
                        </View>
                        <TouchableOpacity
                            style={styles.threeDotButton}
                            onPress={(event) => handleThreeDotPress(item, event)}
                        >
                            <VerticalDotIcon width={s(14)} height={s(14)} fill={THEME.light.muted} />
                        </TouchableOpacity>
                    </View>
                    <View style={[styles.commentFooter, {}]}>
                        <View style={styles.reactReplyContainer}>
                            <TouchableOpacity>
                                <Text style={styles.commentTime}>{item.time}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => handleReactComment(item.id)}>
                                <Animated.Text style={[
                                    styles.commentAction, 
                                    { 
                                        color: item.userReacted ? THEME.light.cyan : THEME.light.text,
                                        transform: [{ scale: scaleAnim }]
                                    }
                                ]}>
                                    {item.userReacted ? 'Reacted' : 'React'}
                                </Animated.Text>
                            </TouchableOpacity>
                            <TouchableOpacity>
                                <Text style={[styles.commentAction, { color: THEME.light.text }]}>Reply</Text>
                            </TouchableOpacity>
                        </View>
                        
                        {/* Show like count and icon only if there are likes */}
                        {item.likes > 0 && (
                            <Animated.View 
                                style={{ 
                                    flexDirection: "row", 
                                    alignItems: "center", 
                                    paddingTop: s(5), 
                                    gap: s(5),
                                    transform: [{ scale: scaleAnim }]
                                }}
                            >
                                <Text style={styles.likeCount}>{item.likes}</Text>
                                <View style={[
                                    styles.likeContainer,
                                    { backgroundColor: item.userReacted ? THEME.light.cyan : THEME.light.gray[400] }
                                ]}>
                                    <FillTumbIcon 
                                        width={s(10)} 
                                        height={s(10)} 
                                        fill={THEME.light.white} 
                                        stroke={THEME.light.white} 
                                    />
                                </View>
                            </Animated.View>
                        )}
                    </View>
                </View>

                {/* Report Component - Only show for the selected comment */}
                {selectedComment && selectedComment.id === item.id && (
                    <Report
                        onPress={handleReportComment}
                        position={clickPosition} // Pass position to Report component if needed
                    />
                )}
            </View>
        );
    };

    // Render suggested comment item
    const renderSuggestedComment = ({ item }) => (
        <TouchableOpacity
            style={styles.suggestedCommentItem}
            onPress={() => handleSuggestedCommentPress(item)}
        >
            <Text style={styles.suggestedCommentText}>{item.text}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Pressable
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <BackArrowIcon width={s(18)} height={s(18)} stroke={THEME.light.white} fill={THEME.light.white} />
                </Pressable>
                <Text style={styles.headerText}>Comments</Text>
            </View>

            {/* Show "View Previous comments" button only if there are more comments to load */}
            {hasMoreComments && (
                <TouchableOpacity
                    style={styles.previousCommentContainer}
                    onPress={loadMoreComments}
                >
                    <Text style={styles.previousComment}>View Previous comments</Text>
                </TouchableOpacity>
            )}

            {/* Main Comments FlatList */}
            <FlatList
                ref={flatListRef}
                contentContainerStyle={styles.flatListContent}
                data={displayedComments}
                keyExtractor={(item) => item.id}
                renderItem={renderCommentItem}
                showsVerticalScrollIndicator={false}
            />

            {/* Suggested Comments Horizontal FlatList */}
            <View style={styles.suggestedCommentsContainer}>
                <FlatList
                    horizontal
                    data={suggestedComments}
                    keyExtractor={(item) => item.id}
                    renderItem={renderSuggestedComment}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.suggestedCommentsList}
                />
            </View>

            {/* Input Box Container */}
            <View style={styles.inputBoxContainer}>
                <TextInput
                    style={styles.inputField}
                    placeholder='Add a Comment'
                    placeholderTextColor={THEME.light.muted}
                    value={newComment}
                    onChangeText={handleCommentChange}
                    multiline
                    maxLength={maxCharacters}
                />
                <Text style={styles.textLength}>{characterCount}/{maxCharacters}</Text>
                <TouchableOpacity
                    style={styles.sendButton}
                    onPress={handlePostComment}
                >
                    <SendIcon width={s(20)} height={s(20)} fill={THEME.light.white} />
                </TouchableOpacity>
            </View>

            {/* Report Confirmation Modal */}
            <Modal
                visible={showReportModal}
                transparent={true}
                animationType="fade"
                onRequestClose={handleCancelReport}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.reportModal}>
                        <Text style={styles.modalTitle}>Report Comment</Text>
                        <Text style={styles.modalMessage}>
                            Are you sure you want to report this comment by {selectedComment?.userName}?
                        </Text>
                        <View style={styles.modalButtons}>
                            <TouchableOpacity 
                                style={[styles.modalButton, styles.cancelButton]}
                                onPress={handleCancelReport}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={[styles.modalButton, styles.reportButton]}
                                onPress={handleConfirmReport}
                            >
                                <Text style={styles.reportButtonText}>Report</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Success Modal */}
            <Modal
                visible={showSuccessModal}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowSuccessModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.successModal}>
                        <Text style={styles.successTitle}>Report Submitted</Text>
                        <Text style={styles.successMessage}>
                            Thank you for reporting. We will review this comment.
                        </Text>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

export default CommentScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: THEME.light.white
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(255, 0, 0, 0.3)', // Semi-transparent red for visibility
        zIndex: 1,
    },
    debugText: {
        fontSize: s(12),
        color: THEME.light.text,
        fontWeight: 'bold',
    },
    header: {
        width: "100%",
        backgroundColor: THEME.light.primary,
        height: vs(50),
        flexDirection: "row",
        paddingHorizontal: s(15),
        alignItems: "center",
        gap: s(30),
        zIndex: 3,
    },
    headerText: {
        fontSize: s(20),
        color: THEME.light.white,
        fontWeight: '600'
    },
    backButton: {
        padding: s(10)
    },
    // Suggested Comments Styles
    suggestedCommentsContainer: {
        position: "absolute",
        bottom: vs(50),
        left: 0,
        right: 0,
        paddingHorizontal: s(15),
        paddingVertical: s(5),
        backgroundColor: THEME.light.gray[100],
        borderBottomWidth: s(1),
        borderBottomColor: THEME.light.border,
        zIndex: 2,
    },
    suggestedCommentsList: {
        gap: s(5)
    },
    suggestedCommentItem: {
        paddingHorizontal: s(10),
        paddingVertical: s(2),
        borderRadius: s(20),
        borderWidth: s(0.5),
        borderColor: THEME.light.gray[400],
        backgroundColor: THEME.light.white,
        marginRight: s(0)
    },
    suggestedCommentText: {
        fontSize: s(8),
        color: THEME.light.gray[400],
        fontWeight: '500'
    },
    previousCommentContainer: {
        width: "100%",
        paddingHorizontal: s(15),
        paddingTop: s(5),
        paddingBottom: s(10),
        alignItems: 'flex-start',
        zIndex: 2,
    },
    previousComment: {
        color: THEME.light.cyan,
        fontSize: s(14),
        fontWeight: "600"
    },
    flatListContent: {
        paddingBottom: s(90),
        paddingTop: s(5)
    },
    commentCard: {
        flexDirection: "row",
        width: "100%",
        paddingHorizontal: s(10),
        gap: s(5),
        marginBottom: s(20),
        zIndex: 2,
        position: 'relative',
    },
    circle: {
        width: s(30),
        height: s(30),
        borderRadius: s(100),
        backgroundColor: THEME.light.gray[300],
        overflow: "hidden",
        justifyContent: 'center',
        alignItems: 'center'
    },
    userImage: {
        width: "100%",
        height: "100%",
        position: 'absolute'
    },
    hiddenImage: {
        opacity: 0
    },
    loadingIndicator: {
        position: 'absolute',
        zIndex: 1
    },
    commentContent: {
        flex: 1,
    },
    commentHeader: {
        flexDirection: "row",
        paddingStart: s(10),
        borderRadius: s(12),
        paddingTop: s(5),
        paddingBottom: s(5),
        alignItems: "center",
        justifyContent: "space-between",
        flex: 1,
        backgroundColor: THEME.light.gray[200]
    },
    commentTextContainer: {
        flex: 1,
        paddingRight: s(10),
        paddingVertical: s(5)
    },
    username: {
        fontSize: s(10),
        color: THEME.light.text,
        fontWeight: '500'
    },
    comment: {
        fontSize: s(10),
        color: THEME.light.gray[500],
    },
    threeDotButton: {
        padding: s(10),
    },
    commentFooter: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: s(0),
        paddingHorizontal: s(10)
    },
    commentTime: {
        fontSize: s(11),
        color: THEME.light.gray[500],
    },
    commentAction: {
        fontSize: s(11),
        color: THEME.light.text,
    },
    likeCount: {
        fontSize: s(11),
        color: THEME.light.gray[500],
        fontWeight: '500'
    },
    inputBoxContainer: {
        paddingHorizontal: s(10),
        gap: s(5),
        width: "100%",
        backgroundColor: THEME.light.gray[100],
        borderTopWidth: s(2),
        borderTopColor: THEME.light.border,
        height: 60,
        position: 'absolute',
        bottom: 0,
        flexDirection: "row",
        alignItems: "center",
        zIndex: 3,
    },
    inputField: {
        flex: 1,
        color: THEME.light.text,
        fontSize: s(12),
        maxHeight: vs(40),
        paddingVertical: s(8)
    },
    sendButton: {
        width: s(35),
        height: s(35),
        backgroundColor: THEME.light.cyan,
        borderRadius: s(100),
        justifyContent: "center",
        alignItems: "center"
    },
    textLength: {
        fontSize: s(11),
        color: THEME.light.gray[500]
    },
    reactReplyContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: s(35)
    },
    likeContainer: {
        backgroundColor: THEME.light.gray[400],
        padding: s(3),
        borderRadius: s(100),
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: s(20),
    },
    reportModal: {
        backgroundColor: THEME.light.white,
        borderRadius: s(12),
        padding: s(20),
        width: '100%',
        maxWidth: s(300),
    },
    successModal: {
        backgroundColor: THEME.light.white,
        borderRadius: s(12),
        padding: s(25),
        width: '100%',
        maxWidth: s(280),
        alignItems: 'center',
    },
    modalTitle: {
        fontSize: s(18),
        fontWeight: 'bold',
        color: THEME.light.text,
        marginBottom: s(10),
        textAlign: 'center',
    },
    successTitle: {
        fontSize: s(18),
        fontWeight: 'bold',
        color: THEME.light.primary,
        marginBottom: s(10),
        textAlign: 'center',
    },
    modalMessage: {
        fontSize: s(14),
        color: THEME.light.gray[600],
        marginBottom: s(20),
        textAlign: 'center',
        lineHeight: s(20),
    },
    successMessage: {
        fontSize: s(14),
        color: THEME.light.gray[600],
        textAlign: 'center',
        lineHeight: s(20),
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: s(10),
    },
    modalButton: {
        flex: 1,
        paddingVertical: s(12),
        borderRadius: s(8),
        alignItems: 'center',
    },
    cancelButton: {
        backgroundColor: THEME.light.gray[200],
        borderWidth: 1,
        borderColor: THEME.light.gray[400],
    },
    reportButton: {
        backgroundColor: THEME.light.primary,
    },
    cancelButtonText: {
        fontSize: s(14),
        color: THEME.light.text,
        fontWeight: '600',
    },
    reportButtonText: {
        fontSize: s(14),
        color: THEME.light.white,
        fontWeight: '600',
    },
});