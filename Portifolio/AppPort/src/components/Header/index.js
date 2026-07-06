import React from "react";
import { Feather } from '@react-native-vector-icons/feather/static';
import { Container, Title, ButtonMenu } from './styles'

import { useNavigation } from '@react-navigation/native'

export default function Header({ title }) {
    const navigation = useNavigation();
    return (
        <Container>
            <ButtonMenu onPress={() => navigation.openDrawer()}>
                <Feather name="menu" size={20} color="#000" />
            </ButtonMenu>
            {title && (
                <Title>{title}</Title>
            )}
        </Container>
    )
}