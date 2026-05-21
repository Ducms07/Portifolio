import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { db } from './src/firebaseconection';

export default function App() {

  function verificarConexao() {
    if (db) {
      console.log('Banco de dados inicializado e pronto para uso.');
    } else {
      console.log('Falha ao inicializar o banco de dados.');
    }
  }

  useEffect(() => {
    verificarConexao();
  }, []);

  return (
    <View style={styles.container}>
      <Text>Firebase Conectado</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});