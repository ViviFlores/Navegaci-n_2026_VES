import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { DrawerNavigator } from './src/navigator/DrawerNavigator';
import { DrawerNavigatorPersonalizado } from './src/navigator/DrawerNavigatorPersonalizado';

const App = () => {
  return (
    <NavigationContainer>
      {/* <StackNavigator /> */}
      {/* <DrawerNavigator /> */}
      <DrawerNavigatorPersonalizado />
    </NavigationContainer>
  )
}

export default App;