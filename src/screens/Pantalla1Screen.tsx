import { StackScreenProps } from '@react-navigation/stack';
import React from 'react';
import { Button, Text, TouchableOpacity, View } from 'react-native';
import { stylesGlobal } from '../theme/appTheme';
import { RootStackParams } from '../navigator/StackNavigator';

type Props = StackScreenProps<RootStackParams, 'Pantalla1'>;
//interface para la estructura de mi objeto
interface Persona {
    id: number;
    nombre: string;
    edad: number;
}

export const Pantalla1Screen = ({ navigation }: Props) => {
    //console.log(props);
    //Crear objeto
    const persona: Persona = {
        id: 1,
        nombre: 'Viviana',
        edad: 34
    }

    const persona2: Persona = {
        id: 2,
        nombre: 'Ariel',
        edad: 50
    }

    return (
        <View style={stylesGlobal.container}>
            <Text style={stylesGlobal.title}>Pantalla1 Screen</Text>
            <Button title="Ir pantalla 2"
                onPress={() => navigation.navigate('Pantalla2')} />

            <Text>Navegar con parámetros</Text>
            <TouchableOpacity
                onPress={() => navigation.navigate('Persona', persona)}>
                <Text>Viviana</Text>
            </TouchableOpacity>
            <TouchableOpacity
                onPress={() => navigation.navigate('Persona', persona2)}>
                <Text>Ariel</Text>
            </TouchableOpacity>
        </View>
    )
}

