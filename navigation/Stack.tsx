import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import AddBillScreen from '../screens/AddBillScreen';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator
      screenOptions={{

        headerTitleStyle: {
          fontWeight: '600',
          fontSize: 18,
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Bills',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="AddBill"
        component={AddBillScreen}
        options={{
          title: 'Add Bills',
        }}
      />
    </Stack.Navigator>
  );
}