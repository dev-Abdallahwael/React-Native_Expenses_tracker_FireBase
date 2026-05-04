import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';

interface HeaderProps {
  onAddPress: () => void;
  totalBills: number;
}

export default function Header({ onAddPress, totalBills }: HeaderProps) {
  return (
    <LinearGradient
      colors={['#9333ea', '#c026d3', '#ec4899']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ paddingTop: 24, paddingHorizontal: 24, paddingBottom: 64 }}
    >
      {/* Title Section */}
      <View className="mb-4 py-2">
        <Text className="text-white text-4xl font-bold pb-2">My Bills</Text>
        <Text className="text-white text-xl font-semibold">Track your expenses</Text>
      </View>

      {/* Total Bills Card with Gradient */}
      <LinearGradient
        colors={['#a855f7', '#d946ef', '#ec4899']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          padding: 20,
          borderRadius: 16,
          marginBottom: 20,
        }}
      >
        <Text className="text-white font-semibold uppercase mb-2">Total Charges this month</Text>
        <Text className="text-white text-5xl font-bold mt-1">
          ${totalBills.toFixed(2)}
        </Text>
      </LinearGradient>

      {/* Add New Bill Button */}
      <TouchableOpacity
        onPress={onAddPress}
        className="bg-white p-3 rounded-3xl"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,
          elevation: 5,
        }}
      >
        <View className="flex-row justify-center items-center">
          <Ionicons name="add" size={24} color="#7c3aed" />
          <Text className="capitalize font-semibold px-2 text-purple-900 text-xl">
            add new bill
          </Text>
        </View>
      </TouchableOpacity>
    </LinearGradient>
  );
}