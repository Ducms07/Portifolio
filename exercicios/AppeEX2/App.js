import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';


export default function App() {
  const op = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(op, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: true
    }).start()

  }, [])
  return (

    <View style={styles.container}>
      <Text>Olá Bom dia</Text>
      <Animated.View
        style={{
          opacity: op,
          width: 250,
          height: 250,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#4169e1'
        }}
      >
        <Text
          style={{
            fontSize: 20,
            color: '#fff',
            fontWeight: 'bold'
          }}
        >Olá pobre tude</Text>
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


