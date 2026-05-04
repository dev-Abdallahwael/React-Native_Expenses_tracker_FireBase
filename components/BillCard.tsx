import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  category: string;
}

interface BillCardProps {
  bill: Bill;
  onDelete: (id: string) => void;
  onEdit: (bill: Bill) => void;
}

export default function BillCard({ bill, onDelete, onEdit }: BillCardProps) {
  return (
    <View className="bg-white mx-4 mb-3 p-4 rounded-lg border border-gray-200">
      <View className="flex-row justify-between items-start mb-3">
        <View className="flex-1">
          <Text className="text-lg font-bold text-black">{bill.name}</Text>
          <Text className="text-sm text-gray-500 mt-1">{bill.category}</Text>
        </View>
        <Text className="text-xl font-bold text-green-600">
          ${bill.amount.toFixed(2)}
        </Text>
      </View>

      <View className="flex-row items-center mb-4">
        <Ionicons name="calendar-outline" size={16}  />
        <Text className="ml-2 text-sm text-gray-600">{bill.dueDate}</Text>
      </View>

      <View className="flex-row gap-2">
        <TouchableOpacity
          onPress={() => onEdit(bill)}
          className="flex-1 bg-blue-100 py-2 rounded-lg items-center flex-row justify-center"
        >
          <Ionicons name="pencil" size={16} />
          <Text className="text-blue-600 font-semibold ml-2">Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onDelete(bill.id)}
          className="flex-1 bg-red-100 py-2 rounded-lg items-center flex-row justify-center"
        >
          <Ionicons name="trash" size={16} />
          <Text className="text-red-600 font-semibold ml-2">Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}