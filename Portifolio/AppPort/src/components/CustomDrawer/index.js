import React, { useContext } from "react";
import { View, Text, Image, Alert } from 'react-native'
import { DrawerItemList, DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";

import { AuthContext } from "../../contexts/aut";

export default function CustomDrawer(props) {
    const { user, signOut } = useContext(AuthContext)
    function handleSignout() {
        Alert.alert(
            'Atenção',
            'Você tem certeza que deseja sair ?',
            [
            {
                text: 'Cancelar',
                style: 'cancel',
            }, 
            {
                text: 'Confirmar',
                onPress: () => signOut()
            }
            ]

        )
    }
    return (
        <DrawerContentScrollView {...props}>
            <View style={{ alignItems: "center", justifyContent: 'center', marginTop: '25' }}>
                <Image
                    source={require('../../assets/Logo.png')}
                    style={{ width: 90, height: 90 }}
                    resizeMethod="contain"
                />
                <Text
                    style={{ fontSize: 20, fontWeight: 'bold', marginTop: 14 }}
                >Bem vindo</Text>
                <Text
                    numberOfLines={1}
                    style={{ fontSize: 17, fontWeight: 'bold', marginBottom: 14, paddingHorizontal: 20 }}
                >{user && user.name}</Text>
            </View>
            <DrawerItemList {...props} />
            <DrawerItem
                {...props}
                label='Sair do App'
                onPress={handleSignout}
            />
        </DrawerContentScrollView>
    )
}