import { Feather } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type PasswordItemProps = {
    data: string;
    removePassword: () => void;
};

export function PasswordItem({ data, removePassword }: PasswordItemProps) {
    const [isVisible, setIsVisible] = useState(false);
    const [showInfo, setShowInfo] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    async function handleCopyPassword() {
        await Clipboard.setStringAsync(data);
        setShowInfo(true);

        setTimeout(() => {
            setShowInfo(false);
        }, 3000);
    }

    return (
        <>
            <Pressable
                style={styles.container}
            >
                <Text style={styles.text}>
                    {isVisible ? data : '••••••••••••••••••••'}
                </Text>
                <View style={styles.actionsContainer}>
                    <TouchableOpacity
                        onPress={() => setShowConfirm(true)}
                        style={styles.iconButton}
                    >
                        <Feather name="trash-2" size={22} color="#d11a2a" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={handleCopyPassword}
                        style={styles.iconButton}
                    >
                        <Feather
                            name={'copy'}
                            size={22}
                            color='#FFF'
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => setIsVisible(!isVisible)}
                        style={styles.iconButton}
                    >
                        <Feather
                            name={isVisible ? 'eye' : 'eye-off'}
                            size={22}
                            color='#FFF'
                        />
                    </TouchableOpacity>
                </View>
            </Pressable>
            <Modal
                transparent
                animationType="fade"
                visible={showConfirm}
                onRequestClose={() => setShowConfirm(false)}
            >
                <View style={styles.modalBackground}>
                    <View style={styles.modalBox}>
                        <Text style={styles.modalText}>Deseja excluir esta senha?</Text>
                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={[styles.button, { backgroundColor: '#444' }]}
                                onPress={() => setShowConfirm(false)}
                            >
                                <Text style={styles.buttonText}>Cancelar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.button, { backgroundColor: '#d11a2a' }]}
                                onPress={() => {
                                    removePassword();
                                    setShowConfirm(false);
                                }}
                            >
                                <Text style={styles.buttonText}>Excluir</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
            <Modal
                transparent
                animationType="fade"
                visible={showInfo}
            >
                <View style={styles.modalBackgroundInfo}>
                    <View style={styles.modalBoxInfo}>
                        <Text style={styles.modalTextInfo}>{'Senha copiada com sucesso.'}</Text>
                    </View>
                </View>
            </Modal>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#0e0e0e',
        padding: 14,
        width: '100%',
        marginBottom: 14,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    text: {
        color: '#FFF',
        fontSize: 16,
        flex: 1,
    },
    actionsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 10,
    },
    iconButton: {
        marginLeft: 12,
        padding: 4,
    },
    modalBackground: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalBox: {
        backgroundColor: '#FFF',
        padding: 20,
        borderRadius: 8,
        width: '80%',
    },
    modalText: {
        fontSize: 16,
        marginBottom: 20,
        textAlign: 'center',
    },
    modalBackgroundInfo: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalBoxInfo: {
        backgroundColor: '#FFF',
        padding: 20,
        borderRadius: 8,
        width: '75%',
        alignItems: 'center',
    },
    modalTextInfo: {
        fontSize: 16,
        textAlign: 'center',
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    button: {
        flex: 1,
        padding: 12,
        marginHorizontal: 5,
        borderRadius: 6,
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
    },
})