import { Image, Text, View } from 'react-native';

type Props = {
    title: string;
    description: string;
    image: string;
};

export default function Card({ title, description, image }: Props) {
    return (
        <View className="bg-white rounded-2xl overflow-hidden border border-gray-200 mb-2">

            {/* Post Image */}
            {image ? (
                <Image
                    source={{ uri: image }}
                    className="w-full h-64"
                    resizeMode="cover"
                />
            ) : (
                <View className="w-full h-64 bg-gray-100 items-center justify-center">
                    <Text className="text-gray-400 text-sm">
                        No image available
                    </Text>
                </View>
            )}

            {/* Post Information */}
            <View className="p-4 gap-2">

                <Text className="text-lg font-bold text-gray-900">
                    {title}
                </Text>

                <Text className="text-sm text-gray-600 leading-6">
                    {description}
                </Text>

            </View>
        </View>
    );
}