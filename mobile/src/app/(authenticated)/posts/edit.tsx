import Input from '@/src/components/input';
import axios from '@/api/axios';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

type PostProps = {
    id: number;
    title: string;
    description: string;
    image: string | null;
};

export default function EditPost() {
    const { id } = useLocalSearchParams<{ id: string }>();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [existingImage, setExistingImage] = useState<string | null>(null);
    const [newImage, setNewImage] = useState<string | null>(null);
    const [errors, setErrors] = useState<any>({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const getPost = async () => {
        try {
            setLoading(true);

            const { data } = await axios.get(`/post/${id}`);
            const post: PostProps = data.post;

            setTitle(post.title);
            setDescription(post.description);
            setExistingImage(post.image);
        } catch (error: any) {
            Alert.alert(
                'Error',
                error.response?.data?.message || 'Unable to load post.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getPost();
    }, [id]);

    const pickImage = async () => {
        const permission =
            await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {
            Alert.alert(
                'Permission Required',
                'Please allow photo library access to change your image.'
            );
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 0.8,
        });

        if (!result.canceled) {
            setNewImage(result.assets[0].uri);
        }
    };

    const handleUpdate = async () => {
        setErrors({});

        if (!title.trim() || !description.trim()) {
            setErrors({
                title: !title.trim() ? ['Title is required.'] : undefined,
                description: !description.trim()
                    ? ['Description is required.']
                    : undefined,
            });
            return;
        }

        try {
            setSaving(true);

            const formData = new FormData();

            formData.append('_method', 'PUT');
            formData.append('title', title.trim());
            formData.append('description', description.trim());

            if (newImage) {
                const filename = newImage.split('/').pop() || 'post.jpg';

                formData.append('image', {
                    uri: newImage,
                    name: filename,
                    type: 'image/jpeg',
                } as any);
            }

            await axios.post(`/post/${id}`, formData);

            Alert.alert('Success', 'Post updated successfully!', [
                {
                    text: 'OK',
                    onPress: () => router.back(),
                },
            ]);
        } catch (error: any) {
            const responseErrors = error.response?.data?.errors;

            if (responseErrors) {
                setErrors(responseErrors);
            } else {
                Alert.alert(
                    'Error',
                    error.response?.data?.message || 'Unable to update post.'
                );
            }
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#000000" />
                <Text style={styles.loadingText}>Loading your post...</Text>
            </View>
        );
    }

    const imageUri = newImage
        ? newImage
        : existingImage
            ? `${process.env.EXPO_PUBLIC_API_URL}/storage/${existingImage}`
            : null;

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Pressable onPress={() => router.back()}>
                    <Text style={styles.cancelText}>Cancel</Text>
                </Pressable>

                <Text style={styles.headerTitle}>Edit Post</Text>

                <Pressable onPress={handleUpdate} disabled={saving}>
                    <Text
                        style={[
                            styles.saveHeaderText,
                            saving && styles.disabledText,
                        ]}
                    >
                        {saving ? 'Saving...' : 'Save'}
                    </Text>
                </Pressable>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Introduction */}
                <View style={styles.intro}>
                    <Text style={styles.heading}>Edit your moment</Text>
                    <Text style={styles.subheading}>
                        Make changes to your post and share your updated moment.
                    </Text>
                </View>

                {/* Image Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Photo</Text>
                    <Text style={styles.sectionDescription}>
                        Keep your current photo or choose a new one.
                    </Text>

                    {imageUri ? (
                        <Image
                            source={{ uri: imageUri }}
                            style={styles.previewImage}
                            resizeMode="cover"
                        />
                    ) : (
                        <View style={styles.imagePlaceholder}>
                            <Text style={styles.placeholderIcon}>📷</Text>
                            <Text style={styles.placeholderText}>
                                No photo selected
                            </Text>
                        </View>
                    )}

                    <Pressable
                        onPress={pickImage}
                        style={styles.changeImageButton}
                    >
                        <Text style={styles.changeImageText}>
                            {newImage ? 'Choose Another Photo' : 'Change Photo'}
                        </Text>
                    </Pressable>

                    {newImage && (
                        <Text style={styles.newImageNotice}>
                            New photo selected. It will replace the current one
                            when you save.
                        </Text>
                    )}
                </View>

                {/* Post Details */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Post Details</Text>
                    <Text style={styles.sectionDescription}>
                        Update the title and description of your moment.
                    </Text>

                    <View style={styles.inputGroup}>
                        <Input
                            label="Title"
                            value={title}
                            onChangeText={setTitle}
                        />

                        {errors?.title && (
                            <Text style={styles.errorText}>
                                {Array.isArray(errors.title)
                                    ? errors.title[0]
                                    : errors.title}
                            </Text>
                        )}
                    </View>

                    <View style={styles.inputGroup}>
                        <Input
                            label="Description"
                            value={description}
                            onChangeText={setDescription}
                            multiline
                            numberOfLines={5}
                            textAlignVertical="top"
                        />

                        {errors?.description && (
                            <Text style={styles.errorText}>
                                {Array.isArray(errors.description)
                                    ? errors.description[0]
                                    : errors.description}
                            </Text>
                        )}
                    </View>
                </View>

                {/* Save Button */}
                <Pressable
                    onPress={handleUpdate}
                    disabled={saving}
                    style={[
                        styles.updateButton,
                        saving && styles.updateButtonDisabled,
                    ]}
                >
                    {saving ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text style={styles.updateButtonText}>
                            Save Changes
                        </Text>
                    )}
                </Pressable>

                <Text style={styles.footerText}>
                    Your updated post will appear in your feed.
                </Text>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    loadingContainer: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 12,
        color: '#777777',
        fontSize: 14,
    },
    header: {
        height: 60,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#EEEEEE',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    cancelText: {
        fontSize: 14,
        color: '#666666',
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#111111',
    },
    saveHeaderText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1877F2',
    },
    disabledText: {
        opacity: 0.5,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    intro: {
        marginBottom: 25,
    },
    heading: {
        fontSize: 25,
        fontWeight: '800',
        color: '#111111',
    },
    subheading: {
        fontSize: 14,
        color: '#777777',
        lineHeight: 21,
        marginTop: 7,
    },
    section: {
        marginBottom: 28,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#111111',
    },
    sectionDescription: {
        fontSize: 13,
        color: '#888888',
        marginTop: 5,
        marginBottom: 15,
    },
    previewImage: {
        width: '100%',
        height: 230,
        borderRadius: 14,
        backgroundColor: '#F3F3F3',
    },
    imagePlaceholder: {
        width: '100%',
        height: 180,
        borderRadius: 14,
        backgroundColor: '#F5F5F5',
        alignItems: 'center',
        justifyContent: 'center',
    },
    placeholderIcon: {
        fontSize: 35,
        marginBottom: 8,
    },
    placeholderText: {
        color: '#999999',
        fontSize: 13,
    },
    changeImageButton: {
        marginTop: 12,
        borderWidth: 1,
        borderColor: '#DDDDDD',
        borderRadius: 10,
        paddingVertical: 13,
        alignItems: 'center',
    },
    changeImageText: {
        color: '#222222',
        fontSize: 14,
        fontWeight: '600',
    },
    newImageNotice: {
        fontSize: 12,
        color: '#1877F2',
        marginTop: 9,
        lineHeight: 18,
    },
    inputGroup: {
        marginBottom: 18,
    },
    errorText: {
        color: '#E53935',
        fontSize: 12,
        marginTop: 6,
    },
    updateButton: {
        backgroundColor: '#1877F2',
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 5,
    },
    updateButtonDisabled: {
        opacity: 0.6,
    },
    updateButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    footerText: {
        textAlign: 'center',
        color: '#999999',
        fontSize: 12,
        marginTop: 15,
    },
});