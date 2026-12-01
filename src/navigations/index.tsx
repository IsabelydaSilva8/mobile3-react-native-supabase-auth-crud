import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import { HomeScreen, LoginScreen, RegisterScreen } from '../screens';

type MenuDrawerParam = {
    Home: undefined;
    Login: undefined;
    Register: undefined;
} 

 const Drawer = createDrawerNavigator<MenuDrawerParam>();

export function Navigation() {
  return (
    <NavigationContainer>
      <Drawer.Navigator id={undefined} initialRouteName="Home">
            <Drawer.Screen name='Home' component={HomeScreen}/>
            <Drawer.Screen name='Login' component={LoginScreen}/>
            <Drawer.Screen name='Register' component={RegisterScreen}/>
        </Drawer.Navigator>
    </NavigationContainer>
        
  );
}
