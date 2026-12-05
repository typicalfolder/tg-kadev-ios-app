import React from 'react';
import { useColorScheme } from 'react-native';
import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { AppHeader } from '@/components/AppHeader';
import { Colors } from '@/theme/colors';

export default function TabsLayout() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

    return (
        <Tabs
            screenOptions={{
                header: () => <AppHeader />,
                tabBarActiveTintColor: theme.primary,
                tabBarInactiveTintColor: theme.textSecondary,
                tabBarStyle: {
                    backgroundColor: theme.bgPrimary,
                    borderTopColor: theme.border,
                    borderTopWidth: 1,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '500',
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Главная',
                    tabBarIcon: ({ color, size }) => (
                        <FontAwesome name="home" size={size} color={color as string} />
                    ),
                }}
            />
            <Tabs.Screen
                name="history"
                options={{
                    title: 'История',
                    tabBarIcon: ({ color, size }) => (
                        <FontAwesome name="history" size={size} color={color as string} />
                    ),
                }}
            />
            <Tabs.Screen
                name="about"
                options={{
                    title: 'О проекте',
                    tabBarIcon: ({ color, size }) => (
                        <FontAwesome name="info-circle" size={size} color={color as string} />
                    ),
                }}
            />
        </Tabs>
    );
}
