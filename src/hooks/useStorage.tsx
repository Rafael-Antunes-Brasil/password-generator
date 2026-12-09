import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Crypto from "expo-crypto";
import * as SecureStore from "expo-secure-store";
import { PasswordItemType } from "../utils/password-item";

// Senhas ficam criptografadas no SecureStore (Keychain no iOS, Keystore no Android).
// Só a lista de IDs (que não é secreta) fica no AsyncStorage, porque o
// SecureStore não permite listar chaves e tem limite de tamanho por valor.
const INDEX_KEY = "@pass_index";
const LEGACY_KEY = "@pass"; // versão antiga: lista inteira em texto puro
const itemKey = (id: string) => `pass_${id}`;

export type SaveResult = "saved" | "duplicate" | "error";

async function readIndex(): Promise<string[]> {
    const raw = await AsyncStorage.getItem(INDEX_KEY);
    return raw ? JSON.parse(raw) : [];
}

async function writeIndex(ids: string[]) {
    await AsyncStorage.setItem(INDEX_KEY, JSON.stringify(ids));
}

async function readItem(id: string): Promise<PasswordItemType | null> {
    const raw = await SecureStore.getItemAsync(itemKey(id));
    return raw ? JSON.parse(raw) : null;
}

async function writeItem(item: PasswordItemType) {
    await SecureStore.setItemAsync(itemKey(item.id), JSON.stringify(item));
}

// Move senhas salvas pela versão antiga para o armazenamento seguro.
// Itens antigos sem nome ou sem ID (gravados ao copiar) ganham um ID novo.
async function migrateLegacy() {
    const raw = await AsyncStorage.getItem(LEGACY_KEY);
    if (!raw) return;

    const legacy: PasswordItemType[] = JSON.parse(raw);
    const ids = await readIndex();

    for (const old of legacy) {
        if (!old?.password) continue;
        const item: PasswordItemType = {
            id: old.id || Crypto.randomUUID(),
            name: old.name || "Sem nome",
            password: old.password,
        };
        if (ids.includes(item.id)) continue;
        await writeItem(item);
        ids.push(item.id);
    }

    await writeIndex(ids);
    await AsyncStorage.removeItem(LEGACY_KEY);
}

const useStorage = () => {
    const getPasswords = async (): Promise<PasswordItemType[]> => {
        try {
            await migrateLegacy();
            const ids = await readIndex();
            const items = await Promise.all(ids.map(readItem));
            return items.filter((item): item is PasswordItemType => item !== null);
        } catch (error) {
            console.log("Erro ao buscar", error);
            return [];
        }
    };

    const savePassword = async (name: string, password: string): Promise<SaveResult> => {
        try {
            const existing = await getPasswords();
            if (existing.some((item) => item.password === password)) {
                return "duplicate";
            }

            const item: PasswordItemType = { id: Crypto.randomUUID(), name, password };
            await writeItem(item);
            await writeIndex([...(await readIndex()), item.id]);
            return "saved";
        } catch (error) {
            console.log("Erro ao salvar", error);
            return "error";
        }
    };

    const removePassword = async (id: string): Promise<PasswordItemType[]> => {
        try {
            await SecureStore.deleteItemAsync(itemKey(id));
            await writeIndex((await readIndex()).filter((itemId) => itemId !== id));
        } catch (error) {
            console.log("Erro ao deletar", error);
        }
        return getPasswords();
    };

    const updatePassword = async (updated: PasswordItemType) => {
        try {
            await writeItem(updated);
        } catch (error) {
            console.log("Erro ao atualizar", error);
        }
    };

    return {
        getPasswords,
        savePassword,
        removePassword,
        updatePassword,
    };
};

export default useStorage;
