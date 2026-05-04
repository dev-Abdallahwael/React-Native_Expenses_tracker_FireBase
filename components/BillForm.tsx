import Ionicons from "@expo/vector-icons/Ionicons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  FlatList,
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Animated,
} from "react-native";

interface BillFormProps {
  onSubmit: (bill: {
    name: string;
    amount: number;
    dueDate: string;
    category: string;
  }) => void;
  loading?: boolean;
}

const CATEGORIES = [
  { id: "1", name: "Utilities" },
  { id: "2", name: "Housing" },
  { id: "3", name: "Services" },
  { id: "4", name: "Food" },
  { id: "5", name: "Transport" },
  { id: "6", name: "Others" },
];

export default function BillForm({ onSubmit, loading }: BillFormProps) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState(new Date());
  const [dueDateString, setDueDateString] = useState("");
  const [category, setCategory] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);

  // ✅ ONLY ADDITION (animation value)
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const formatDate = (date: Date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const handleDateChange = (event: any, selectedDate: Date | undefined) => {
    if (selectedDate) {
      setDueDate(selectedDate);
      setDueDateString(formatDate(selectedDate));
    }
    setShowDatePicker(false);
  };

  const handleCategorySelect = (selectedCategory: string) => {
    setCategory(selectedCategory);
    setShowCategoryModal(false);
  };

  const handleSubmit = () => {
    if (
      !name.trim() ||
      !amount.trim() ||
      !dueDateString.trim() ||
      !category.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    onSubmit({
      name: name.trim(),
      amount: parseFloat(amount),
      dueDate: dueDateString,
      category: category,
    });

    setName("");
    setAmount("");
    setDueDate(new Date());
    setDueDateString("");
    setCategory("");
  };

  return (
    <ScrollView className="flex-1 bg-slate-200 p-6 pt-12">

      {/* Bill Name */}
      <View className="mb-6">
        <Text className="text-gray-900 text-xl font-semibold mb-2">
          Bill Name
        </Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="e.g., Electricity, Water, Internet"
          placeholderTextColor="#999"
          className="bg-gray-100 p-3 rounded-lg text-black"
        />
      </View>

      {/* Amount */}
      <View className="mb-6">
        <View className="flex-row items-center mb-2">
          <Ionicons name="cash" size={24} color="#22c55e" />
          <Text className="text-gray-900 text-xl font-semibold ml-2">
            Amount
          </Text>
        </View>
        <TextInput
          value={amount}
          onChangeText={setAmount}
          placeholder="0.00"
          placeholderTextColor="#999"
          keyboardType="decimal-pad"
          className="bg-gray-100 p-3 rounded-lg text-black"
        />
      </View>

      {/* Date */}
      <View className="mb-6">
        <View className="flex-row items-center mb-2">
          <Ionicons name="calendar" size={24} color="#007AFF" />
          <Text className="text-gray-900 text-xl font-semibold ml-2">
            Date
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => setShowDatePicker(true)}
          className="bg-gray-100 p-3 rounded-lg flex-row items-center justify-between"
        >
          <Text
            className={dueDateString ? "text-black text-base" : "text-gray-400"}
          >
            {dueDateString || "Select date (DD-MM-YYYY)"}
          </Text>
          <Ionicons name="calendar-outline" size={20} color="#999" />
        </TouchableOpacity>
      </View>

      {/* Date Picker */}
      {showDatePicker && (
        <DateTimePicker
          value={dueDate}
          mode="date"
          display="spinner"
          onChange={handleDateChange}
          minimumDate={new Date(2026, 0, 1)}
          maximumDate={new Date(2026, 11, 31)}
        />
      )}

      {/* Category */}
      <View className="mb-8">
        <Text className="text-gray-900 text-xl font-semibold mb-2">
          Category
        </Text>

        <TouchableOpacity
          onPress={() => setShowCategoryModal(true)}
          className={`p-3 rounded-lg flex-row items-center justify-between ${
            category ? "bg-purple-600" : "bg-gray-100"
          }`}
        >
          <Text
            className={
              category ? "text-white text-base font-semibold" : "text-gray-400"
            }
          >
            {category || "Select a category"}
          </Text>
          <Ionicons
            name="chevron-down"
            size={20}
            color={category ? "white" : "#999"}
          />
        </TouchableOpacity>
      </View>

      {/* Modal */}
      <Modal
        visible={showCategoryModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowCategoryModal(false)}
      >
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-white rounded-t-3xl p-6">
            <Text className="text-2xl font-bold mb-4 text-center">
              Select Category
            </Text>

            <FlatList
              data={CATEGORIES}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleCategorySelect(item.name)}
                  className={`p-4 mb-2 rounded-lg flex-row items-center ${
                    category === item.name ? "bg-purple-600" : "bg-gray-200"
                  }`}
                >
                  <View
                    className={`w-5 h-5 rounded-full border-2 mr-3 ${
                      category === item.name
                        ? "bg-purple-600 border-purple-600"
                        : "border-gray-400"
                    }`}
                  />
                  <Text
                    className={`text-lg font-semibold ${
                      category === item.name ? "text-white" : "text-black"
                    }`}
                  >
                    {item.name}
                  </Text>
                </TouchableOpacity>
              )}
              scrollEnabled={false}
            />

            <TouchableOpacity
              onPress={() => setShowCategoryModal(false)}
              className="bg-red-600 py-3 rounded-lg mt-4"
            >
              <Text className="text-center text-white font-bold">Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* 🔥 ONLY CHANGED BUTTON (animation added) */}
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          onPress={handleSubmit}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          disabled={loading}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={["#9333ea", "#c026d3", "#ec4899"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              paddingVertical: 16,
              borderRadius: 15,
              alignItems: "center",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 8,
            }}
          >
            <Text className="text-white text-lg font-bold">
              {loading ? "Adding..." : "Add Bill"}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

    </ScrollView>
  );
}