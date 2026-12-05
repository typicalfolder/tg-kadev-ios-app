import React from 'react';
import {
    Modal,
    View,
    Text,
    Pressable,
    StyleSheet,
    useColorScheme,
} from 'react-native';
import { APP_VERSION } from '@/constants';
import { Colors } from '@/theme/colors';

interface UpdateModalProps {
    visible: boolean;
    onClose: () => void;
}

export const UpdateModal: React.FC<UpdateModalProps> = ({ visible, onClose }) => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <Pressable style={styles.overlay} onPress={onClose}>
                <Pressable
                    style={[
                        styles.modal,
                        { backgroundColor: theme.bgPrimary, shadowColor: '#000' },
                    ]}
                    onPress={(e) => e.stopPropagation()}
                >
                    <Text style={[styles.mini, { color: theme.textLight }]}>
                        Версия v{APP_VERSION}
                    </Text>
                    <Text style={[styles.title, { color: theme.textPrimary }]}>
                        Новости
                    </Text>

                    <View style={styles.content}>
                        <Text style={[styles.paragraph, { color: theme.textPrimary }]}>
                            Вышло обновление приложения. С его помощью можно быстро получить рабочие настройки для Telegram.
                        </Text>
                        <Text style={[styles.paragraph, { color: theme.textPrimary }]}>
                            Проект переехал на собственную систему контроля версий и получил настроенный CI/CD, что ускорит выпуск обновлений и повысит стабильность работы.
                        </Text>
                        <Text style={[styles.paragraph, { color: theme.textPrimary }]}>
                            Данные обновления не затронут нынешнее рабочее решение.
                        </Text>
                    </View>

                    <Pressable
                        onPress={onClose}
                        style={({ pressed }) => [
                            styles.btn,
                            {
                                backgroundColor: theme.primary,
                                opacity: pressed ? 0.85 : 1,
                            },
                        ]}
                    >
                        <Text style={[styles.btnText, { color: theme.white }]}>
                            Ясно, закрыть
                        </Text>
                    </Pressable>
                </Pressable>
            </Pressable>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    modal: {
        borderRadius: 12,
        padding: 24,
        maxWidth: 420,
        width: '100%',
        elevation: 6,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
    },
    mini: {
        fontSize: 12,
        marginBottom: 4,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        marginBottom: 12,
    },
    content: {
        gap: 10,
        marginBottom: 20,
    },
    paragraph: {
        fontSize: 15,
        lineHeight: 21,
    },
    btn: {
        width: '100%',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnText: {
        fontSize: 15,
        fontWeight: '600',
    },
});
