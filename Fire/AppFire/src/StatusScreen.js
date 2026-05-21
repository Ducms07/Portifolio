import React from "react";
import { View, Text } from 'react-native';

export default function StatusScreen({ isOnline, hasError }) {

    // 1. Retorno Precoce: Se estiver offline, para o código aqui e renderiza a View de erro de conexão
    if (isOnline == false) {
        return (
            <View>
                <Text>Dispositivo sem internet</Text>
            </View>
        );
    }

    // 2. Se o código passar pelo 'if' acima, significa que está online. 
    // Então, renderizamos a tela principal com a verificação de erro opcional.
    return (
        <View>
            {hasError && (
                <View>
                    <Text>Nós encontramos um erro</Text>
                </View>
            )}

            <View>
                <Text>Conteúdo Principal do App</Text>
            </View>
        </View>
    );
}