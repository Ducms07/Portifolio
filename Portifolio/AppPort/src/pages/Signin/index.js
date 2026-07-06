import React, { useState, useContext } from "react";
import { ActivityIndicator, Platform } from 'react-native'
import {
    Background,
    Logo,
    Container,
    AreaInput,
    Input,
    SubmitButton,
    SubmitText,
    Link,
    LinkText
} from './styles'
import { useNavigation } from '@react-navigation/native'
import { AuthContext } from '../../contexts/aut'


export default function Sigin() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigation = useNavigation();
    const { signIn, loadingAuth } = useContext(AuthContext);

    function handleLogin() {
        if (!email.trim() || !password.trim()) {
            alert('Preencha os campos')
            return;
        }
        signIn(email, password)
    }
    return (
        <Background>

            <Container
                behavior={Platform.OS == 'ios' ? 'padding' : ''}
                enabled
            >
                <Logo
                    source={require('../../assets/Logo.png')}
                />
                <AreaInput>
                    <Input
                        value={email}
                        onChangeText={(text) => setEmail(text)}
                        placeholder='Seu email'

                    />
                </AreaInput>

                <AreaInput>
                    <Input
                        value={password}
                        onChangeText={(text) => setPassword(text)}
                        placeholder='Sua senha'
                        secureTextEntry={true}
                    />
                </AreaInput>

                <SubmitButton activeOpacity={0.7} onPress={handleLogin}>
                    {loadingAuth ? (
                        <ActivityIndicator size={20} color='#fff' />
                    ) : (<SubmitText>
                        Acessar
                    </SubmitText>)}
                </SubmitButton>

                <Link>
                    <LinkText onPress={() => navigation.navigate("SignUp")}>
                        Criar uma conta!
                    </LinkText>
                </Link>

            </Container>

        </Background>
    )
}