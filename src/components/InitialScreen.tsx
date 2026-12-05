import React from 'react';
import {
    View,
    Text,
    Pressable,
    ActivityIndicator,
    StyleSheet,
    useColorScheme,
} from 'react-native';
import { Colors } from '@/theme/colors';

interface InitialScreenProps {
    onFetch: () => void;
    loading: boolean;
}

export const InitialScreen: React.FC<InitialScreenProps> = ({ onFetch, loading }) => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

    return (
        <View style={styles.root}>
            <Text style={[styles.title, { color: theme.textPrimary }]}>
                Быстрое подключение
            </Text>
            <Text style={[styles.description, { color: theme.textSecondary }]}>
                Нажмите кнопку ниже, чтобы получить список доступных конфигураций прокси.
            </Text>
            <Pressable
                onPress={onFetch}
                disabled={loading}
                style={({ pressed }) => [
                    styles.button,
                    {
                        backgroundColor: theme.primary,
                        opacity: loading ? 0.6 : pressed ? 0.85 : 1,
                    },
                ]}
            >
                {loading ? (
                    <ActivityIndicator size="small" color={theme.white} />
                ) : (
                    <Text style={[styles.buttonText, { color: theme.white }]}>
                        Подобрать прокси
                    </Text>
                )}
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    root: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
        gap: 12,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        textAlign: 'center',
    },
    description: {
        fontSize: 14,
        textAlign: 'center',
        lineHeight: 20,
        maxWidth: 320,
    },
    button: {
        width: '100%',
        maxWidth: 340,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 4,
    },
    buttonText: {
        fontSize: 15,
        fontWeight: '600',
    },
});
