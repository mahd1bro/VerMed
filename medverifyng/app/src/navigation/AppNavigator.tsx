import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity, Text } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import ResultScreen from '../screens/ResultScreen';
import MASHelperScreen from '../screens/MASHelperScreen';
import RecentScreen from '../screens/RecentScreen';
import SettingsScreen from '../screens/SettingsScreen';
import BarcodeScanScreen from '../screens/BarcodeScanScreen';
import { useStore } from '../state/store';
import { subscribeToNetworkChanges } from '../services/network';
import { COLORS } from '../utils/constants';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const setOnlineStatus = useStore(state => state.setOnlineStatus);

  useEffect(() => {
    const unsubscribe = subscribeToNetworkChanges(isConnected => {
      setOnlineStatus(isConnected);
    });
    return unsubscribe;
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={({ navigation }) => ({
          headerStyle: { backgroundColor: COLORS.primary },
          headerTintColor: COLORS.surface,
          headerTitleStyle: { fontWeight: 'bold' },
          headerRight: () => (
            <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
              <Text style={{ color: COLORS.surface, marginRight: 16 }}>⚙️</Text>
            </TouchableOpacity>
          ),
        })}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'MedVerifyNG' }}
        />
        <Stack.Screen
          name="Search"
          component={SearchScreen}
          options={{ title: 'Search Medicine' }}
        />
        <Stack.Screen
          name="Result"
          component={ResultScreen}
          options={{ title: 'Verification Result' }}
        />
        <Stack.Screen
          name="MASHelper"
          component={MASHelperScreen}
          options={{ title: 'MAS Helper' }}
        />
        <Stack.Screen
          name="Recent"
          component={RecentScreen}
          options={{ title: 'Recent Lookups' }}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: 'Settings' }}
        />
        <Stack.Screen
          name="BarcodeScan"
          component={BarcodeScanScreen}
          options={{ title: 'Scan Barcode', headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
