import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, Animated } from 'react-native';


export default function App() {
  const larAnimada = useRef(new Animated.Value(0)).current;
  const altAnimada = useRef(new Animated.Value(10)).current;
  // const opa = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.sequence([
      Animated.timing(larAnimada, {
        toValue: 100,
        duration: 5000,
        useNativeDriver: false
      }),
      Animated.timing(altAnimada, {
        toValue: 100,
        duration: 5000,
        useNativeDriver: false
      })
    ]).start(({ finished }) => {
      alert('Bem vindo Usuário')
      console.log(finished);

    })
  }, [])

  let porcentagemLargura = larAnimada.interpolate({
    inputRange: [0, 100], // Entrada, vai de quanto até quanto..
    outputRange: ["0%", "100%"] // vai sair de 0% até 100%
  })
  let porcentagemAltura = altAnimada.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"]
  })
  return (

    <View style={styles.container}>
      <Animated.View style={{
        width: porcentagemLargura,
        height: porcentagemAltura,
        backgroundColor: '#4169e1',
        justifyContent: 'center',
      }}>

      </Animated.View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
});


