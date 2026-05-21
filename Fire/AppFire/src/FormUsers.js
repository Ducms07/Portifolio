import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Keyboard, FlatList, Alert } from 'react-native';
import { db } from './firebaseconection'
import { collection, addDoc, getDocs, doc, deleteDoc, onSnapshot, updateDoc } from 'firebase/firestore'
import UsersList from './users'

export default function FormUsers({ logout }) {
  const [nome, setNome] = useState('')
  const [idade, setIdade] = useState('')
  const [cargo, setCargo] = useState('')
  const [total, setTotal] = useState(0)
  const [users, setUsers] = useState([])
  const [showForm, setShowForm] = useState(true)
  const [isEditin, setIsEditin] = useState('')



  useEffect(() => {
    const usersRef = collection(db, 'users');

    const unsubscribe = onSnapshot(usersRef, (snapshot) => {
      let lista = []; // 1. Ela nasce aqui dentro da função do snapshot

      snapshot.forEach((doc) => {
        lista.push({
          id: doc.id,
          nome: doc.data().nome,
          idade: doc.data().idade,
          cargo: doc.data().cargo
        });
      });

      setUsers(lista); // 2. Ela TEM que ser usada aqui, antes de fechar a chave '}'
      setTotal(lista.length)

    });

    return () => unsubscribe();
  }, []);
  //função de adicionar no banco de dados
  async function handleRegister() {
    await addDoc(collection(db, 'users'), {
      nome: nome,
      idade: idade,
      cargo: cargo
    }).then(() => {
      console.log('Cadastrado com sucesso');
      setNome('')
      setCargo('')
      setIdade('')
      Keyboard.dismiss()

    }).catch((error) => {
      console.log(error);
    })
  };
  //função de esconder formulário
  function handleToggle() {
    setShowForm(!showForm)
  }
  //função para editar os dados do usuário
  function editUser(data) {
    setNome(data.nome)
    setCargo(data.cargo)
    setIdade(data.idade)
    setIsEditin(data.id);

  }
  async function handleEditUser() {
    const docRef = doc(db, 'users', isEditin)
    if (nome.trim() === '' || String(idade).trim() === '' || cargo.trim() === '') {
      alert('Digite alguma coisa antes de enviar')
      return;
    }
    try {
      await updateDoc(docRef, { nome, cargo, idade })
      setNome('')
      setCargo('')
      setIdade('')
      setIsEditin('')
      Keyboard.dismiss()
    } catch (error) {
      console.log(error);
    }
  }
  //função de deletar
  async function handleDelete(id) {

    Alert.alert(
      'Confirmar Exclusão',
      'Deseja realmente deletar este usuário?',
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        }, {
          text: 'Sim, deletar',
          onPress: async () => {
            try {
              const userRef = doc(db, 'users', id)
              await deleteDoc(userRef)
              console.log('Usuário deletado com sucesso');
            } catch (error) {
              console.log(error);
            }
          }
        }
      ])
  };
  async function handleLogout() {
    logout()
  };
  return (

    <View style={styles.container}>
      {showForm && (
        <View>
          <Text style={{ fontSize: 25 }}>Dominando Firebase</Text>

          <Text style={styles.label}>Nome</Text>
          <TextInput
            style={styles.input}
            value={nome}
            onChangeText={(text) => setNome(text)}
            placeholder='Digite seu nome'
          />
          <Text style={styles.label}>Idade</Text>

          <TextInput
            style={styles.input}
            value={idade}
            onChangeText={(text) => setIdade(text)}
            placeholder='Digite sua idade'
          />
          <Text style={styles.label}>Cargo</Text>

          <TextInput
            style={styles.input}
            value={cargo}
            onChangeText={(text) => setCargo(text)}
            placeholder='Digite seu Cargo'
          />

          {isEditin !== '' ? (
            <TouchableOpacity style={styles.button} onPress={handleEditUser}>
              <Text style={{ color: '#fff' }}>Editando usuario</Text>
            </TouchableOpacity>
          ) : (<TouchableOpacity style={styles.button} onPress={handleRegister}>
            <Text style={{ color: '#fff' }}>Adicionar</Text>
          </TouchableOpacity>)}


        </View>
      )}
      <TouchableOpacity onPress={handleToggle} style={{ margin: 10 }}>
        <Text>{showForm ? 'Esconder Formulário' : 'Mostrar Formulário'}</Text>
      </TouchableOpacity>
      <Text style={{ marginTop: 15, marginLeft: 8, fontSize: 20, color: '#000' }}>Usuários</Text>
      <Text style={{ margin: 8, fontSize: 18, fontWeight: '500' }}>
        Total de usuários cadastrados: {total}
      </Text>
      <FlatList
        style={styles.Flat}
        data={users}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <UsersList data={item} onDelete={handleDelete} handleEdit={(item) => editUser(item)} />}
      />
      <TouchableOpacity onPress={handleLogout}>
        <Text>Deslogar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  button: {
    width: '100%',
    height: 30,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10

  },
  input: {
    borderWidth: 1,
    margin: 5,
    borderRadius: 10
  },
  label: {
    fontSize: 20,
    fontWeight: 'bold',
    margin: 10
  },
  Flat: {
    margin: 8
  }
});


