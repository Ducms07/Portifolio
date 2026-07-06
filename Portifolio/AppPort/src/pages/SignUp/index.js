import React, { useState, useContext } from "react";
import { Platform, ActivityIndicator } from "react-native";
import {
    Background,
    Container,
    AreaInput,
    Input,
    SubmitButton,
    SubmitText
} from '../Signin/styles'
import { AuthContext } from "../../contexts/aut";

export default function SignUp() {
    const { signUp, loadingAuth } = useContext(AuthContext)

    const [email, setEmail] = useState('')
    const [nome, setNome] = useState('')
    const [password, setPassword] = useState('')

    function handleSignUp() {
        if (!nome.trim() || !email.trim() || !password.trim()) {
            setErro("Preencha todos os campos.");
            return;
        }
        signUp(nome, email, password);
    }

    return (
        <Background>
            <Container
                behavior={Platform.OS == 'ios' ? 'padding' : ''}
                enabled
            >
                <AreaInput>
                    <Input
                        placeholder="Nome"
                        value={nome}
                        onChangeText={(text) => setNome(text)}

                    />
                </AreaInput>
                <AreaInput>
                    <Input
                        placeholder="E-mail"
                        value={email}
                        onChangeText={(text) => setEmail(text)}

                    />
                </AreaInput>
                <AreaInput>
                    <Input
                        placeholder="Senha"
                        value={password}
                        onChangeText={(text) => setPassword(text)}
                        secureTextEntry={true}
                    />
                </AreaInput>

                <SubmitButton onPress={handleSignUp}>
                    {
                        loadingAuth ? (<ActivityIndicator size={20} color='#fff' />) : (<SubmitText>Cadastrar</SubmitText>)
                    }
                </SubmitButton>
            </Container>
        </Background>
    )
}