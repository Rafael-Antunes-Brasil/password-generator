import AsyncStorage from "@react-native-async-storage/async-storage";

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

    const saveItem = async (key: string, value: string) => {
        try {
            const passwords = await getItem(key);

            const myPasswords = passwords.filter((password: string) => {
                return (password === value)
            });

            if (myPasswords.length === 0) {
                passwords.push(value);
                await AsyncStorage.setItem(key, JSON.stringify(passwords));
            }
        } catch (error) {
            console.log('Erro ao salvar', error);
        }
    }

    const removeItem = async (key: string, item: string) => {
        try {
            const passwords = await getItem(key);
            const myPasswords = passwords.filter((password: string) => {
                return (password !== item)
            });

            await AsyncStorage.setItem(key, JSON.stringify(myPasswords));

            return myPasswords
        } catch (error) {
            console.log('Erro ao deletar', error);
        }
    }

    return {
        getItem,
        saveItem,
        removeItem,
    }
}

export default useStorage;