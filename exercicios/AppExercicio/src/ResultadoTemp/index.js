import React from 'react';
import { View, Text, StyleSheet } from 'react-native';


export default function ResultadoTemp(props) {
    // Verificamos se existe valor para não mostrar um "ºF" vazio na tela antes do cálculo
    if (!props.convertido) return null;

    return (
        <View style={styles.container}>
            <Text style={styles.resultado}>
                Resultado: {props.convertido}°F
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: 20,       // Dá um espaço em relação ao botão acima
        alignItems: 'center' // Centraliza o texto horizontalmente
    },
    resultado:{
        fontSize: 25,
        color: '#fff',
        fontWeight: 'bold'
    }
});


