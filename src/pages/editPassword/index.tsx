import useStorage from '@/src/hooks/useStorage';
import { PasswordItemType } from '@/src/utils/password-item';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type RouteParams = {
    password: PasswordItemType;
};

export function EditPasswords() {
    const { params } = useRoute<RouteProp<{ params: RouteParams }, 'params'>>();
    const navigation = useNavigation();
    const { updateItem } = useStorage();

    const [name, setName] = useState(params.password.name);
    const [password, setPassword] = useState(params.password.password);

    async function handleSave() {
        await updateItem('@pass', {
            ...params.password,
            name,
            password,
        });

        navigation.goBack();
    }

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Nome</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
            />

            <Text style={styles.label}>Senha</Text>
            <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
            />

            <TouchableOpacity style={styles.button} onPress={handleSave}>
                <Text style={styles.buttonText}>Salvar</Text>
            </TouchableOpacity>
        </View>
    );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121214',
        padding: 24,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 24,
    },
    input: {
        height: 48,
        backgroundColor: '#1F1F23',
        borderRadius: 8,
        paddingHorizontal: 16,
        color: '#FFF',
        marginBottom: 16,
    },
    button: {
        height: 48,
        backgroundColor: '#8257E5',
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 24,
    },
    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    label: {
        color: '#C4C4CC',
        fontSize: 14,
        marginBottom: 6,
    },
});