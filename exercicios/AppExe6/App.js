import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

import * as Animatable from 'react-native-animatable'

export default function App() {
  const animaRef = useRef(null)
  const [nome, setNome] = useState('')
  const [sobre, setSobre] = useState('')

  function handleSand() {
    if (nome.trim() == '' || sobre.trim() == '') {
      return animaRef.current?.wobble()
    }
  }


  return (

    <View style={styles.container} >
      <Text>Preencha para ter acesso</Text>

      <Animatable.View ref={animaRef} style={styles.casa}>
        <TextInput
          value={nome}
          placeholder='Digite seu nome'
          onChangeText={(text) => setNome(text)}
          style={styles.input}
        />
        <TextInput
          value={sobre}
          placeholder='Digite seu sobrenome'
          onChangeText={(text) => setSobre(text)}
          style={styles.input}
        />
      </Animatable.View>
      <TouchableOpacity onPress={handleSand} style={styles.button}>
        <Text style={{ color: '#fff', fontSize: 20 }}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  casa: {
    backgroundColor: '#faf4f45f',
    height: 250,
    width: 250
  },
  input: {
    borderWidth: 3,
    backgroundColor: '#fff',
    margin: 10,
    width: '100%'
  },
  button: {
    width: '50%',
    height: 40,
    backgroundColor: '#410',
    justifyContent: 'center',
    alignItems: 'center',
  }

});


