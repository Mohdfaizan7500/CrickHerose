import { 
    Button, 
    FlatList, 
    Modal, 
    StyleSheet, 
    Text, 
    TouchableOpacity, 
    View 
} from 'react-native';
import React, { useEffect, useState } from 'react';
import THEME from '../../Constants/color';
import { s } from 'react-native-size-matters';

const ShareModal = ({ visible, onClose }) => {
    const [modalVisible, setModalVisible] = useState(visible);

    // Update internal state when visible prop changes
    useEffect(() => {
        setModalVisible(visible);
    }, [visible]);

    const handleClose = () => {
        setModalVisible(false);
        onClose && onClose();
    };

    const shareApps = [
        { id: 1, name: 'WhatsApp', icon: '📱' },
        { id: 2, name: 'Facebook', icon: '🔵' },
        { id: 3, name: 'Twitter', icon: '🐦' },
        { id: 4, name: 'Instagram', icon: '📸' },
        { id: 5, name: 'Messages', icon: '💬' },
        { id: 6, name: 'Mail', icon: '📧' },
    ];

    const handleAppPress = (app) => {
        console.log(`Sharing via ${app.name}`);
        // Add your share functionality here
    };

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={handleClose}
        >
            <TouchableOpacity 
                style={styles.overlay} 
                activeOpacity={1} 
                onPress={handleClose}
            >
                <TouchableOpacity 
                    style={styles.container} 
                    activeOpacity={1}
                    onPress={(e) => e.stopPropagation()}
                >
                    <View style={styles.header}>
                        <Text style={styles.title}>Share with</Text>
                        <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                            <Text style={styles.closeText}>✕</Text>
                        </TouchableOpacity>
                    </View>
                    
                    <FlatList
                        horizontal
                        data={shareApps}
                        showsHorizontalScrollIndicator={false}
                        keyExtractor={(item) => item.id.toString()}
                        contentContainerStyle={styles.listContainer}
                        renderItem={({ item }) => (
                            <TouchableOpacity 
                                style={styles.appItem}
                                onPress={() => handleAppPress(item)}
                            >
                                <View style={styles.appIconContainer}>
                                    <Text style={styles.appIcon}>{item.icon}</Text>
                                </View>
                                <Text style={styles.appName}>{item.name}</Text>
                            </TouchableOpacity>
                        )}
                    />
                    
                    <View style={styles.buttonContainer}>
                        <Button 
                            title="Cancel" 
                            onPress={handleClose} 
                            color={THEME.light.gray?.[500] || "#666"}
                        />
                    </View>
                </TouchableOpacity>
            </TouchableOpacity>
        </Modal>
    );
};

export default ShareModal;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    container: {
        width: "100%",
        backgroundColor: THEME.light.white || "#FFFFFF",
        borderTopRightRadius: s(20),
        borderTopLeftRadius: s(20),
        paddingBottom: s(10),
        maxHeight: "50%",
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: s(20),
        paddingVertical: s(15),
        borderBottomWidth: 1,
        borderBottomColor: THEME.light.gray?.[200] || "#f0f0f0",
    },
    title: {
        fontSize: s(18),
        fontWeight: 'bold',
        color: THEME.light.gray?.[800] || "#333",
    },
    closeButton: {
        padding: s(5),
    },
    closeText: {
        fontSize: s(20),
        color: THEME.light.gray?.[600] || "#666",
    },
    listContainer: {
        paddingHorizontal: s(15),
        paddingVertical: s(20),
    },
    appItem: {
        alignItems: 'center',
        marginHorizontal: s(10),
        width: s(70),
    },
    appIconContainer: {
        width: s(70),
        height: s(70),
        backgroundColor: THEME.light.gray?.[100] || "#cbdbe4c2",
        borderRadius: s(35),
        justifyContent: "center",
        alignItems: "center",
        marginBottom: s(8),
    },
    appIcon: {
        fontSize: s(24),
    },
    appName: {
        fontSize: s(12),
        textAlign: 'center',
        color: THEME.light.gray?.[700] || "#444",
        fontWeight: '500',
    },
    buttonContainer: {
        paddingHorizontal: s(20),
        paddingTop: s(10),
    },
});