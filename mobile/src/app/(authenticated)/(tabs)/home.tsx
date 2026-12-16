import axios from "@/api/axios";
import Button from "@/src/components/button";
import Card from "@/src/components/card";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    Text,
    View,
} from "react-native";

type PostProps = {
    id: number;
    title: string;
    description: string;
    image: string | null;
};

export default function Home() {
    const [posts, setPosts] = useState<PostProps[]>([]);
    const [loading, setLoading] = useState(false);

    const getPost = async () => {
        setLoading(true);

        try {
            const { data } = await axios.get("/post");
            setPosts(data?.posts || []);
        } catch (error: any) {
            console.log(
                "FAILED TO FETCH POSTS:",
                error.response?.data || error.message
            );
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            getPost();
        }, [])
    );

    return (
        <View className="flex-1 bg-white">

            {/* Header */}
            <View className="px-5 pt-5 pb-4 border-b border-gray-100 flex-row items-center justify-between">
                <View>
                    <Text className="text-2xl font-bold text-black">
                        Moments
                    </Text>

                    <Text className="text-xs text-gray-500 mt-1">
                        Share your everyday moments.
                    </Text>
                </View>

                <Pressable
                    onPress={() => router.push("/posts/create")}
                    className="bg-black rounded-full px-5 py-3"
                >
                    <Text className="text-white font-semibold text-sm">
                        + Create
                    </Text>
                </Pressable>
            </View>

            {/* Feed */}
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ padding: 16, paddingBottom: 30 }}
            >
                <Text className="text-lg font-bold text-gray-900 mb-4">
                    Your Feed
                </Text>

                {loading ? (
                    <View className="py-16 items-center">
                        <ActivityIndicator size="large" color="#000000" />
                        <Text className="text-gray-500 mt-3">
                            Loading posts...
                        </Text>
                    </View>
                ) : posts.length > 0 ? (
                    <View className="gap-4">
                        {posts.map((post) => (
                            <Pressable
                                key={post.id}
                                onPress={() =>
                                    router.push({
                                        pathname: "/posts/[id]",
                                        params: { id: post.id },
                                    })
                                }
                            >
                                <Card
                                    title={post.title}
                                    description={post.description}
                                    image={
                                        post.image
                                            ? `${process.env.EXPO_PUBLIC_API_URL}/storage/${post.image}`
                                            : ""
                                    }
                                />
                            </Pressable>
                        ))}
                    </View>
                ) : (
                    <View className="items-center justify-center py-20 px-6">
                        <Text className="text-5xl mb-4">
                            ✨
                        </Text>

                        <Text className="text-lg font-bold text-gray-900">
                            No posts yet
                        </Text>

                        <Text className="text-sm text-gray-500 text-center mt-2 mb-5">
                            Your feed is waiting. Create your first post and
                            share a moment!
                        </Text>

                        <Pressable
                            onPress={() => router.push("/posts/create")}
                            className="bg-black rounded-full px-6 py-3"
                        >
                            <Text className="text-white font-semibold">
                                Create your first post
                            </Text>
                        </Pressable>
                    </View>
                )}
            </ScrollView>
        </View>
    );
}
