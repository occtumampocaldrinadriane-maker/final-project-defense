import Button from '@/src/components/button';
import Input from '@/src/components/input';
import { router } from 'expo-router';
import { useState } from 'react';
import {
    Image,
    Text,
    View,
    StyleSheet,
    Alert,
    ScrollView,
    Pressable,
    ActivityIndicator,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import axios from '@/api/axios';

export default function Create() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState<ImagePicker.ImagePickerAsset | null>(null);
    const [error, setError] = useState<any>({});
    const [loading, setLoading] = useState(false);

    const pickImage = async () => {
        try {
            const permission =
                await ImagePicker.requestMediaLibraryPermissionsAsync();

            if (!permission.granted) {
                Alert.alert(
                    'Permission Required',
                    'Please allow access to your photo library.'
                );
                return;
            }

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                allowsEditing: true,
                quality: 0.8,
            });

            if (!result.canceled && result.assets.length > 0) {
                setImage(result.assets[0]);
                setError({});
            }
        } catch (err) {
            console.log('Image picker error:', err);
            Alert.alert('Error', 'Unable to select an image.');
        }
    };

    const handleCreate = async () => {
        setError({});

        if (!title.trim() || !description.trim()) {
            Alert.alert(
                'Missing Information',
                'Please complete the title and description.'
            );
            return;
        }

        if (!image) {
            Alert.alert('Missing Image', 'Please select an image.');
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();

            formData.append('title', title.trim());
            formData.append('description', description.trim());

            const filename =
                image.fileName ||
                image.uri.split('/').pop() ||
                'post.jpg';

            formData.append('image', {
                uri: image.uri,
                name: filename,
                type: image.mimeType || 'image/jpeg',
            } as any);

            await axios.post('/post', formData);

            Alert.alert(
                'Post Shared!',
                'Your moment has been successfully shared.',
                [
                    {
                        text: 'OK',
                        onPress: () => router.back(),
                    },
                ]
            );
        } catch (err: any) {
            console.log(
                'CREATE POST ERROR:',
                err.response?.data || err.message
            );

            if (err.response?.data?.errors) {
                setError(err.response.data.errors);
            } else {
                Alert.alert(
                    'Creation Failed',
                    err.response?.data?.message ||
                    err.message ||
                    'Unable to create post.'
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.screen}>

            {/* Header */}
            <View style={styles.header}>
                <Pressable onPress={() => router.back()}>
                    <Text style={styles.cancel}>Cancel</Text>
                </Pressable>

                <Text style={styles.headerTitle}>New Post</Text>

                <Pressable
                    onPress={handleCreate}
                    disabled={loading}
                >
                    <Text style={[
                        styles.share,
                        loading && styles.disabledText
                    ]}>
                        Share
                    </Text>
                </Pressable>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.container}
            >

                {/* Image Selection */}
                <Text style={styles.sectionTitle}>
                    Add a Photo
                </Text>

                <Pressable
                    onPress={pickImage}
                    style={styles.imageContainer}
                >
                    {image ? (
                        <Image
                            source={{ uri: image.uri }}
                            style={styles.preview}
                            resizeMode="cover"
                        />
                    ) : (
                        <View style={styles.imagePlaceholder}>
                            <Text style={styles.imageIcon}>▧</Text>

                            <Text style={styles.imagePlaceholderTitle}>
                                Select a photo
                            </Text>

                            <Text style={styles.imagePlaceholderText}>
                                Choose a photo from your gallery
                            </Text>
                        </View>
                    )}
                </Pressable>

                <Pressable
                    onPress={pickImage}
                    style={styles.changeImageButton}
                >
                    <Text style={styles.changeImageText}>
                        {image ? 'Change Photo' : 'Choose from Gallery'}
                    </Text>
                </Pressable>

                {image && (
                    <Text style={styles.imageName}>
                        {image.fileName || 'Photo selected successfully'}
                    </Text>
                )}

                {/* Post Information */}
                <View style={styles.divider} />

                <Text style={styles.sectionTitle}>
                    Post Information
                </Text>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Title</Text>

                    <Input
                        label="Give your post a title"
                        value={title}
                        onChangeText={setTitle}
                    />

                    {error?.title && (
                        <Text style={styles.error}>
                            {error.title[0]}
                        </Text>
                    )}
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Description</Text>

                    <Input
                        label="Write something about your moment"
                        value={description}
                        onChangeText={setDescription}
                    />

                    {error?.description && (
                        <Text style={styles.error}>
                            {error.description[0]}
                        </Text>
                    )}
                </View>

                {/* Share Button */}
                <Pressable
                    onPress={handleCreate}
                    disabled={loading}
                    style={[
                        styles.shareButton,
                        loading && styles.disabledButton
                    ]}
                >
                    {loading ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text style={styles.shareButtonText}>
                            Share Post
                        </Text>
                    )}
                </Pressable>

                <Text style={styles.footer}>
                    Share a moment worth remembering.
                </Text>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        height: 58,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#EEEEEE',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#111111',
    },
    cancel: {
        fontSize: 14,
        color: '#555555',
    },
    share: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1877F2',
    },
    disabledText: {
        opacity: 0.5,
    },
    container: {
        padding: 20,
        paddingBottom: 40,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#111111',
        marginBottom: 16,
    },
    imageContainer: {
        width: '100%',
        height: 260,
        borderRadius: 14,
        overflow: 'hidden',
        backgroundColor: '#F5F5F5',
    },
    preview: {
        width: '100%',
        height: '100%',
    },
    imagePlaceholder: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    imageIcon: {
        fontSize: 48,
        color: '#777777',
        marginBottom: 10,
    },
    imagePlaceholderTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#333333',
    },
    imagePlaceholderText: {
        fontSize: 12,
        color: '#999999',
        marginTop: 6,
        textAlign: 'center',
    },
    changeImageButton: {
        alignSelf: 'center',
        paddingVertical: 13,
    },
    changeImageText: {
        color: '#1877F2',
        fontWeight: '700',
        fontSize: 14,
    },
    imageName: {
        fontSize: 11,
        color: '#888888',
        textAlign: 'center',
        marginBottom: 8,
    },
    divider: {
        height: 1,
        backgroundColor: '#EEEEEE',
        marginVertical: 20,
    },
    inputGroup: {
        marginBottom: 18,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333333',
        marginBottom: 8,
    },
    error: {
        color: '#DC2626',
        fontSize: 12,
        marginTop: 5,
    },
    shareButton: {
        height: 52,
        backgroundColor: '#1877F2',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },
    shareButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    disabledButton: {
        opacity: 0.6,
    },
    footer: {
        textAlign: 'center',
        color: '#AAAAAA',
        fontSize: 12,
        marginTop: 18,
    },
});
