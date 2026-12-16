import axios from '@/api/axios';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    Pressable,
    ScrollView,
    Text,
    View,
} from 'react-native';

type PostProps = {
    id: number;
    user_id: number;
    title: string;
    description: string;
    image: string | null;
    user?: {
        id: number;
        name: string;
        email: string;
    };
};

type UserProps = {
    id: number;
    name: string;
    email: string;
};

export default function PostById() {
    const { id } = useLocalSearchParams<{ id: string }>();

    const [post, setPost] = useState<PostProps>();
    const [currentUser, setCurrentUser] = useState<UserProps>();
    const [loading, setLoading] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const getPostById = async () => {
        setLoading(true);

        try {
            const [postResponse, userResponse] = await Promise.all([
                axios.get(`/post/${id}`),
                axios.get('/user'),
            ]);

            setPost(postResponse.data.post);
            setCurrentUser(userResponse.data.user);
        } catch (error: any) {
            Alert.alert(
                'Error',
                error.response?.data?.message || 'Unable to load post.'
            );
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            getPostById();
        }, [id])
    );

    const isOwner = post?.user_id === currentUser?.id;

    const handleEdit = () => {
        router.push({
            pathname: '/posts/edit',
            params: { id: String(id) },
        });
    };

    const handleDelete = () => {
        Alert.alert(
            'Delete Post',
            'Are you sure you want to delete this post? This action cannot be undone.',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            setDeleting(true);

                            await axios.delete(`/post/${id}`);

                            Alert.alert(
                                'Post Deleted',
                                'Your post has been successfully deleted.',
                                [
                                    {
                                        text: 'OK',
                                        onPress: () => {
                                            router.replace(
                                                '/(authenticated)/(tabs)/home'
                                            );
                                        },
                                    },
                                ]
                            );
                        } catch (error: any) {
                            Alert.alert(
                                'Error',
                                error.response?.data?.message ||
                                    'Unable to delete post.'
                            );
                        } finally {
                            setDeleting(false);
                        }
                    },
                },
            ]
        );
    };

    if (loading) {
        return (
            <View className="flex-1 bg-white justify-center items-center">
                <ActivityIndicator size="large" color="#000000" />
                <Text className="text-gray-500 mt-3">
                    Loading post...
                </Text>
            </View>
        );
    }

    if (!post) {
        return (
            <View className="flex-1 bg-white justify-center items-center p-6">
                <Text className="text-2xl font-bold text-gray-900">
                    Post not found
                </Text>

                <Text className="text-gray-500 mt-2 text-center">
                    This post may have been deleted or is no longer available.
                </Text>

                <Pressable
                    onPress={() => router.back()}
                    className="bg-black rounded-full px-6 py-3 mt-6"
                >
                    <Text className="text-white font-semibold">
                        Go Back
                    </Text>
                </Pressable>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-white">

            {/* Header */}
            <View className="flex-row items-center px-5 py-4 border-b border-gray-100">
                <Pressable
                    onPress={() => router.back()}
                    className="mr-4"
                >
                    <Text className="text-2xl text-black">
                        ‹
                    </Text>
                </Pressable>

                <Text className="text-xl font-bold text-black">
                    Post Details
                </Text>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 35 }}
            >

                {/* Post Author */}
                <View className="flex-row items-center px-5 py-4">
                    <View className="w-11 h-11 rounded-full bg-gray-200 items-center justify-center">
                        <Text className="text-black font-bold text-lg">
                            {(post.user?.name || 'U').charAt(0).toUpperCase()}
                        </Text>
                    </View>

                    <View className="ml-3 flex-1">
                        <Text className="font-bold text-gray-900">
                            {post.user?.name || 'User'}
                        </Text>

                        <Text className="text-xs text-gray-500">
                            {isOwner ? 'Your post' : 'Community post'}
                        </Text>
                    </View>

                    <Text className="text-gray-400 text-xl">
                        •••
                    </Text>
                </View>

                {/* Post Image */}
                {post.image ? (
                    <Image
                        source={{
                            uri: `${process.env.EXPO_PUBLIC_API_URL}/storage/${post.image}`,
                        }}
                        className="w-full h-80 bg-gray-100"
                        resizeMode="cover"
                    />
                ) : (
                    <View className="w-full h-64 bg-gray-100 items-center justify-center">
                        <Text className="text-gray-400">
                            No image available
                        </Text>
                    </View>
                )}

                {/* Post Content */}
                <View className="px-5 pt-5">

                    <Text className="text-xl font-bold text-gray-900">
                        {post.title}
                    </Text>

                    <Text className="text-base text-gray-600 leading-7 mt-3">
                        {post.description}
                    </Text>

                    <View className="border-b border-gray-100 mt-6 mb-5" />

                    {/* Owner Actions */}
                    {isOwner && (
                        <View className="gap-3">

                            <Text className="text-sm font-semibold text-gray-500 mb-1">
                                MANAGE YOUR POST
                            </Text>

                            <Pressable
                                onPress={handleEdit}
                                className="bg-black rounded-xl py-4 items-center"
                            >
                                <Text className="text-white font-bold">
                                    Edit Post
                                </Text>
                            </Pressable>

                            <Pressable
                                onPress={handleDelete}
                                disabled={deleting}
                                className={`border border-red-500 rounded-xl py-4 items-center ${
                                    deleting ? 'opacity-50' : ''
                                }`}
                            >
                                <Text className="text-red-500 font-bold">
                                    {deleting ? 'Deleting...' : 'Delete Post'}
                                </Text>
                            </Pressable>

                        </View>
                    )}
                </View>
            </ScrollView>
        </View>
    );
}
