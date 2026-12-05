import React, { useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ProxyProvider } from '@/contexts/proxy';
import { UpdateModal } from '@/components/UpdateModal';
import { APP_VERSION } from '@/constants';
import { Colors } from '@/theme/colors';

export default function RootLayout() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
    const [showUpdate, setShowUpdate] = useState(false);

    useEffect(() => {
        const checkVersion = async () => {
            try {
                const savedVersion = await AsyncStorage.getItem('appVersion');
                if (savedVersion !== APP_VERSION) {
                    setShowUpdate(true);
                }
            } catch (err) {
                console.warn('Ошибка проверки версии:', err);
            }
        };
        checkVersion();
    }, []);

    const handleCloseUpdate = async () => {
        try {
            await AsyncStorage.setItem('appVersion', APP_VERSION);
        } catch (err) {
            console.warn('Ошибка сохранения версии:', err);
        }
        setShowUpdate(false);
    };

    return (
        <SafeAreaProvider>
            <ProxyProvider>
                <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
                <Stack
                    screenOptions={{
                        headerShown: false,
                        contentStyle: { backgroundColor: theme.bgPrimary },
                    }}
                >
                    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                </Stack>
                <UpdateModal visible={showUpdate} onClose={handleCloseUpdate} />
            </ProxyProvider>
        </SafeAreaProvider>
    );
}
