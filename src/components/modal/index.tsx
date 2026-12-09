import { Feather } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import useStorage from '../../hooks/useStorage';

export function ModalPassword({ password = '', handleClose = () => { } }) {
    const { savePassword } = useStorage();
    const [showSave, setShowSave] = useState(false);
    const [copiedPassword, setCopiedPassword] = useState(false);
    const [passwordName, setPasswordName] = useState('');
    const [saveError, setSaveError] = useState('');

    // Copiar apenas copia: não grava nada. Salvar é feito pelo botão "Salvar senha".
    async function handleCopyPassword() {
        await Clipboard.setStringAsync(password);
        setCopiedPassword(true);

        setTimeout(() => {
            setCopiedPassword(false);
        }, 1500);
    }

    function closeSaveModal() {
        setPasswordName('');
        setSaveError('');
        setShowSave(false);
    }

    async function handleConfirmSave() {
        const name = passwordName.trim();
        if (!name) {
            setSaveError('Digite um nome para a senha.');
            return;
        }

        const result = await savePassword(name, password);
        if (result === 'duplicate') {
            setSaveError('Essa senha já está salva.');
            return;
        }
        if (result === 'error') {
            setSaveError('Não foi possível salvar. Tente novamente.');
            return;
        }

        closeSaveModal();
        handleClose();
    }

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Senha gerada:</Text>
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
                visible={showSave}
                onRequestClose={closeSaveModal}
            >
                <View style={styles.modalBackground}>
                    <View style={styles.modalBox}>
                        <Text style={styles.modalText}>Nome da senha</Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Ex: Gmail, Banco, Trabalho..."
                            value={passwordName}
                            onChangeText={(text) => {
                                setPasswordName(text);
                                setSaveError('');
                            }}
                            autoFocus
                            maxLength={40}
                        />

                        {saveError ? <Text style={styles.errorText}>{saveError}</Text> : null}

                        <View style={styles.modalActions}>
                            <TouchableOpacity style={styles.modalButtonCancel} onPress={closeSaveModal}>
                                <Text style={styles.buttonText}>Cancelar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.modalButtonInfo}
                                onPress={handleConfirmSave}
                            >
                                <Text style={styles.modalButtonText}>Salvar</Text>
                            </TouchableOpacity>
                        </View>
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
    errorText: {
        color: '#d11a2a',
        marginBottom: 8,
        textAlign: 'center',
    },
    modalActions: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        width: '100%',
    },
    modalButtonCancel: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        marginTop: 10,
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