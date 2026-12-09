import useStorage from '@/src/hooks/useStorage';
import { PasswordItemType } from '@/src/utils/password-item';
import { useState } from 'react';
import { Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type Props = {
    visible: boolean;
    item: PasswordItemType;
    onClose: () => void;
    onSaved: () => void;
};

// Tela de edição aberta como modal a partir do menu "Editar" de cada senha.
export function EditPasswordModal({ visible, item, onClose, onSaved }: Props) {
    const { updatePassword } = useStorage();

    const [name, setName] = useState(item.name);
    const [password, setPassword] = useState(item.password);
    const [error, setError] = useState('');

    function handleCancel() {
        setName(item.name);
        setPassword(item.password);
        setError('');
        onClose();
    }

    async function handleSave() {
        if (!name.trim() || !password) {
            setError('Preencha o nome e a senha.');
            return;
        }

        await updatePassword({ ...item, name: name.trim(), password });
        setError('');
        onSaved();
    }

    return (
        <Modal transparent animationType="fade" visible={visible} onRequestClose={handleCancel}>
            <View style={styles.overlay}>
                <View style={styles.container}>
                    <Text style={styles.title}>Editar senha</Text>

                    <Text style={styles.label}>Nome</Text>
                    <TextInput
                        style={styles.input}
                        value={name}
                        onChangeText={setName}
                        maxLength={40}
                    />

                    <Text style={styles.label}>Senha</Text>
                    <TextInput
                        style={styles.input}
                        value={password}
                        onChangeText={setPassword}
                        autoCapitalize="none"
                        autoCorrect={false}
                    />

                    {error ? <Text style={styles.error}>{error}</Text> : null}

                    <View style={styles.actions}>
                        <TouchableOpacity style={[styles.button, styles.cancel]} onPress={handleCancel}>
                            <Text style={styles.buttonText}>Cancelar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.button} onPress={handleSave}>
                            <Text style={styles.buttonText}>Salvar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        width: '85%',
        backgroundColor: '#121214',
        borderRadius: 8,
        padding: 24,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 20,
    },
    input: {
        height: 48,
        backgroundColor: '#1F1F23',
        borderRadius: 8,
        paddingHorizontal: 16,
        color: '#FFF',
        marginBottom: 16,
    },
    label: {
        color: '#C4C4CC',
        fontSize: 14,
        marginBottom: 6,
    },
    error: {
        color: '#f87171',
        marginBottom: 8,
    },
    actions: {
        flexDirection: 'row',
        marginTop: 8,
    },
    button: {
        flex: 1,
        height: 48,
        backgroundColor: '#392de9',
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 8,
    },
    cancel: {
        backgroundColor: '#333',
        marginLeft: 0,
        marginRight: 0,
    },
    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
