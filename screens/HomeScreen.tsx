import React, { useState } from 'react';
import { View, FlatList, Text } from 'react-native';
import Header from '../components/Header';
import BillCard from '../components/BillCard';

interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  category: string;
}

export default function HomeScreen({ navigation }: any) {
  const [bills, setBills] = useState<Bill[]>([
    {
      id: '1',
      name: 'Electricity',
      amount: 120,
      dueDate: '15th',
      category: 'Utilities',
    },
    {
      id: '2',
      name: 'Internet',
      amount: 60,
      dueDate: '20th',
      category: 'Utilities',
    },
  ]);

  const handleAddPress = () => {
    navigation.navigate('AddBill');
  };

  const handleDelete = (id: string) => {
    setBills(bills.filter(bill => bill.id !== id));
    alert('Bill deleted');
  };

  const handleEdit = (bill: Bill) => {
    alert(`Edit ${bill.name}`);
  };

  return (
    <View className="flex-1 bg-gray-50">
      <Header onAddPress={handleAddPress} totalBills={bills.length} />

      {bills.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-gray-500 text-lg">No bills added yet</Text>
          <Text className="text-gray-400 text-sm mt-2">
            Tap the + button to add your first bill
          </Text>
        </View>
      ) : (
        <FlatList
          data={bills}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <BillCard
              bill={item}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          )}
          contentContainerStyle={{ paddingTop: 16, paddingBottom: 20 }}
        />
      )}
    </View>
  );
}