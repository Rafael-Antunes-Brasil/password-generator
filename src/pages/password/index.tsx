import useStorage from '@/src/hooks/useStorage';
import { PasswordItemType } from '@/src/utils/password-item';
import { useIsFocused } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PasswordItem } from './components/passwordItem';

export function Passwords() {
    const { getItem, removeItem } = useStorage();
    const [listPasswords, setListPasswords] = useState([]);
    const isFocused = useIsFocused();

    async function loadPasswords() {
        const passwords = await getItem('@pass');
        setListPasswords(passwords);
    }

    async function handleDeletePassword(item: PasswordItemType) {
        setListPasswords(await removeItem('@pass', item.id));
    }

    useEffect(() => {
        loadPasswords();
    }, [isFocused]);

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={styles.header}>
                <Text style={styles.title}>Minhas senhas</Text>
            </View>
            <View style={styles.content}>
                <FlatList
                    style={styles.list}
                    data={listPasswords}
                    keyExtractor={(item: PasswordItemType) => item.id}
                    renderItem={({ item }) =>
                        <PasswordItem
                            data={item}
                            onRemove={() => handleDeletePassword(item)}
                        />
                    }
                    ListEmptyComponent={
                        <Text style={styles.empty}>
                            Nenhuma senha salva
                        </Text>
                    }
                />
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: '#392de9',
        paddingTop: 58,
        paddingBottom: 14,
        paddingLeft: 14,
        paddingRight: 14,
    },
    title: {
        fontSize: 18,
        color: '#FFF',
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
        paddingLeft: 14,
        paddingRight: 14,
    },
    list: {
        flex: 1,
        paddingTop: 14,
    },
    empty: {
        textAlign: 'center',
        marginTop: 40,
        color: '#666',
    },
});