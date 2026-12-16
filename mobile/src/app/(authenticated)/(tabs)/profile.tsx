import axios from '@/api/axios';
import { useAuth } from '@/contexts/auth-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator,
    Alert,
    Pressable,
    ScrollView,
} from 'react-native';

export default function Profile() {
    const { user, loading } = useAuth();

    const handleLogout = async () => {
        Alert.alert(
            'Log Out',
            'Are you sure you want to log out of your account?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Log Out',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await axios.post('/logout');
                            await AsyncStorage.removeItem('token');
                            router.replace('/login');
                        } catch (error) {
                            console.log('Logout error:', error);
                            Alert.alert('Error', 'Unable to log out.');
                        }
                    },
                },
            ]
        );
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#1877F2" />
                <Text style={styles.loadingText}>Loading profile...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Profile</Text>
                <Text style={styles.headerSubtitle}>
                    Your personal account
                </Text>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {user ? (
                    <>
                        {/* Profile Information */}
                        <View style={styles.profileSection}>
                            <View style={styles.avatar}>
                                <Text style={styles.avatarText}>
                                    {user.name.charAt(0).toUpperCase()}
                                </Text>
                            </View>

                            <Text style={styles.name}>{user.name}</Text>
                            <Text style={styles.username}>
                                @{user.name.toLowerCase().replace(/\s+/g, '')}
                            </Text>

                            <View style={styles.accountBadge}>
                                <View style={styles.onlineDot} />
                                <Text style={styles.badgeText}>
                                    Active Account
                                </Text>
                            </View>
                        </View>

                        {/* Account Details */}
                        <View style={styles.detailsSection}>
                            <Text style={styles.sectionTitle}>
                                Account Information
                            </Text>

                            <View style={styles.infoCard}>
                                <View style={styles.infoRow}>
                                    <View style={styles.infoIcon}>
                                        <Text>👤</Text>
                                    </View>
                                    <View style={styles.infoContent}>
                                        <Text style={styles.label}>
                                            Full Name
                                        </Text>
                                        <Text style={styles.info}>
                                            {user.name}
                                        </Text>
                                    </View>
                                </View>

                                <View style={styles.divider} />

                                <View style={styles.infoRow}>
                                    <View style={styles.infoIcon}>
                                        <Text>✉️</Text>
                                    </View>
                                    <View style={styles.infoContent}>
                                        <Text style={styles.label}>
                                            Email Address
                                        </Text>
                                        <Text style={styles.info}>
                                            {user.email}
                                        </Text>
                                    </View>
                                </View>

                                <View style={styles.divider} />

                                <View style={styles.infoRow}>
                                    <View style={styles.infoIcon}>
                                        <Text>🆔</Text>
                                    </View>
                                    <View style={styles.infoContent}>
                                        <Text style={styles.label}>
                                            User ID
                                        </Text>
                                        <Text style={styles.info}>
                                            {user.id}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        </View>

                        {/* Logout */}
                        <View style={styles.logoutSection}>
                            <Text style={styles.sectionTitle}>
                                Account Settings
                            </Text>

                            <Pressable
                                onPress={handleLogout}
                                style={styles.logoutButton}
                            >
                                <Text style={styles.logoutIcon}>↪</Text>
                                <Text style={styles.logoutText}>
                                    Log Out
                                </Text>
                            </Pressable>

                            <Text style={styles.footer}>
                                Moments · Share your everyday moments.
                            </Text>
                        </View>
                    </>
                ) : (
                    <View style={styles.errorContainer}>
                        <Text style={styles.errorIcon}>⚠️</Text>
                        <Text style={styles.errorTitle}>
                            Profile unavailable
                        </Text>
                        <Text style={styles.error}>
                            User information is unavailable. Please log in again.
                        </Text>
                    </View>
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 14,
        color: '#777777',
    },
    header: {
        paddingHorizontal: 22,
        paddingTop: 20,
        paddingBottom: 18,
        borderBottomWidth: 1,
        borderBottomColor: '#EEEEEE',
    },
    headerTitle: {
        fontSize: 25,
        fontWeight: '800',
        color: '#111111',
    },
    headerSubtitle: {
        fontSize: 13,
        color: '#888888',
        marginTop: 4,
    },
    scrollContent: {
        padding: 22,
        paddingBottom: 40,
    },
    profileSection: {
        alignItems: 'center',
        paddingVertical: 25,
        marginBottom: 28,
    },
    avatar: {
        width: 105,
        height: 105,
        borderRadius: 60,
        backgroundColor: '#1877F2',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        borderWidth: 4,
        borderColor: '#E8F1FF',
    },
    avatarText: {
        color: '#FFFFFF',
        fontSize: 43,
        fontWeight: '800',
    },
    name: {
        fontSize: 23,
        fontWeight: '800',
        color: '#111111',
    },
    username: {
        fontSize: 14,
        color: '#888888',
        marginTop: 5,
    },
    accountBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EAF8EF',
        paddingHorizontal: 13,
        paddingVertical: 7,
        borderRadius: 20,
        marginTop: 14,
    },
    onlineDot: {
        width: 7,
        height: 7,
        borderRadius: 5,
        backgroundColor: '#25A55B',
        marginRight: 7,
    },
    badgeText: {
        color: '#23834C',
        fontSize: 12,
        fontWeight: '600',
    },
    detailsSection: {
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#111111',
        marginBottom: 14,
    },
    infoCard: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#EEEEEE',
        borderRadius: 15,
        paddingHorizontal: 16,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 17,
    },
    infoIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#F4F6F8',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 13,
    },
    infoContent: {
        flex: 1,
    },
    label: {
        fontSize: 12,
        color: '#888888',
        marginBottom: 5,
    },
    info: {
        fontSize: 15,
        color: '#222222',
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: '#EEEEEE',
    },
    logoutSection: {
        marginTop: 5,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFF1F1',
        borderRadius: 12,
        paddingVertical: 16,
        borderWidth: 1,
        borderColor: '#FFDCDC',
    },
    logoutIcon: {
        fontSize: 19,
        color: '#D93636',
        marginRight: 9,
    },
    logoutText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#D93636',
    },
    footer: {
        textAlign: 'center',
        color: '#AAAAAA',
        fontSize: 12,
        marginTop: 25,
    },
    errorContainer: {
        alignItems: 'center',
        paddingVertical: 60,
        paddingHorizontal: 20,
    },
    errorIcon: {
        fontSize: 35,
        marginBottom: 12,
    },
    errorTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#222222',
        marginBottom: 8,
    },
    error: {
        fontSize: 13,
        color: '#CC3333',
        textAlign: 'center',
        lineHeight: 20,
    },
});