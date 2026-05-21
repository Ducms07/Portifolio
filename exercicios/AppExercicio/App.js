import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Keyboard } from 'react-native';
import ResultadoTemp from './src/ResultadoTemp/index'

export default function App() {
  const [celsius, setCelsius] = useState('')
  const [convertido, setConvertido] = useState(0)

  function normalizar(valor) {
    return parseFloat(valor.replace(',', '.'))
  }

  function Convertendo() {
    const temp = normalizar(celsius)
    if (isNaN(temp)) {
      alert('Digite uma temperatura valida')
      return;
    }
    console.log(temp); // checar se está chegando número

    const calculo = (temp * 1.8) + 32
    setConvertido(calculo.toFixed(1))
    console.log(calculo);
    Keyboard.dismiss()
  }
  return (

    <View style={styles.container}>
      <Text style={styles.titulo}>Conversor de Celsius para Fahrenheit</Text>
      <TextInput
        value={celsius}
        onChangeText={(text) => setCelsius(text)}
        placeholder='Digite a temperatura'
        style={styles.input}
        keyboardType='numeric'
      />

      <TouchableOpacity style={styles.btn} onPress={Convertendo}>
        <Text style={styles.textBtn}>Converter</Text>
      </TouchableOpacity>


      <View>
        <ResultadoTemp convertido={convertido} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
    alignItems: 'center',


  },
  titulo: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 30,
    fontWeight: 'bold',
    margin: 40
  },
  btn: {
    height: 50,
    width: "90%",
    backgroundColor: '#095050',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center'

  },
  textBtn: {
    color: '#fff',
    fontSize: 15,
    textAlign: 'center'
  },
  input: {
    width: "100%",
    backgroundColor: '#fff',
    borderRadius: 10,
    fontSize: 15,
    marginBottom: 20
  },
});


