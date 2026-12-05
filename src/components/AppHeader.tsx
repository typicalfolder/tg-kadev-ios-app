import React from 'react';
import { View, Pressable, StyleSheet, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { BrandLogo } from '@/components/icons/BrandLogo';
import { Colors } from '@/theme/colors';

export const AppHeader: React.FC = () => {
    const insets = useSafeAreaInsets();
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

    return (
        <View
            style={[
                styles.root,
                {
                    paddingTop: Math.max(insets.top, 10),
                    backgroundColor: theme.bgPrimary,
                    borderBottomColor: theme.border,
                },
            ]}
        >
            <View style={styles.inner}>
                <Pressable
                    onPress={() => router.replace('/')}
                    style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                >
                    <BrandLogo height={22} color={theme.textPrimary} />
                </Pressable>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    root: {
        paddingBottom: 10,
        paddingHorizontal: 16,
        borderBottomWidth: StyleSheet.hairlineWidth,
    },
    inner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
});
