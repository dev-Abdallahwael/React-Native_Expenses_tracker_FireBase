import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";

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
}

export default function BillCard({ bill, onDelete }: BillCardProps) {

  function handleDelete() {
    Alert.alert(
      "Delete Bill",
      `Are you sure you want to delete "${bill.name}"?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => onDelete(bill.id),
        },
      ]
    );
  }

  return (
    <View className="bg-white mx-4 mb-3 p-4 border border-purple-400/35 py-4 rounded-2xl">

      {/* Top Row */}
      <View className="flex-row justify-between items-start mb-4">
        <View>
          <Text className="text-sm text-gray-500 mb-1">Amount</Text>
          <Text className="text-2xl font-bold text-green-600">
            ${bill.amount.toFixed(2)}
          </Text>
        </View>

        <TouchableOpacity
          onPress={handleDelete}
          className="bg-red-500 p-2 rounded-lg items-center justify-center"
        >
          <Ionicons name="trash" size={20} color="white" />
        </TouchableOpacity>
      </View>

      {/* Bottom Row */}
      <View>
        <Text className="text-lg font-bold text-black mb-2">
          {bill.name}
        </Text>

        <View className="flex-row items-center gap-6">

          {/* Category */}
          <View className="flex-1">
            <Text className="text-xs text-gray-400 mb-1">Category</Text>
            <Text className="text-sm text-gray-700 font-semibold">
              {bill.category}
            </Text>
          </View>

          {/* Due Date */}
          <View className="flex-1 flex-row items-center">
            <Ionicons name="calendar-outline" size={16} color="#666" />
            <View className="ml-2">
              <Text className="text-xs text-gray-400">Date</Text>
              <Text className="text-sm text-gray-700 font-semibold">
                {bill.dueDate}
              </Text>
            </View>
          </View>

        </View>
      </View>

    </View>
  );
}