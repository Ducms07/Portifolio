import React, { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, } from 'react-native';

import * as Animatable from 'react-native-animatable'
const ButtonAnimated = Animatable.createAnimatableComponent(TouchableOpacity)

export default function App() {

  const Buttonanima = useRef(null)

  function handleClick() {
    Buttonanima.current.shake();
  }
  return (

    <View style={styles.container}>
      <Animatable.Text
        style={styles.title}
        animation='shake'
        iterationCount={Infinity}


      >Sujeito Programador</Animatable.Text>
      <ButtonAnimated style={styles.button}
        animation='pulse'
        iterationCount={Infinity}
        duration={5000}
        ref={Buttonanima}
        onPress={handleClick}
      >
        <Text style={{ color: '#fff' }}>Animar</Text>
      </ButtonAnimated>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  title: {
    fontSize: 25
  },
  button: {
    width: '70%',
    height: 30,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 10
  }
});


