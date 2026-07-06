import React, { useContext, useEffect, useState } from "react";
import { TouchableOpacity, Modal } from 'react-native'
import { MaterialIcons } from '@react-native-vector-icons/material-icons';
import { AuthContext } from "../../contexts/aut";

import Header from '../../components/Header';
import HistoricoList from "../../components/HistoricoList"
import BalanceItem from '../../components/BalanceItem'
import {
    Background,
    ListBalance,
    Area,
    Title,
    List
} from './styles';

import api from "../../services/api";
import { format } from "date-fns";

import { useIsFocused } from "@react-navigation/native";
import CalendarModal from '../../components/CalendarModal'


export default function Home() {
    const isFocused = useIsFocused()
    const [listBalance, setListBalance] = useState([]);
    const [movements, setMovements] = useState([]);
    const [dateMovements, setDateMovements] = useState(new Date());
    const [modalVisible, setModalVisible] = useState(false);


    const { signOut, user } = useContext(AuthContext);


    useEffect(() => {
        let isActive = true

        async function getMovements() {
            let date = new Date(dateMovements)
            let onlyDate = date.valueOf() + date.getTimezoneOffset() * 60 * 1000;
            let dateFormated = format(onlyDate, 'dd/MM/yyyy');
            try {
                const receives = await api.get('/receives', {
                    params: {
                        date: dateFormated
                    }
                })
                const balance = await api.get('/balance', {
                    params: {
                        date: dateFormated
                    }
                })
                if (isActive) {
                    setListBalance(balance.data)
                    setMovements(receives.data)
                }
            } catch (error) {
                console.log(error);

            }
        }
        getMovements();

        return () => isActive = false
    }, [isFocused, dateMovements])

    function handleSignOut() {
        signOut()
    }
    async function handleDelete(id) {
        try {
            await api.delete('/receives/delete', {
                params: {
                    item_id: id
                }
            })
            setDateMovements(new Date())
        } catch (error) {
            console.log(error);

        }
    }
    function filterDateMovements(dateSelected) {
        setDateMovements(dateSelected)
    }
    return (
        <Background>
            <Header title="Minhas movimentações" />
            <ListBalance data={listBalance}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                keyExtractor={item => item.tag}
                renderItem={({ item }) => <BalanceItem data={item} />}
            />

            <Area>
                <TouchableOpacity onPress={() => setModalVisible(true)}>
                    <MaterialIcons name="event" color="#121212" size={30} />
                </TouchableOpacity>
                <Title>Ultimas movimentações</Title>
            </Area>

            <List
                data={movements}
                keyExtractor={item => item.id}
                renderItem={({ item }) => <HistoricoList data={item} deleteItem={handleDelete} />}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 20 }}
            />
            <Modal visible={modalVisible} animationType="fade" transparent={true}>
                <CalendarModal
                    setVisible={() => setModalVisible(false)}
                    handleFilter={filterDateMovements}
                />
            </Modal>
        </Background>
    )
}