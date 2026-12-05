import React from 'react';
import {
    View,
    Text,
    Image,
    ScrollView,
    Pressable,
    StyleSheet,
    useColorScheme,
    Linking,
    Platform,
    Alert,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Colors } from '@/theme/colors';

const VERSION = '2.1.0';
const LOGO_SOURCE = require('../../../assets/icon.png');

interface ProjectItem {
    id: string;
    name: string;
    desc: string;
    icon: keyof typeof FontAwesome.glyphMap;
    accentColor: string;
    url?: string;
}

const PROJECT_LIST: ProjectItem[] = [
    {
        id: 'oa',
        name: 'TypicalFolder // OA [CA]',
        desc: 'Авторский новостной канал',
        icon: 'newspaper-o',
        accentColor: '#0077ff',
        url: 'tg://resolve?domain=typicalfolder',
    }
];

export default function AboutScreen() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const theme = Colors[isDark ? 'dark' : 'light'];

    const triggerHaptic = () => {
        if (Platform.OS !== 'web') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => { });
        }
    };

    const openUrl = async (url?: string) => {
        if (!url) return;
        triggerHaptic();
        try {
            await Linking.openURL(url);
        } catch {
            if (url.startsWith('tg://')) {
                Alert.alert('Ошибка', 'Не удалось открыть Telegram. Проверьте, установлено ли приложение.');
            }
        }
    };

    return (
        <ScrollView
            style={[
                styles.container,
                { backgroundColor: isDark ? theme.bgPrimary : theme.bgSecondary },
            ]}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            {/* Hero Section */}
            <View style={styles.heroSection}>
                <View
                    style={[
                        styles.logoShadowWrapper,
                        {
                            shadowColor: '#000',
                            backgroundColor: theme.bgPrimary,
                        },
                    ]}
                >
                    <Image source={LOGO_SOURCE} style={styles.heroLogo} />
                </View>

                <View style={styles.titleRow}>
                    <Text style={[styles.appName, { color: theme.textPrimary }]}>
                        tg.kadev
                    </Text>
                    <View
                        style={[
                            styles.versionBadge,
                            {
                                backgroundColor: isDark
                                    ? 'rgba(82, 158, 244, 0.16)'
                                    : 'rgba(0, 119, 255, 0.1)',
                            },
                        ]}
                    >
                        <Text style={[styles.versionText, { color: theme.timer }]}>
                            v{VERSION}
                        </Text>
                    </View>
                </View>

                <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                    Быстрый доступ к публичным прокси-конфигурациям для Telegram из открытых источников
                </Text>
            </View>

            {/* Primary CTA */}
            <Pressable
                onPress={() => openUrl('tg://resolve?domain=typicalfolder')}
                style={({ pressed }) => [
                    styles.primaryCta,
                    {
                        backgroundColor: isDark ? '#2b2d30' : '#0077ff',
                        opacity: pressed ? 0.88 : 1,
                        transform: [{ scale: pressed ? 0.99 : 1 }],
                    },
                ]}
            >
                <FontAwesome name="paper-plane" size={16} color="#ffffff" />
                <Text style={styles.primaryCtaText}>Новости проекта в Telegram</Text>
            </Pressable>

            {/* Section: О сервисе */}
            <View style={styles.sectionBlock}>
                <Text style={[styles.sectionHeader, { color: theme.textSecondary }]}>
                    О СЕРВИСЕ
                </Text>
                <View
                    style={[
                        styles.groupedCard,
                        {
                            backgroundColor: isDark ? theme.bgSecondary : theme.bgPrimary,
                            borderColor: theme.border,
                        },
                    ]}
                >
                    <View style={styles.cell}>
                        <View style={styles.cellLeft}>
                            <View style={[styles.cellIconBox, { backgroundColor: '#5856d6' }]}>
                                <FontAwesome name="code" size={14} color="#ffffff" />
                            </View>
                            <Text style={[styles.cellLabel, { color: theme.textPrimary }]}>
                                Разработчик
                            </Text>
                        </View>
                        <Text style={[styles.cellValue, { color: theme.textSecondary }]}>
                            TypicalFolder // kadev
                        </Text>
                    </View>

                    <View style={[styles.separator, { backgroundColor: theme.border }]} />

                    <Pressable
                        onPress={() => openUrl('https://kaurcev.dev')}
                        style={({ pressed }) => [
                            styles.cell,
                            {
                                backgroundColor: pressed
                                    ? isDark
                                        ? theme.bgTertiary
                                        : theme.bgSecondary
                                    : 'transparent',
                            },
                        ]}
                    >
                        <View style={styles.cellLeft}>
                            <View style={[styles.cellIconBox, { backgroundColor: '#0077ff' }]}>
                                <FontAwesome name="globe" size={14} color="#ffffff" />
                            </View>
                            <Text style={[styles.cellLabel, { color: theme.textPrimary }]}>
                                Портфолио и CV
                            </Text>
                        </View>
                        <View style={styles.cellRight}>
                            <Text style={[styles.cellValueLink, { color: theme.timer }]}>
                                kaurcev.dev
                            </Text>
                            <FontAwesome
                                name="chevron-right"
                                size={12}
                                color={theme.textLight}
                            />
                        </View>
                    </Pressable>

                    <View style={[styles.separator, { backgroundColor: theme.border }]} />

                    <View style={styles.cell}>
                        <View style={styles.cellLeft}>
                            <View style={[styles.cellIconBox, { backgroundColor: '#34c759' }]}>
                                <FontAwesome name="shield" size={14} color="#ffffff" />
                            </View>
                            <Text style={[styles.cellLabel, { color: theme.textPrimary }]}>
                                Конфигурации
                            </Text>
                        </View>
                        <Text style={[styles.cellValue, { color: theme.textSecondary }]}>
                            Открытые источники
                        </Text>
                    </View>
                </View>
            </View>

            {/* Section: Экосистема / Прочие проекты */}
            <View style={styles.sectionBlock}>
                <Text style={[styles.sectionHeader, { color: theme.textSecondary }]}>
                    ЭКОСИСТЕМА KADEV
                </Text>
                <View
                    style={[
                        styles.groupedCard,
                        {
                            backgroundColor: isDark ? theme.bgSecondary : theme.bgPrimary,
                            borderColor: theme.border,
                        },
                    ]}
                >
                    {PROJECT_LIST.map((project, index) => {
                        const isClickable = Boolean(project.url);
                        const isLast = index === PROJECT_LIST.length - 1;

                        return (
                            <React.Fragment key={project.id}>
                                <Pressable
                                    disabled={!isClickable}
                                    onPress={() => openUrl(project.url)}
                                    style={({ pressed }) => [
                                        styles.projectCell,
                                        {
                                            backgroundColor:
                                                pressed && isClickable
                                                    ? isDark
                                                        ? theme.bgTertiary
                                                        : theme.bgSecondary
                                                    : 'transparent',
                                        },
                                    ]}
                                >
                                    <View
                                        style={[
                                            styles.projectBadge,
                                            { backgroundColor: `${project.accentColor}1F` },
                                        ]}
                                    >
                                        <FontAwesome
                                            name={project.icon}
                                            size={18}
                                            color={project.accentColor}
                                        />
                                    </View>

                                    <View style={styles.projectInfo}>
                                        <Text
                                            style={[styles.projectTitle, { color: theme.textPrimary }]}
                                            numberOfLines={1}
                                        >
                                            {project.name}
                                        </Text>
                                        <Text
                                            style={[
                                                styles.projectSubtitle,
                                                { color: theme.textSecondary },
                                            ]}
                                            numberOfLines={2}
                                        >
                                            {project.desc}
                                        </Text>
                                    </View>

                                    {isClickable && (
                                        <FontAwesome
                                            name="chevron-right"
                                            size={12}
                                            color={theme.textLight}
                                        />
                                    )}
                                </Pressable>

                                {!isLast && (
                                    <View
                                        style={[
                                            styles.separatorWithIndent,
                                            { backgroundColor: theme.border },
                                        ]}
                                    />
                                )}
                            </React.Fragment>
                        );
                    })}
                </View>
            </View>

            {/* Footer note */}
            <Text style={[styles.footerNote, { color: theme.textLight }]}>
                tg.kadev • Сделано для стабильного доступа к Telegram
            </Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        paddingHorizontal: 16,
        paddingTop: 24,
        paddingBottom: 36,
        gap: 20,
    },
    heroSection: {
        alignItems: 'center',
        gap: 10,
        paddingHorizontal: 8,
    },
    logoShadowWrapper: {
        borderRadius: 26,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.14,
        shadowRadius: 16,
        elevation: 6,
        marginBottom: 4,
    },
    heroLogo: {
        width: 96,
        height: 96,
        borderRadius: 26,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    appName: {
        fontSize: 24,
        fontWeight: '700',
        letterSpacing: -0.4,
    },
    versionBadge: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 999,
    },
    versionText: {
        fontSize: 12,
        fontWeight: '700',
    },
    subtitle: {
        fontSize: 14,
        lineHeight: 20,
        textAlign: 'center',
        maxWidth: 320,
    },
    primaryCta: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 14,
    },
    primaryCtaText: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '600',
    },
    sectionBlock: {
        gap: 8,
    },
    sectionHeader: {
        fontSize: 12,
        fontWeight: '600',
        letterSpacing: 0.6,
        marginLeft: 12,
    },
    groupedCard: {
        borderRadius: 16,
        borderWidth: StyleSheet.hairlineWidth,
        overflow: 'hidden',
    },
    cell: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 13,
        paddingHorizontal: 14,
        gap: 12,
    },
    cellLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    cellIconBox: {
        width: 28,
        height: 28,
        borderRadius: 7,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cellLabel: {
        fontSize: 15,
        fontWeight: '500',
    },
    cellRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    cellValue: {
        fontSize: 14,
    },
    cellValueLink: {
        fontSize: 14,
        fontWeight: '600',
    },
    separator: {
        height: StyleSheet.hairlineWidth,
        marginLeft: 54,
    },
    projectCell: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 14,
        gap: 12,
    },
    projectBadge: {
        width: 42,
        height: 42,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    projectInfo: {
        flex: 1,
        gap: 2,
    },
    projectTitle: {
        fontSize: 15,
        fontWeight: '600',
    },
    projectSubtitle: {
        fontSize: 13,
        lineHeight: 18,
    },
    separatorWithIndent: {
        height: StyleSheet.hairlineWidth,
        marginLeft: 68,
    },
    footerNote: {
        fontSize: 12,
        textAlign: 'center',
        marginTop: 4,
    },
});
