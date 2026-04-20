import React, { useState } from "react";
import { View, Text, TouchableOpacity } from 'react-native'

export default function App() {
  const [contador, setContador] = useState(0);

  function clicar() {
    // 1. Sempre use o valor atual do estado para somar
    setContador(prev => prev + 1);

    // 2. Se for o primeiro clique (contador era 0), inicia o cronômetro de 3s para zerar
    if (contador === 0) {
      setTimeout(() => {
        setContador(0);
      }, 3000);
    }
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 40 }}>{contador}</Text>
      <TouchableOpacity onPress={clicar} style={{ backgroundColor: '#000', padding: 20 }}>
        <Text style={{ color: '#fff' }}>CLIQUE RÁPIDO!</Text>
      </TouchableOpacity>
    </View>
  );
}