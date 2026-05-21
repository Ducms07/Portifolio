import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';


export default function UsersList({ data, onDelete, handleEdit }) {
    function handleEditUser() {
        handleEdit(data);
    }
    return (
        <View style={styles.container}>
            <Text style={styles.item}>Nome:{data.nome}</Text>
            <Text style={styles.item}>Cargo:{data.cargo}</Text>
            <Text style={styles.item}>Idade:{data.idade}</Text>
            <TouchableOpacity style={styles.button} onPress={() => onDelete(data.id)}>
                <Text style={{ color: '#fff' }}>Deletar </Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, { backgroundColor: 'rgb(0, 0, 0)' }]} onPress={handleEditUser}>
                <Text style={{ color: '#fff' }}>Editar</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#f0f0f0',
        margin: 14,
        borderRadius: 4,
        padding: 8
    },
    item: {
        color: '#000',
        fontSize: 16
    },
    button: {
        backgroundColor: 'rgb(112, 1, 1)',
        width: 70,
        margin: 5,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        color: '#fff'
    }
});


