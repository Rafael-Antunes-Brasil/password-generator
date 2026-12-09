import { PasswordItemType } from '@/src/utils/password-item';
import { Feather } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import useStorage from '../../hooks/useStorage';

export function ModalPassword({ password = '', handleClose = () => { } }) {
    const { saveItem } = useStorage();
    const [showInfo, setShowInfo] = useState(false);
    const [showSave, setShowSave] = useState(false);
    const [copiedPassword, setCopiedPassword] = useState(false);
    const [passwordName, setPasswordName] = useState('');

    async function handleCopyPassword() {
        await Clipboard.setStringAsync(password);
        setCopiedPassword(true);

        const passwordItem: PasswordItemType = {
            id: '',
            name: '',
            password
        };

        await saveItem('@pass', passwordItem);

        setTimeout(() => {
            setCopiedPassword(false);
        }, 1500);
    }

    async function savePassword() {
        const passwordItem: PasswordItemType = {
            id: '',
            name: '',
            password
        };

        await saveItem('@pass', passwordItem);
        setShowSave(true);
    }

    async function handleConfirmSave() {
        if (!passwordName.trim()) return;

        await saveItem('@pass', {
            id: Date.now().toString(),
            name: passwordName,
            password,
        });

        setPasswordName('');
        setShowSave(false);
        handleClose();
    }

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Senha gerada:</Text>
                {/* Copiar no clique */}
                {/* <Pressable style={styles.innerPassword} onLongPress={handleCopyPassword}>
                    <Text style={styles.text}>{password}</Text>
                </Pressable> */}

                {/* Copiar no botão */}
                <View style={styles.passwordContainer}>
                    <Pressable style={styles.innerPassword}>
                        <Text style={styles.text}>{password}</Text>
                        <TouchableOpacity onPress={handleCopyPassword} style={styles.copyButton}>
                            <Feather
                                name={copiedPassword ? 'check' : 'copy'}
                                size={22}
                                color={copiedPassword ? '#22c55e' : '#FFF'}
                            />
                        </TouchableOpacity>
                    </Pressable>
                </View>
                <View style={styles.buttonArea}>
                    <TouchableOpacity style={styles.button} onPress={handleClose}>
                        <Text style={styles.buttonText}>Voltar</Text>
                    </TouchableOpacity>

                    {/* <TouchableOpacity style={[styles.button, styles.buttonSave]} onPress={savePassword}>
                        <Text style={styles.buttonSaveText}>Salvar senha</Text>
                    </TouchableOpacity> */}
                    <TouchableOpacity
                        style={[styles.button, styles.buttonSave]}
                        onPress={() => setShowSave(true)}
                    >
                        <Text style={styles.buttonSaveText}>Salvar senha</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <Modal
                transparent
                animationType="fade"
                visible={showInfo}
            >
                <View style={styles.modalBackground}>
                    <View style={styles.modalBox}>
                        <Text style={styles.modalTextInfo}>{'Senha copiada com sucesso.'}</Text>
                    </View>
                </View>
            </Modal>
            <Modal
                transparent
                animationType="fade"
                visible={showSave}
                onRequestClose={() => setShowSave(false)}
            >
                <View style={styles.modalBackground}>
                    <View style={styles.modalBox}>
                        <Text style={styles.modalText}>Nome da senha</Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Ex: Gmail, Banco, Trabalho..."
                            value={passwordName}
                            onChangeText={setPasswordName}
                        />

                        <TouchableOpacity
                            style={styles.modalButtonInfo}
                            onPress={handleConfirmSave}
                        >
                            <Text style={styles.modalButtonText}>Salvar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    )
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: "rgba(24, 24, 24, 0.6)",
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    content: {
        backgroundColor: "#FFF",
        width: "85%",
        paddingTop: 24,
        paddingBottom: 24,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 24,
    },
    innerPassword: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#0e0e0e',
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#333',
    },
    text: {
        color: '#fff',
        fontSize: 16,
        flex: 1,
        paddingRight: 10,
    },
    buttonArea: {
        flexDirection: 'row',
        width: '90%',
        marginTop: 8,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    button: {
        flex: 1,
        alignItems: 'center',
        marginTop: 14,
        marginBottom: 14,
        padding: 8,
    },
    buttonText: {
        color: '#000', fontWeight: 'bold',
    },
    buttonSave: {
        backgroundColor: '#382de9',
        borderRadius: 8,
    },
    buttonSaveText: {
        color: '#FFF',
        fontWeight: 'bold',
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
        width: '75%',
        alignItems: 'center',
    },
    modalText: {
        fontSize: 16,
        marginBottom: 20,
        textAlign: 'center',
    },
    modalTextInfo: {
        fontSize: 16,
        textAlign: 'center',
    },
    modalButtonInfo: {
        backgroundColor: '#382de9',
        borderRadius: 6,
        paddingVertical: 10,
        paddingHorizontal: 20,
        marginTop: 10,
    },
    modalButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '90%',
    },
    copyIcon: {
        fontSize: 24,
    },
    copyButton: {
        backgroundColor: '#000',
        padding: 8,
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 10,
    },
    input: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 6,
        padding: 10,
        marginBottom: 12,
    }
});