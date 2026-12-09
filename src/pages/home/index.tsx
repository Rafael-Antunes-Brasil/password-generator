import { ModalPassword } from "@/src/components/modal";
import Slider from "@react-native-community/slider";
import * as Crypto from "expo-crypto";
import { useState } from "react";
import { Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Sem I, l, O e 0 para evitar caracteres que se confundem ao ler a senha.
const LETTERS = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";
const NUMBERS = "123456789";
const CHARSET = LETTERS + NUMBERS;

// Gera índices com o gerador criptográfico do sistema (não Math.random),
// descartando valores que causariam viés no resto da divisão.
function secureRandomIndex(max: number): number {
  const limit = 256 - (256 % max);
  while (true) {
    const [byte] = Crypto.getRandomBytes(1);
    if (byte < limit) return byte % max;
  }
}

function buildPassword(size: number): string {
  let password = "";
  for (let i = 0; i < size; i++) {
    password += CHARSET[secureRandomIndex(CHARSET.length)];
  }
  // Garante pelo menos um número.
  if (!/[0-9]/.test(password)) {
    const pos = secureRandomIndex(size);
    password = password.slice(0, pos) + NUMBERS[secureRandomIndex(NUMBERS.length)] + password.slice(pos + 1);
  }
  return password;
}

export function Home() {
  const [size, setSize] = useState(10);
  const [passwordValue, setPasswordValue] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  function generatePassword() {
    setPasswordValue(buildPassword(size));
    setModalVisible(true);
  }

  return (
    <View style={styles.container}>
      <Image
        source={require("./../../assets/logo.png")}
        style={styles.logo}
      />
      <Text style={styles.title}>
        {size} Caracteres
      </Text>

      <View style={styles.area}>
        <Slider
          style={{ height: 50 }}
          minimumValue={6}
          maximumValue={20}
          maximumTrackTintColor='#ff0000'
          minimumTrackTintColor='#000'
          thumbTintColor='#392de9'
          value={size}
          onValueChange={(value) => setSize(Number(value.toFixed(0)))}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={generatePassword}>
        <Text style={styles.buttonText}>Gerar senha</Text>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <ModalPassword password={passwordValue} handleClose={() => setModalVisible(false)} />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F3FF",
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    marginBottom: 60,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold"
  },
  area: {
    marginTop: 14,
    marginBottom: 14,
    width: "80%",
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 6
  },
  buttonText: {
    color: "#FFF",
    fontSize: 20
  },
  button: {
    backgroundColor: "#392de9",
    width: "80%",
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    marginBottom: 18
  }
});
