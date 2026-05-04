import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import AddBillScreen from "../screens/AddBillScreen";
import HomeScreen from "../screens/HomeScreen";
import { LinearGradient } from 'expo-linear-gradient';
import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const Stack = createNativeStackNavigator();

// Custom Header Component with Gradient
const CustomAddBillHeader = ({ navigation, tintColor }: any) => {
  return (
    <LinearGradient
      colors={['#9333ea', '#c026d3', '#ec4899']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ paddingTop: 12, paddingBottom: 12, paddingHorizontal: 16 }}
    >
      <View className="flex-row items-center">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={28} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-bold ml-4 flex-1">
          Add Bills
        </Text>
      </View>
    </LinearGradient>
  );
};

export default function AppStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleStyle: {
          fontWeight: "600",
          fontSize: 18,
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: "Bills",
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="AddBill"
        component={AddBillScreen}
        options={{
          title: "Add Bills",
          headerShown: true,
          header: ({ navigation, tintColor }) => (
            <CustomAddBillHeader navigation={navigation} tintColor={tintColor} />
          ),
        }}
      />
    </Stack.Navigator>
  );
}