import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    Pressable,
    StyleSheet,
    useColorScheme,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Colors } from '@/theme/colors';
import type { Proxy } from '@/contexts/proxy';

interface HistoryListProps {
    history: Proxy[];
    allViewed: boolean;
    onSelect: (proxy: Proxy) => void;
    currentProxy?: Proxy | null;
}

export const HistoryList: React.FC<HistoryListProps> = ({
    history,
    allViewed,
    onSelect,
    currentProxy,
}) => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

    const [currentPage, setCurrentPage] = useState(1);
    const perPage = 6;
    const totalPages = Math.max(1, Math.ceil(history.length / perPage));

    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [totalPages, currentPage]);

    const reversed = [...history].reverse();
    const start = (currentPage - 1) * perPage;
    const visible = reversed.slice(start, start + perPage);

    const goToPrev = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };

    const goToNext = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    return (
        <View style={styles.root}>
            <Text style={[styles.heading, { color: theme.textSecondary }]}>
                НЕДАВНИЕ
            </Text>

            {allViewed && (
                <View style={[styles.warn, { backgroundColor: theme.warningBg }]}>
                    <Text style={[styles.warnTitle, { color: theme.warningText }]}>
                        Все прокси перебраны
                    </Text>
                    <Text style={[styles.warnText, { color: theme.warningText }]}>
                        Вы просмотрели все доступные конфигурации. Попробуйте обновить список позже.
                    </Text>
                </View>
            )}

            {history.length === 0 ? (
                <View style={[styles.emptyBox, { backgroundColor: theme.bgSecondary }]}>
                    <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
                        История пока пуста. Подберите первый прокси на главной вкладке.
                    </Text>
                </View>
            ) : (
                <View style={styles.list}>
                    {visible.map((proxy, idx) => {
                        const isActive = currentProxy?.url === proxy.url;
                        const safeRating = proxy?.rating ?? 0;
                        const safeVotes = proxy?.votes ?? 0;

                        return (
                            <Pressable
                                key={`${proxy.url}-${idx}`}
                                onPress={() => onSelect(proxy)}
                                style={({ pressed }) => [
                                    styles.item,
                                    {
                                        backgroundColor: isActive ? theme.bgTertiary : theme.bgSecondary,
                                        opacity: pressed ? 0.8 : 1,
                                    },
                                ]}
                            >
                                <View style={styles.nameRow}>
                                    <FontAwesome
                                        name="server"
                                        size={14}
                                        color={isActive ? theme.timer : theme.textPrimary}
                                    />
                                    <Text
                                        style={[
                                            styles.name,
                                            { color: isActive ? theme.timer : theme.textPrimary },
                                        ]}
                                        numberOfLines={1}
                                    >
                                        {proxy.name || 'Без названия'}
                                    </Text>
                                </View>

                                <View style={styles.ratingRow}>
                                    <FontAwesome
                                        name="star-o"
                                        size={13}
                                        color={isActive ? theme.timer : theme.textSecondary}
                                    />
                                    <Text
                                        style={[
                                            styles.rating,
                                            { color: isActive ? theme.timer : theme.textSecondary },
                                        ]}
                                    >
                                        {safeRating.toFixed(1)} ({safeVotes})
                                    </Text>
                                </View>
                            </Pressable>
                        );
                    })}
                </View>
            )}

            {history.length > perPage && (
                <View style={styles.pagination}>
                    <Pressable
                        onPress={goToPrev}
                        disabled={currentPage === 1}
                        style={({ pressed }) => [
                            styles.pageBtn,
                            {
                                borderColor: theme.border,
                                opacity: currentPage === 1 ? 0.3 : pressed ? 0.7 : 1,
                            },
                        ]}
                    >
                        <Text style={[styles.pageBtnText, { color: theme.textPrimary }]}>‹</Text>
                    </Pressable>

                    <Text style={[styles.paginationText, { color: theme.textSecondary }]}>
                        {currentPage} из {totalPages}
                    </Text>

                    <Pressable
                        onPress={goToNext}
                        disabled={currentPage === totalPages}
                        style={({ pressed }) => [
                            styles.pageBtn,
                            {
                                borderColor: theme.border,
                                opacity: currentPage === totalPages ? 0.3 : pressed ? 0.7 : 1,
                            },
                        ]}
                    >
                        <Text style={[styles.pageBtnText, { color: theme.textPrimary }]}>›</Text>
                    </Pressable>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    root: {
        width: '100%',
        gap: 10,
    },
    heading: {
        fontSize: 13,
        fontWeight: '600',
        letterSpacing: 0.4,
        marginLeft: 4,
    },
    warn: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 10,
        gap: 4,
    },
    warnTitle: {
        fontSize: 14,
        fontWeight: '700',
    },
    warnText: {
        fontSize: 13,
        lineHeight: 18,
    },
    emptyBox: {
        padding: 20,
        borderRadius: 8,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 14,
        textAlign: 'center',
        lineHeight: 20,
    },
    list: {
        gap: 8,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: 8,
        gap: 12,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        flex: 1,
    },
    name: {
        fontSize: 15,
        fontWeight: '500',
        flex: 1,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    rating: {
        fontSize: 13,
    },
    pagination: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 6,
        gap: 12,
    },
    pageBtn: {
        flex: 1,
        borderWidth: 1,
        borderRadius: 8,
        paddingVertical: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    pageBtnText: {
        fontSize: 20,
        fontWeight: '500',
    },
    paginationText: {
        fontSize: 13,
        fontWeight: '500',
    },
});
