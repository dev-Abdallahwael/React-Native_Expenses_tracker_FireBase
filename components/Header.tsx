import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

interface HeaderProps {
  onAddPress: () => void;
  totalBills: number;
}

export default function Header({ onAddPress, totalBills }: HeaderProps) {
  return (
    <View
      className="pt-12 pb-6 px-6"
    >
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-white text-3xl font-bold">Bills</Text>
        <TouchableOpacity
          onPress={onAddPress}
          className="bg-blue-400 p-3 rounded-full"
        >
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <View className="bg-blue-500 p-4 rounded-lg">
        <Text className="text-blue-100 text-sm">Total Bills</Text>
        <Text className="text-white text-2xl font-bold mt-1">
          {totalBills}
        </Text>
      </View>
    </View>
  );
}