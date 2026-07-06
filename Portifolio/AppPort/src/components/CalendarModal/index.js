import React, { useState } from "react";
import { Container, ButtonFilterText, ModalContent, ButtonFilter } from "./styles";
import { TouchableWithoutFeedback, View } from "react-native";
import { Calendar, LocaleConfig } from 'react-native-calendars';
import { ptBr } from './localeCalendar'


LocaleConfig.locales['pt-br'] = ptBr
LocaleConfig.defaultLocale = 'pt-br'

export default function CalendarModal({ setVisible, handleFilter }) {
    const [dateNow, setDateNow] = useState(new Date())
    const [markeddates, setMarkedDates] = useState({})

    function handleOnDayPress(date) {
        setDateNow(new Date(date.dateString))
        let markedDay = {};
        markedDay[date.dateString] = {
            selected: true,
            selectedColor: '#3d3bdf',
            textColor: '#fff'
        }
        setMarkedDates(markedDay)
    }
    function handleFilterDate() {
        handleFilter(dateNow)
        setVisible()
    }
    return (
        <Container>
            <TouchableWithoutFeedback onPress={setVisible}>
                <View style={{ flex: 1 }}></View>
            </TouchableWithoutFeedback>
            <ModalContent>
                <Calendar
                    onDayPress={handleOnDayPress}
                    markedDates={markeddates}
                    enableSwipeMonths={true}
                    theme={{
                        todayTextColor: '#ff0000',
                        selectedDayBackgroundColor: '#00adf5',
                        selectedDayTextColor: '#fff'
                    }}
                />
                <ButtonFilter onPress={handleFilterDate}>
                    <ButtonFilterText>Filtrar</ButtonFilterText>
                </ButtonFilter>
            </ModalContent>
        </Container>
    )
}