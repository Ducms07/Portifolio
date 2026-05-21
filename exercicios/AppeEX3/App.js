import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';


export default function App() {
  const escala = useRef(new Animated.Value(1)).current

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(escala, {
          toValue: 1.2,
          duration: 500,
          useNativeDriver: true
        }),
        Animated.timing(escala, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true
        })
      ])
    ).start()

  }, [])

  return (

    <View style={styles.container}>
      <Animated.View
        style={{
          transform: [{ scale: escala }],
          width: 150,
          height: 100,
          backgroundColor: '#4155',
          borderRadius: 200,
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <Text>Olá Bom dia</Text>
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


