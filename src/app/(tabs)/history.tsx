import React from 'react';
import { ScrollView, StyleSheet, useColorScheme } from 'react-native';
import { router } from 'expo-router';
import { useProxy, type Proxy } from '@/contexts/proxy';
import { HistoryList } from '@/components/HistoryList';
import { UpdateInfo } from '@/components/UpdateInfo';
import { Colors } from '@/theme/colors';

export default function HistoryScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

    const {
        history,
        lastUpdated,
        timeLeft,
        allViewed,
        selectProxy,
        currentProxy,
    } = useProxy();

    const handleSelectProxy = (proxy: Proxy) => {
        selectProxy(proxy);
        router.navigate('/');
    };

    return (
        <ScrollView
            style={[styles.container, { backgroundColor: theme.bgPrimary }]}
            contentContainerStyle={styles.content}
        >
            <HistoryList
                history={history}
                allViewed={allViewed}
                onSelect={handleSelectProxy}
                currentProxy={currentProxy}
            />
            <UpdateInfo lastUpdated={lastUpdated} timeLeft={timeLeft} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        paddingHorizontal: 16,
        paddingVertical: 16,
        gap: 16,
    },
});

