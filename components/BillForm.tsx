import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';

interface BillFormProps {
  onSubmit: (bill: {
    name: string;
    amount: number;
    dueDate: string;
    category: string;
  }) => void;
  loading?: boolean;
}

export default function BillForm({ onSubmit, loading }: BillFormProps) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [category, setCategory] = useState('');

  const handleSubmit = () => {
    if (!name.trim() || !amount.trim() || !dueDate.trim() || !category.trim()) {
      alert('Please fill all fields');
      return;
    }

    onSubmit({
      name: name.trim(),
      amount: parseFloat(amount),
      dueDate: dueDate.trim(),
      category: category.trim(),
    });

    setName('');
    setAmount('');
    setDueDate('');
    setCategory('');
  };

  return (
    <ScrollView className="flex-1 bg-white p-6">
      <View className="mb-6">
        <Text className="text-gray-700 font-semibold mb-2">Bill Name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="e.g., Electricity, Water, Internet"
          placeholderTextColor="#999"
          className="bg-gray-100 p-3 rounded-lg text-black"
        />
      </View>

      <View className="mb-6">
        <Text className="text-gray-700 font-semibold mb-2">Amount ($)</Text>
        <TextInput
          value={amount}
          onChangeText={setAmount}
          placeholder="0.00"
          placeholderTextColor="#999"
          keyboardType="decimal-pad"
          className="bg-gray-100 p-3 rounded-lg text-black"
        />
      </View>

      <View className="mb-6">
        <Text className="text-gray-700 font-semibold mb-2">Due Date</Text>
        <TextInput
          value={dueDate}
          onChangeText={setDueDate}
          placeholder="e.g., 15th, 20th, 30th"
          placeholderTextColor="#999"
          className="bg-gray-100 p-3 rounded-lg text-black"
        />
      </View>

      <View className="mb-8">
        <Text className="text-gray-700 font-semibold mb-2">Category</Text>
        <TextInput
          value={category}
          onChangeText={setCategory}
          placeholder="e.g., Utilities, Shopping, Entertainment"
          placeholderTextColor="#999"
          className="bg-gray-100 p-3 rounded-lg text-black"
        />
      </View>

      <TouchableOpacity
        onPress={handleSubmit}
        disabled={loading}
        className="bg-green-500 py-4 rounded-lg items-center"
      >
        <Text className="text-white text-lg font-bold">
          {loading ? 'Adding...' : 'Add Bill'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}