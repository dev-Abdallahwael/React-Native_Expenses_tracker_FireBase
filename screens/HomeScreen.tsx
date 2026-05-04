import React, { useState, useEffect } from 'react';
import { View, FlatList, Text, ActivityIndicator } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import axios from 'axios';
import Header from '../components/Header';
import BillCard from '../components/BillCard';

const FIREBASE_URL = 'https://reactnative-399da-default-rtdb.firebaseio.com';

interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  category: string;
}

export default function HomeScreen() {
  const navigation = useNavigation();
  
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch bills when screen is focused
  useFocusEffect(
    React.useCallback(() => {
      fetchBills();
    }, [])
  );

  const fetchBills = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${FIREBASE_URL}/bills.json`);
      
      if (!response.data) {
        setBills([]);
      } else {
        // Convert Firebase object to array
        const billsArray: Bill[] = Object.entries(response.data).map(([key, value]: [string, any]) => ({
          id: key,
          ...value,
        }));
        setBills(billsArray);
      }
    } catch (error) {
      console.error('Error fetching bills:', error);
      alert('Failed to load bills');
    } finally {
      setLoading(false);
    }
  };

  const handleAddPress = () => {
    navigation.navigate('AddBill' as never);
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${FIREBASE_URL}/bills/${id}.json`);
      setBills(bills.filter(bill => bill.id !== id));
      alert('Bill deleted');
    } catch (error) {
      console.error('Error deleting bill:', error);
      alert('Failed to delete bill');
    }
  };

  // Calculate total amount of all bills
  const totalAmount = bills.reduce((sum, bill) => sum + bill.amount, 0);

  if (loading) {
    return (
      <View className="flex-1 bg-gray-50 items-center justify-center">
        <ActivityIndicator size="large" color="#9333ea" />
        <Text className="mt-4 text-gray-600">Loading bills...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <Header onAddPress={handleAddPress} totalBills={totalAmount} />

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
        renderItem={({ item, index }) => (
          <BillCard
            bill={item}
            onDelete={handleDelete}
            index={index}   // 👈 ADD THIS
          />
        )}
          contentContainerStyle={{ paddingTop: 16, paddingBottom: 20 }}
        />
      )}
    </View>
  );
}