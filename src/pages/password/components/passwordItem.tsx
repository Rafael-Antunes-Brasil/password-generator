import { PasswordItemType } from '@/src/utils/password-item';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
    data: PasswordItemType;
    onRemove: () => void;
};

export function PasswordItem({ data, onRemove }: Props) {
    const navigation = useNavigation();
    const [isVisible, setIsVisible] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [copiedPassword, setCopiedPassword] = useState(false);
    const [showMenu, setShowMenu] = useState(false);

    async function handleCopyPassword() {
        await Clipboard.setStringAsync(data.password);
        setCopiedPassword(true);

        setTimeout(() => {
            setCopiedPassword(false);
        }, 1500);
    }

    function handleEdit() {
        setShowMenu(false);
        // navigation.navigate('editPassword' as never, { password: data } as never);
    }

    return (
        <>
            <Pressable
                style={styles.container}
            >
                <View style={styles.info}>
                    <Text style={styles.name}>{data.name}</Text>
                    <Text style={styles.password}>
                        {isVisible ? data.password : '••••••••••••'}
                    </Text>
                </View>
                <View style={styles.actionsContainer}>
                    {/* <TouchableOpacity
                        onPress={() => setShowConfirm(true)}
                        style={styles.iconButton}
                    >
                        <Feather
                            name="trash-2"
                            size={22}
                            color="#d11a2a"
                        />
                    </TouchableOpacity> */}
                    <TouchableOpacity
                        onPress={handleCopyPassword}
                        style={styles.iconButton}
                    >
                        <Feather
                            name={copiedPassword ? 'check' : 'copy'}
                            size={22}
                            color={copiedPassword ? '#22c55e' : '#FFF'}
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
                    <TouchableOpacity onPress={() => setShowMenu(true)}>
                        <Feather
                            name="more-vertical"
                            size={22}
                            color="#FFF"
                        />
                    </TouchableOpacity>
                </View>
            </Pressable>

            {/* MENU */}
            <Modal transparent animationType="fade" visible={showMenu}>
                <Pressable
                    style={styles.menuOverlay}
                    onPress={() => setShowMenu(false)}
                >
                    <View style={styles.menu}>
                        <TouchableOpacity
                            style={styles.menuItem}
                            onPress={handleEdit}
                        >
                            <Feather name="edit" size={18} color="#000" />
                            <Text style={styles.menuText}>Editar</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.menuItem}
                            onPress={() => {
                                setShowMenu(false);
                                setShowConfirm(true);
                            }}
                        >
                            <Feather name="trash-2" size={18} color="#d11a2a" />
                            <Text style={[styles.menuText, { color: '#d11a2a' }]}>
                                Excluir
                            </Text>
                        </TouchableOpacity>
                    </View>
                </Pressable>
            </Modal>


            <Modal
                transparent
                animationType="fade"
                visible={showConfirm}
            >
                <View style={styles.modalBackground}>
                    <View style={styles.modalBox}>
                        <Text style={styles.modalText}>
                            Deseja excluir esta senha?
                        </Text>
                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={[styles.button, { backgroundColor: '#444' }]}
                                onPress={() => setShowConfirm(false)}
                            >
                                <Text style={styles.buttonText}>
                                    Cancelar
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.button, { backgroundColor: '#d11a2a' }]}
                                onPress={() => {
                                    onRemove();
                                    setShowConfirm(false);
                                }}
                            >
                                <Text style={styles.buttonText}>
                                    Excluir
                                </Text>
                            </TouchableOpacity>
                        </View>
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
    info: {
        flex: 1,
        marginRight: 10,
    },
    name: {
        color: '#9ca3af',
        fontSize: 13,
        marginBottom: 4,
    },
    password: {
        color: '#FFF',
        fontSize: 16,
    },
    menuOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    menu: {
        backgroundColor: '#FFF',
        borderRadius: 8,
        width: 180,
        paddingVertical: 8,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
    },
    menuText: {
        marginLeft: 10,
        fontSize: 14,
    },
})