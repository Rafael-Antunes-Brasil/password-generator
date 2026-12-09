import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Home } from './pages/home';
import { Passwords } from "./pages/password";

const Tab = createBottomTabNavigator();

export function Routes() {
    return (
        <Tab.Navigator>
            <Tab.Screen
                name='home'
                component={Home}
                options={{
                    // tabBarShowLabel: false,
                    headerShown: false,
                    tabBarLabel: 'Início',
                    tabBarIcon: ({ focused, size, color }) => {
                        return <Ionicons
                            size={size}
                            color={color}
                            name={focused ? "home" : "home-outline"}
                        />
                    }
                }}
            />
            <Tab.Screen
                name='passwords'
                component={Passwords}
                options={{
                    // tabBarShowLabel: false,
                    tabBarLabel: 'Senhas',
                    headerShown: false,
                    tabBarIcon: ({ focused, size, color }) => {
                        return <Ionicons
                            size={size}
                            color={color}
                            name={focused ? "lock-closed" : "lock-closed-outline"}
                        />
                    }
                }}
            />
        </Tab.Navigator>
    )
}