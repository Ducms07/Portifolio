import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, TextInput, Text, Alert } from 'react-native';
import FormUsers from "./src/FormUsers"
import { auth } from './src/firebaseconection'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth'

export default function App() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')


  const [authUser, setAuthUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setAuthUser({
          email: user.email,
          uid: user.uid
        });
        setLoading(false)
        verificarAcesso(user);
      }
    })
    return () => unsub();
  }, []);
  async function handleRegister() {
    if (!email.trim() || !senha.trim()) {
      Alert.alert('Preencha os campos para realizar o cadastro ')
      return;
    }
    try {
      await createUserWithEmailAndPassword(auth, email, senha)
      Alert.alert('Sucesso', 'Usuário pronto!')
      setEmail('')
      setSenha('')

    } catch (error) {
      console.log('Algo deu errado', error);
      Alert.alert('Erro', 'Não foi possível realizar o cadastro.');
    }
  };
  async function handleLogin() {
    if (!email.trim() || !senha.trim()) {
      Alert.alert('Erro', 'Preencha todos os campos')
      return;
    }
    try {
      const user = await signInWithEmailAndPassword(auth, email, senha)
      setAuthUser({
        email: user.user.email,
        uid: user.user.uid
      })
      Alert.alert('Logado com sucesso')
      setEmail('')
      setSenha('')

    } catch (error) {
      switch (error.code) {
        case 'auth/invalid-credential':
          Alert.alert('Error', 'E-mail ou senha incorretos')
          break;
        default:
          Alert.alert('Error', 'Ocorreu um erro inesperado')
      }

    }
  };
  async function handleLogout() {
    await signOut(auth)
    setAuthUser(null)
    console.log('Usuario deslogado');

  };
  function verificarAcesso(usuario) {
    if (usuario) {
      Alert.alert('Seja bem de volta ' + usuario.email)
      return true;
    } else {
      Alert.alert('Acesso Negado')
      return false;
    }
  };
  if (authUser) {
    return (
      <View style={styles.container}>
        <FormUsers logout={handleLogout} />
      </View>

    )
  };
  
  return (

    <View style={styles.container}>
      {loading && <Text style={{fontSize: 20, marginLeft: 8, color:'#000'}}>Carregando informações...</Text>}

      <Text style={styles.text}>Email:</Text>
      <TextInput
        value={email}
        style={styles.input}
        placeholder='Digite seu email'
        onChangeText={(text) => setEmail(text)}
      />
      <Text style={styles.text}>Senha:</Text>
      <TextInput
        value={senha}
        style={styles.input}
        secureTextEntry={true}
        placeholder='digite sua senha'
        onChangeText={(text) => setSenha(text)}
      />
      <TouchableOpacity onPress={handleRegister} style={styles.button}>
        <Text style={styles.buttontext}>Cadastrar</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleLogin}
        style={[styles.button, { backgroundColor: '#0909' }]}>
        <Text style={styles.buttontext}>Logar</Text>
      </TouchableOpacity>
      {authUser && (
        <TouchableOpacity onPress={handleLogout}
          style={[styles.button, { backgroundColor: 'rgba(153, 0, 10, 0.96)' }]}>
          <Text style={styles.buttontext}>Logout</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
  },
  text: {
    fontSize: 15,
    color: "#000",
    fontWeight: 'bold'
  },
  input: {
    borderWidth: 2,
    margin: 5,
    borderRadius: 4
  },
  button: {
    width: '100%',
    backgroundColor: '#000',
    height: 30,
    justifyContent: 'center',
    borderRadius: 4,
    marginTop: 5
  },
  buttontext: {
    color: '#fff',
    textAlign: 'center'
  },
  user: {
    fontSize: 16,
    fontWeight: 'bold',
    margin: 14
  }
})