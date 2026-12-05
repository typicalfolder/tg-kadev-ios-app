import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet, useColorScheme } from 'react-native';
import { Colors } from '@/theme/colors';

export const Loading: React.FC = () => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

    return (
        <View style={[styles.root, { backgroundColor: theme.bgPrimary }]}>
            <ActivityIndicator size="small" color={theme.primary} />
            <Text style={[styles.text, { color: theme.textPrimary }]}>Загрузка</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    root: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    text: {
        fontSize: 15,
        fontWeight: '500',
    },
});

