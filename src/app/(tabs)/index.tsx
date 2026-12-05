import React from 'react';
import {
    View,
    Text,
    ScrollView,
    Pressable,
    RefreshControl,
    StyleSheet,
    useColorScheme,
} from 'react-native';
import { useProxy } from '@/contexts/proxy';
import { Loading } from '@/components/Loading';
import { InitialScreen } from '@/components/InitialScreen';
import { ProxyCard } from '@/components/ProxyCard';
import { UpdateInfo } from '@/components/UpdateInfo';
import { Colors } from '@/theme/colors';

export default function HomeScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

    const {
        currentProxy,
        loading,
        error,
        fetchProxies,
        handleNextProxy,
        handleRate,
        allViewed,
        timeLeft,
        lastUpdated,
        userInfo,
        userInfoLoading,
        isInitialized,
    } = useProxy();

    if (loading && !isInitialized) {
        return <Loading />;
    }

    if (error) {
        return (
            <View style={[styles.centerBox, { backgroundColor: theme.bgPrimary }]}>
                <Text style={[styles.errorText, { color: theme.textSecondary }]}>
                    Ошибка: {error}
                </Text>
                <Pressable
                    onPress={fetchProxies}
                    style={({ pressed }) => [
                        styles.retryBtn,
                        {
                            backgroundColor: theme.primary,
                            opacity: pressed ? 0.85 : 1,
                        },
                    ]}
                >
                    <Text style={[styles.retryBtnText, { color: theme.white }]}>
                        Повторить
                    </Text>
                </Pressable>
            </View>
        );
    }

    if (!isInitialized || !currentProxy) {
        return (
            <View style={[styles.container, { backgroundColor: theme.bgPrimary }]}>
                <InitialScreen onFetch={fetchProxies} loading={loading} />
            </View>
        );
    }

    return (
        <ScrollView
            style={[styles.container, { backgroundColor: theme.bgPrimary }]}
            contentContainerStyle={styles.content}
            refreshControl={
                <RefreshControl
                    refreshing={loading}
                    onRefresh={fetchProxies}
                    tintColor={theme.primary}
                />
            }
        >
            <ProxyCard
                proxy={currentProxy}
                onRate={handleRate}
                onNext={handleNextProxy}
                allViewed={allViewed}
                onRefresh={fetchProxies}
                userInfo={userInfo}
                userInfoLoading={userInfoLoading}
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
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: 16,
        paddingVertical: 16,
        gap: 12,
    },
    centerBox: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        gap: 14,
    },
    errorText: {
        fontSize: 15,
        textAlign: 'center',
    },
    retryBtn: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    retryBtnText: {
        fontSize: 14,
        fontWeight: '600',
    },
});
