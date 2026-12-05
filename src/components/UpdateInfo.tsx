import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { Colors } from '@/theme/colors';

interface UpdateInfoProps {
    lastUpdated: string | null;
    timeLeft: { minutes: number; seconds: number } | null;
}

export const UpdateInfo: React.FC<UpdateInfoProps> = ({ lastUpdated, timeLeft }) => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

    const formatted = lastUpdated ? new Date(lastUpdated).toLocaleString() : 'неизвестно';

    return (
        <View style={styles.root}>
            {lastUpdated && (
                <Text style={[styles.text, { color: theme.textLight }]}>
                    Обновлено: {formatted}
                </Text>
            )}
            {timeLeft ? (
                <Text style={[styles.timer, { color: theme.timer }]}>
                    След. обновление через: {timeLeft.minutes}м {timeLeft.seconds}с
                </Text>
            ) : lastUpdated ? (
                <Text style={[styles.timer, { color: theme.timer }]}>
                    Новых прокси пока не поставлялось
                </Text>
            ) : (
                <Text style={[styles.timer, { color: theme.timer }]}>
                    Данные не загружены
                </Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    root: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 6,
        paddingHorizontal: 10,
        gap: 4,
    },
    text: {
        fontSize: 12,
        textAlign: 'center',
    },
    timer: {
        fontSize: 12,
        fontWeight: '600',
        textAlign: 'center',
    },
});
