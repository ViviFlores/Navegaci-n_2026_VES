import { createDrawerNavigator, DrawerContentComponentProps, DrawerContentScrollView } from '@react-navigation/drawer';
import { StackNavigator } from './StackNavigator';
import { SettingsScreen } from '../screens/SettingsScreen';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { stylesGlobal } from '../theme/appTheme';

const Drawer = createDrawerNavigator();

export const DrawerNavigatorPersonalizado = () => {
    return (
        <Drawer.Navigator
            drawerContent={(props) => <MenuLateral {...props} />}>
            <Drawer.Screen name="StackNavigator" component={StackNavigator} />
            <Drawer.Screen name="Settings" component={SettingsScreen} />
        </Drawer.Navigator>
    );
}

//Componente para cargar en el menú lateral
const MenuLateral = ({ navigation }: DrawerContentComponentProps) => {
    return (
        <DrawerContentScrollView>
            <View style={stylesGlobal.containerAvatar}>
                <Image source={{
                    uri: 'https://cdn-icons-png.flaticon.com/512/219/219983.png'
                }}
                    style={stylesGlobal.avatar} />
            </View>
            <View style={stylesGlobal.containerMenu}>
                <TouchableOpacity style={stylesGlobal.menuButton}
                    onPress={() => navigation.navigate('StackNavigator')}>
                    <Text style={stylesGlobal.menuText}>Navegación</Text>
                </TouchableOpacity>
                <TouchableOpacity style={stylesGlobal.menuButton}
                    onPress={() => navigation.navigate('Settings')}>
                    <Text style={stylesGlobal.menuText}>Ajustes</Text>
                </TouchableOpacity>
            </View>
        </DrawerContentScrollView>
    )
}