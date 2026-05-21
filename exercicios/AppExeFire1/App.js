import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { doc, getDoc, collection, addDoc } from 'firebase/firestore'
import { db } from './src/firebaseconection'

export default function App() {
  const [nome, setNome] = useState('Carregando idade...')
  useEffect(() => {
    async function getDados() {
      const docRef = doc(db, 'produtos', '1')
      getDoc(docRef)
        .then((snapshot) => {
          setNome(snapshot.data()?.nome)
        }).catch((error) => {
          console.log(error);
        })
    }
    getDados()
  }, [])

  async function handleAdicionar() {
    await addDoc(collection(db, 'produtos'), {
      nome: 'Notebook',
      preco: '3500'
    }).then(() => {
      console.log('Produto registrado com sucesso');

    }).catch((error) => {
      console.log(error);

    })
  }
  return (

    <View style={styles.container}>
      <Text>Olá Bom dia</Text>
      <Text>Nome do produto: {nome}</Text>

      <TouchableOpacity style={styles.button} onPress={handleAdicionar}>
        <Text style={styles.buttonText}>Adicionar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  button: {
    width: 70,
    height: 30,
    backgroundColor: '#000',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  buttonText: {
    color: '#fff'
  }
});


