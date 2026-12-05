import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    Pressable,
    ActivityIndicator,
    StyleSheet,
    useColorScheme,
    Linking,
    Alert,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import QRCode from 'react-native-qrcode-svg';
import { FontAwesome } from '@expo/vector-icons';
import { TgIcon } from '@/components/icons/TgIcon';
import { Colors } from '@/theme/colors';
import type { Proxy, UserInfo } from '@/contexts/proxy';

interface ProxyCardProps {
    proxy: Proxy;
    onRate: (proxy: Proxy, delta: number) => Promise<void>;
    onNext: () => void;
    allViewed: boolean;
    onRefresh: () => void;
    userInfo: UserInfo | null;
    userInfoLoading: boolean;
}

export const ProxyCard: React.FC<ProxyCardProps> = ({
    proxy,
    onRate,
    onNext,
    allViewed,
    onRefresh,
    userInfo,
    userInfoLoading,
}) => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

    const [showQR, setShowQR] = useState(false);
    const [copied, setCopied] = useState(false);
    const [isRatingLoading, setIsRatingLoading] = useState(false);
    const [loadingDelta, setLoadingDelta] = useState<number | null>(null);
    const [isRefreshing, setIsRefreshing] = useState(false);

    const tgUrl = (() => {
        if (!proxy?.url) return '';
        if (proxy.url.startsWith('tg://')) return proxy.url;
        if (proxy.url.startsWith('https://t.me')) {
            return proxy.url.replace('https://t.me?', 'tg://proxy?');
        }
        try {
            const url = new URL(proxy.url);
            return `tg://proxy?${url.searchParams.toString()}`;
        } catch {
            return proxy.url;
        }
    })();

    useEffect(() => {
        if (copied) {
            const timer = setTimeout(() => setCopied(false), 2500);
            return () => clearTimeout(timer);
        }
    }, [copied]);

    const handleCopy = async () => {
        if (!tgUrl) return;
        await Clipboard.setStringAsync(tgUrl);
        setCopied(true);
    };

    const handleOpenTelegram = async () => {
        if (!tgUrl) return;
        try {
            const supported = await Linking.canOpenURL(tgUrl);
            if (supported) {
                await Linking.openURL(tgUrl);
            } else {
                // Фоллбэк на веб-ссылку https://t.me?... если клиент не зарегистрирован
                const fallbackUrl = tgUrl.replace('tg://proxy?', 'https://t.me?');
                await Linking.openURL(fallbackUrl);
            }
        } catch {
            Alert.alert('Ошибка', 'Не удалось открыть Telegram. Проверьте, установлено ли приложение.');
        }
    };

    const handleRateClick = async (delta: number) => {
        if (isRatingLoading) return;
        setIsRatingLoading(true);
        setLoadingDelta(delta);
        try {
            await onRate(proxy, delta);
        } finally {
            setIsRatingLoading(false);
            setLoadingDelta(null);
        }
    };

    const handleRefresh = async () => {
        if (isRefreshing) return;
        setIsRefreshing(true);
        try {
            await onRefresh();
        } finally {
            setIsRefreshing(false);
        }
    };

    const toggleQR = () => setShowQR((prev) => !prev);

    const userInfoString = (() => {
        if (userInfoLoading) return 'Загрузка данных о сети...';
        if (!userInfo) return 'Информация о сети недоступна';
        const parts: string[] = [];
        if (userInfo.ip) parts.push(userInfo.ip);
        if (userInfo.as_name) parts.push(userInfo.as_name);
        let location = '';
        if (userInfo.region_name) location += userInfo.region_name;
        if (userInfo.country_name) {
            if (location) location += ` (${userInfo.country_name})`;
            else location = userInfo.country_name;
        }
        if (location) parts.push(location);
        return parts.length > 0 ? parts.join(' | ') : 'Информация о сети недоступна';
    })();

    const safeRating = proxy?.rating ?? 0;
    const safeVotes = proxy?.votes ?? 0;

    return (
        <View style={styles.root}>
            {copied && (
                <View style={[styles.toast, { backgroundColor: theme.primary }]}>
                    <Text style={[styles.toastText, { color: theme.white }]}>
                        Ссылка скопирована!
                    </Text>
                </View>
            )}

            <Pressable onPress={toggleQR} style={styles.logoContainer}>
                {!showQR ? (
                    <TgIcon size={120} color={theme.textPrimary} />
                ) : (
                    <View style={styles.qrContainer}>
                        <QRCode
                            value={tgUrl || 'tg://proxy'}
                            size={220}
                            ecl="H"
                            backgroundColor="#ffffff"
                            color="#000000"
                        />
                    </View>
                )}
            </Pressable>

            <View style={styles.info}>
                <View style={styles.nameRating}>
                    <Text
                        style={[styles.proxyName, { color: theme.textPrimary }]}
                        numberOfLines={1}
                    >
                        {proxy?.name || 'Без названия'}
                    </Text>

                    <View style={styles.ratingBlock}>
                        <Text style={[styles.ratingValue, { color: theme.textPrimary }]}>
                            {safeRating.toFixed(1)}
                        </Text>
                        <Text style={[styles.votesCount, { color: theme.textSecondary }]}>
                            ({safeVotes})
                        </Text>

                        <Pressable
                            onPress={() => handleRateClick(1)}
                            disabled={isRatingLoading && loadingDelta !== 1}
                            style={({ pressed }) => [
                                styles.rateBtn,
                                {
                                    backgroundColor: theme.rateUpBg,
                                    opacity: isRatingLoading && loadingDelta !== 1 ? 0.5 : pressed ? 0.7 : 1,
                                },
                            ]}
                        >
                            {isRatingLoading && loadingDelta === 1 ? (
                                <ActivityIndicator size="small" color={theme.rateUpText} />
                            ) : (
                                <FontAwesome name="thumbs-up" size={15} color={theme.rateUpText} />
                            )}
                        </Pressable>

                        <Pressable
                            onPress={() => handleRateClick(-1)}
                            disabled={isRatingLoading && loadingDelta !== -1}
                            style={({ pressed }) => [
                                styles.rateBtn,
                                {
                                    backgroundColor: theme.rateDownBg,
                                    opacity: isRatingLoading && loadingDelta !== -1 ? 0.5 : pressed ? 0.7 : 1,
                                },
                            ]}
                        >
                            {isRatingLoading && loadingDelta === -1 ? (
                                <ActivityIndicator size="small" color={theme.rateDownText} />
                            ) : (
                                <FontAwesome name="thumbs-down" size={15} color={theme.rateDownText} />
                            )}
                        </Pressable>
                    </View>
                </View>

                <Text style={[styles.description, { color: theme.textSecondary }]}>
                    {userInfoString}
                </Text>
            </View>

            <View style={styles.actions}>
                <View style={styles.btnRow}>
                    <Pressable
                        onPress={handleCopy}
                        accessibilityLabel="Копировать"
                        style={({ pressed }) => [
                            styles.btnIcon,
                            {
                                borderColor: theme.border,
                                backgroundColor: pressed ? theme.bgSecondary : 'transparent',
                            },
                        ]}
                    >
                        <FontAwesome name="files-o" size={16} color={theme.textPrimary} />
                    </Pressable>

                    <Pressable
                        onPress={handleOpenTelegram}
                        style={({ pressed }) => [
                            styles.btnPrimary,
                            {
                                backgroundColor: theme.primary,
                                borderColor: theme.primary,
                                opacity: pressed ? 0.85 : 1,
                            },
                        ]}
                    >
                        <Text style={[styles.btnPrimaryText, { color: theme.white }]}>
                            Подключить прокси
                        </Text>
                    </Pressable>

                    <Pressable
                        onPress={toggleQR}
                        accessibilityLabel="Показать QR-код"
                        style={({ pressed }) => [
                            styles.btnIcon,
                            {
                                borderColor: theme.border,
                                backgroundColor: pressed ? theme.bgSecondary : 'transparent',
                            },
                        ]}
                    >
                        <FontAwesome
                            name={showQR ? 'eye-slash' : 'qrcode'}
                            size={18}
                            color={theme.textPrimary}
                        />
                    </Pressable>
                </View>

                <View style={styles.btnRow}>
                    <Pressable
                        onPress={onNext}
                        disabled={allViewed}
                        style={({ pressed }) => [
                            styles.btnGhost,
                            {
                                borderColor: theme.border,
                                opacity: allViewed ? 0.5 : pressed ? 0.75 : 1,
                            },
                        ]}
                    >
                        <Text style={[styles.btnGhostText, { color: theme.textPrimary }]}>
                            {allViewed ? 'Все перебраны' : 'Выдать другой'}
                        </Text>
                    </Pressable>

                    {allViewed && (
                        <Pressable
                            onPress={handleRefresh}
                            disabled={isRefreshing}
                            style={({ pressed }) => [
                                styles.btnIcon,
                                {
                                    borderColor: theme.border,
                                    backgroundColor: pressed ? theme.bgSecondary : 'transparent',
                                    opacity: isRefreshing ? 0.6 : 1,
                                },
                            ]}
                        >
                            {isRefreshing ? (
                                <ActivityIndicator size="small" color={theme.textPrimary} />
                            ) : (
                                <FontAwesome name="refresh" size={16} color={theme.textPrimary} />
                            )}
                        </Pressable>
                    )}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    root: {
        width: '100%',
        gap: 14,
    },
    toast: {
        alignSelf: 'center',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
        marginBottom: 4,
    },
    toastText: {
        fontSize: 13,
        fontWeight: '600',
    },
    logoContainer: {
        height: 245,
        alignItems: 'center',
        justifyContent: 'center',
    },
    qrContainer: {
        backgroundColor: '#ffffff',
        padding: 10,
        borderRadius: 10,
    },
    info: {
        gap: 6,
    },
    nameRating: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8,
    },
    proxyName: {
        fontSize: 20,
        fontWeight: '700',
        flex: 1,
    },
    ratingBlock: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    ratingValue: {
        fontSize: 16,
        fontWeight: '600',
    },
    votesCount: {
        fontSize: 12,
    },
    rateBtn: {
        width: 38,
        height: 38,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
    },
    description: {
        fontSize: 13,
        lineHeight: 18,
    },
    actions: {
        gap: 8,
        marginTop: 4,
    },
    btnRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    btnIcon: {
        width: 44,
        height: 44,
        borderWidth: 1,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnPrimary: {
        flex: 1,
        height: 44,
        borderWidth: 1,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    btnPrimaryText: {
        fontSize: 14,
        fontWeight: '600',
    },
    btnGhost: {
        flex: 1,
        height: 44,
        borderWidth: 1,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    btnGhostText: {
        fontSize: 14,
        fontWeight: '500',
    },
});
