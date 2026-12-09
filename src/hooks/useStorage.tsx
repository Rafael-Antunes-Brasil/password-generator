import AsyncStorage from "@react-native-async-storage/async-storage";
import { PasswordItemType } from "../utils/password-item";

const useStorage = () => {
    const getItem = async (key: string) => {
        try {
            const passwords = await AsyncStorage.getItem(key);
            return passwords ? JSON.parse(passwords) : [];
        } catch (error) {
            console.log('Erro ao buscar', error);
            return [];
        }
    }

    const saveItem = async (key: string, value: PasswordItemType) => {
        try {
            const passwords = await getItem(key);

            const exists = passwords.some(
                (item: PasswordItemType) => item.password === value.password
            );

            if (!exists) {
                passwords.push(value);
                await AsyncStorage.setItem(key, JSON.stringify(passwords));
            }
        } catch (error) {
            console.log('Erro ao salvar', error);
        }
    }

    const removeItem = async (key: string, id: string) => {
        try {
            const passwords = await getItem(key);

            const myPasswords = passwords.filter((passItem: PasswordItemType) => {
                return (passItem.id !== id)
            });

            await AsyncStorage.setItem(key, JSON.stringify(myPasswords));
            return myPasswords
        } catch (error) {
            console.log('Erro ao deletar', error);
        }
    }

    const updateItem = async (key: string, updatedItem: PasswordItemType) => {
        const items = await getItem(key);

        const updated = items.map((item: PasswordItemType) =>
            item.id === updatedItem.id ? updatedItem : item
        );

        await AsyncStorage.setItem(key, JSON.stringify(updated));
    };

    return {
        getItem,
        saveItem,
        removeItem,
        updateItem,
    }
}

export default useStorage;