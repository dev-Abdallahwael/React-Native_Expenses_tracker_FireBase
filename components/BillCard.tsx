import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useEffect, useRef } from "react";
import {
  Alert,
  Animated,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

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
  index?: number; // 👈 NEW
}

export default function BillCard({ bill, onDelete, index = 0 }: BillCardProps) {

  // animation values
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  // stagger animation
  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        delay: index * 120, // 👈 STAGGER MAGIC
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        delay: index * 120,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  function handleDelete() {
    Alert.alert(
      "Delete Bill",
      `Are you sure you want to delete "${bill.name}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => onDelete(bill.id),
        },
      ]
    );
  }

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ translateY }],
      }}
      className="bg-white mx-4 mb-3 p-4 border border-purple-400/35 py-4 rounded-2xl"
    >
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
          className="bg-red-500 p-2 rounded-lg"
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

          <View className="flex-1">
            <Text className="text-xs text-gray-400 mb-1">Category</Text>
            <Text className="text-sm text-gray-700 font-semibold">
              {bill.category}
            </Text>
          </View>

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

    </Animated.View>
  );
}