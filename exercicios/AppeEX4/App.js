import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';


export default function App() {
  const altAnimada = useRef(new Animated.Value(50)).current
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(altAnimada, {
          toValue: 150,
          duration: 1000,
          useNativeDriver: false
        }),
        Animated.timing(altAnimada, {
          toValue: 50,
          duration: 1000,
          useNativeDriver: false
        }),
      ])
    ).start()
  }, [])
  return (

    <View style={styles.container}>
      <Text>Olá Bom dia</Text>
      <Animated.View
        style={{
          height: altAnimada,
          width: 100,
          backgroundColor: '#4109'
        }}
      >
        <Text>Loading...</Text>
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


