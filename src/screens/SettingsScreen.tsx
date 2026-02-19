import React from 'react';
import { Text, View } from 'react-native';
import { stylesGlobal } from '../theme/appTheme';

export const SettingsScreen = () => {
    return (
        <View style={stylesGlobal.container}>
            <Text style={stylesGlobal.title}>Settings Screen</Text>
        </View>
    )
}
