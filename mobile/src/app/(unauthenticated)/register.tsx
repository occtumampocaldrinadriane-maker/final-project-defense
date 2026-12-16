import axios from '@/api/axios';
import { useAuth } from '@/contexts/auth-context';
import Button from '@/src/components/button';
import Input from '@/src/components/input';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, View, Text } from 'react-native';

export default function Register() {
    const { refreshUser } = useAuth();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [password_confirmation, setPasswordConfirmation] = useState('');
    const [error, setError] = useState<any>({});
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        setError({});

        if (!name.trim() || !email.trim() || !password || !password_confirmation) {
            Alert.alert('Missing Information', 'Please complete all fields.');
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post('/register', {
                name: name.trim(),
                email: email.trim(),
                password,
                password_confirmation,
            });

            await AsyncStorage.setItem('token', response.data.token);

            // Retrieve the newly registered user's information.
            await refreshUser();

            Alert.alert('Success', 'Account created successfully!', [
                {
                    text: 'OK',
                    onPress: () => router.replace('/home'),
                },
            ]);
        } catch (err: any) {
            if (err.response?.data?.errors) {
                setError(err.response.data.errors);
            } else {
                Alert.alert(
                    'Registration Failed',
                    err.response?.data?.message ||
                    err.message ||
                    'Unable to connect to the server. Please check your connection.'
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <View className="p-6 gap-4">
            <View>
                <Input label="Name" value={name} onChangeText={setName} />
                {error?.name && (
                    <Text className="text-red-500">{error.name[0]}</Text>
                )}
            </View>

            <View>
                <Input label="Email" value={email} onChangeText={setEmail} />
                {error?.email && (
                    <Text className="text-red-500">{error.email[0]}</Text>
                )}
            </View>

            <View>
                <Input
                    label="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={true}
                />
                {error?.password && (
                    <Text className="text-red-500">{error.password[0]}</Text>
                )}
            </View>

            <View>
                <Input
                    label="Confirm Password"
                    value={password_confirmation}
                    onChangeText={setPasswordConfirmation}
                    secureTextEntry={true}
                />
                {error?.password_confirmation && (
                    <Text className="text-red-500">
                        {error.password_confirmation[0]}
                    </Text>
                )}
            </View>

            <Button
                label={loading ? 'Registering...' : 'Register'}
                onPress={handleRegister}
                disabled={loading}
            />
        </View>
    );
}