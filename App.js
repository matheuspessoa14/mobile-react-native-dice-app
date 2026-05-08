import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function App() {

  const imagens = {
    1: require('./assets/dice1.png'),
    2: require('./assets/dice2.png'),
    3: require('./assets/dice3.png'),
    4: require('./assets/dice4.png'),
    5: require('./assets/dice5.png'),
    6: require('./assets/dice6.png'),
  };

  const [dado1, setDado1] = useState(1);
  const [dado2, setDado2] = useState(1);

  function jogarDados() {

    const valor1 = Math.floor(Math.random() * 6) + 1;
    const valor2 = Math.floor(Math.random() * 6) + 1;

    setDado1(valor1);
    setDado2(valor2);
  }

  const soma = dado1 + dado2;

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        🎲 Sorte Grande 🎲
      </Text>

      <View style={styles.areaDados}>

        <Image
          source={imagens[dado1]}
          style={styles.imagem}
        />

        <Image
          source={imagens[dado2]}
          style={styles.imagem}
        />

      </View>

      <Text
        style={[
          styles.resultado,
          soma === 12 && styles.maximo,
        ]}
      >
        Soma dos dados: {soma}
      </Text>

      {dado1 === dado2 && (
        <Text style={styles.duplinha}>
          🎉 DUPLINHA 🎉
        </Text>
      )}

      {soma === 12 && (
        <Text style={styles.parabens}>
          🔥 Pontuação Máxima! 🔥
        </Text>
      )}

      <TouchableOpacity
        style={styles.botao}
        onPress={jogarDados}
      >
        <Text style={styles.textoBotao}>
          JOGAR DADOS
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    padding: 20,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 30,
  },

  areaDados: {
    flexDirection: 'row',
    gap: 15,
  },

  imagem: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },

  resultado: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 25,
  },

  maximo: {
    color: 'red',
  },

  duplinha: {
    fontSize: 22,
    color: 'blue',
    marginTop: 15,
    fontWeight: 'bold',
  },

  parabens: {
    fontSize: 22,
    color: 'green',
    marginTop: 10,
    fontWeight: 'bold',
  },

  botao: {
    marginTop: 35,
    backgroundColor: '#007bff',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
  },

  textoBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

});