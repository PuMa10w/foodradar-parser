import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Search, ShoppingCart, Map, User } from 'lucide-react-native'

const Tab = createBottomTabNavigator()

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#3B82F6',
          tabBarInactiveTintColor: '#94A3B8',
        }}
      >
        <Tab.Screen name="Search" component={SearchScreen} options={{ title: 'Поиск' }} />
        <Tab.Screen name="Cart" component={CartScreen} options={{ title: 'Корзина' }} />
        <Tab.Screen name="Map" component={MapScreen} options={{ title: 'Карта' }} />
        <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Профиль' }} />
      </Tab.Navigator>
    </NavigationContainer>
  )
}

function SearchScreen() { return null }
function CartScreen() { return null }
function MapScreen() { return null }
function ProfileScreen() { return null }
